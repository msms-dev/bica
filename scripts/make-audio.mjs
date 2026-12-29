// Generates Bica's audio with the chosen voice: one clip per word and one per sentence.
//
// Usage (on the Mac, in the bica folder):
//   ELEVENLABS_API_KEY=$(cat ~/.secrets/elevenlabs_key) node scripts/make-audio.mjs 0 1
//   node scripts/make-audio.mjs 0 1 --dry-run      (counts characters, spends nothing)
//   node scripts/make-audio.mjs verbs              (every form on the verb cheat sheets)
//   node scripts/make-audio.mjs --redo-abrupt      (re-records every clip whose recording ends too soon)
//
// Every clip is recorded with a short extra sentence after it (" Obrigado."), which is then cut off at
// the pause before it, using ElevenLabs' character timings. On its own, the voice often stops the
// instant the last sound ends, which sounds clipped; with something after it, the last word gets its
// full, natural ending. The extra word costs about 10 characters a clip.
//
// Arguments are unit numbers, "all", and/or "verbs". Clips go to audio/ (gitignored) and are listed in
// audio/manifest.json. A clip is only made again if its text, voice, model or speed changed.
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { audioFrames, cutFrames, FRAME_MS, freeDecoder, measure, originalOf } from './audio-lib.mjs';
import { createHash } from 'node:crypto';
import { UNITS, sentenceById, wordById, tokenText } from '../src/course/index.ts';
import { PACK_STOPS } from '../src/course/packs.ts';
import { allForms } from '../src/course/verbs.ts';

const config = JSON.parse(readFileSync(new URL('./voice.config.json', import.meta.url), 'utf8'));
const args = process.argv.slice(2);
const dry = args.includes('--dry-run');
const verbs = args.includes('verbs');
const wanted = args.filter((a) => !a.startsWith('--') && a !== 'verbs');
const redoAbrupt = args.includes('--redo-abrupt');
if (!wanted.length && !verbs && !redoAbrupt && !args.some((a) => a.startsWith('--redo='))) throw new Error('Say which units, for example: node scripts/make-audio.mjs 0 1 (or verbs)');
const units = wanted.includes('all') ? UNITS.filter((u) => u.stops.length) : wanted.map((n) => UNITS.find((u) => u.id === Number(n))).filter(Boolean);

// Everything said aloud in these units: their sentences, and every word in them (not names).
const sentenceIds = new Set();
for (const u of units) for (const st of u.stops) for (const id of [st.anchor, ...st.swaps, ...st.build, ...(st.lines ?? []).map((l) => l.sentence), ...(st.concept?.spot ?? [])]) sentenceIds.add(id);
for (const u of units) for (const st of u.stops) for (const map of Object.values(PACK_STOPS)) for (const id of map[st.id] ?? []) sentenceIds.add(id);
const wordIds = new Set();
for (const id of sentenceIds) for (const t of sentenceById[id].tokens) wordIds.add(t.w);

/** What the app says for a word card: nouns with their article. */
const wordText = (w) => (w.gender ? `${w.gender === 'f' ? 'a' : 'o'} ${w.pt}` : w.pt);
const isName = (w) => /^[A-Z]/.test(w.pt) || w.en.startsWith('(');

const jobs = [
  ...[...wordIds].map((id) => wordById[id]).filter((w) => !isName(w)).map((w) => ({ id: w.id, kind: 'w', text: wordText(w) })),
  ...[...sentenceIds].map((id) => ({ id, kind: 's', text: sentenceById[id].pt })),
  ...(verbs ? allForms().map((f) => ({ id: f.id, kind: 'v', text: f.text })) : []),
];

const manifestPath = 'audio/manifest.json';
const manifest = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf8')) : {};
const hashOf = (text) =>
  createHash('sha1').update([text, config.voiceId, config.modelId, config.settings.speed].join('|')).digest('hex').slice(0, 10);

// --redo=nao,ate re-records those clips even if they exist (e.g. ones check-audio.mjs flagged).
const redo = new Set((args.find((a) => a.startsWith('--redo=')) ?? '').slice(7).split(',').filter(Boolean));

/** A recording that stops the moment the sound ends (80 ms or less of quiet), or while still sounding. */
async function endsAbruptly(file) {
  const buf = readFileSync(file);
  const n = audioFrames(buf).audio.length;
  const rms = (await measure(buf)).rms.slice(0, n);
  const peak = Math.max(...rms, 1e-9);
  let quiet = 0;
  for (let k = rms.length - 1; k >= 0 && rms[k] <= peak * 0.03; k--) quiet++;
  return quiet <= 3 || (rms.length > 2 && (rms[rms.length - 1] + rms[rms.length - 2]) / 2 > peak * 0.1);
}
if (redoAbrupt) {
  for (const [id, m] of Object.entries(manifest)) {
    if (m.padded || !existsSync(m.file)) continue;
    const src = existsSync(originalOf(m.file)) ? originalOf(m.file) : m.file;
    if (await endsAbruptly(src)) redo.add(id);
  }
  console.log(`${redo.size} clips end too soon in the recording itself.`);
}
if (redo.size) {
  for (const id of redo) {
    if (jobs.some((j) => j.id === id)) continue;
    const m = manifest[id];
    if (m) jobs.push({ id, kind: m.kind, text: m.text });
    else console.log(`No clip called ${id}; skipping it.`);
  }
}
const todo = jobs.filter((j) => redo.has(j.id) || manifest[j.id]?.hash !== hashOf(j.text) || !existsSync(manifest[j.id].file));
const FILLER = ' Obrigado.';
const chars = todo.reduce((n, j) => n + j.text.length + 1 + FILLER.length, 0);
console.log(`${[units.length ? `Units ${units.map((u) => u.id).join(', ')}` : '', verbs ? 'verb forms' : ''].filter(Boolean).join(' + ')}: ${jobs.length} clips, ${todo.length} to make, about ${chars} characters.`);
if (dry || !todo.length) {
  freeDecoder();
  process.exit(0);
}

const key = process.env.ELEVENLABS_API_KEY;
if (!key) throw new Error('Set ELEVENLABS_API_KEY first: ELEVENLABS_API_KEY=$(cat ~/.secrets/elevenlabs_key) node scripts/make-audio.mjs …');

/** When each token starts, in ms, from ElevenLabs' character timings. */
function wordStarts(sentenceId, alignment) {
  const chars = alignment.characters.join('').toLowerCase();
  const times = alignment.character_start_times_seconds;
  let from = 0;
  return sentenceById[sentenceId].tokens.map((t) => {
    const form = tokenText(t).toLowerCase();
    let at = chars.indexOf(form, from);
    if (at < 0) at = from;
    from = at + form.length;
    return Math.round((times[Math.min(at, times.length - 1)] ?? 0) * 1000);
  });
}

async function tts(text, timed) {
  const url = `https://api.elevenlabs.io/v1/text-to-speech/${config.voiceId}${timed ? '/with-timestamps' : ''}?output_format=mp3_44100_64`;
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'xi-api-key': key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, model_id: config.modelId, voice_settings: config.settings }),
    });
    if (res.ok) {
      if (!timed) return { audio: Buffer.from(await res.arrayBuffer()), alignment: null };
      const json = await res.json();
      return { audio: Buffer.from(json.audio_base64, 'base64'), alignment: json.alignment ?? json.normalized_alignment };
    }
    const body = await res.text();
    if ((res.status === 429 || res.status >= 500) && attempt < 5) {
      await new Promise((r) => setTimeout(r, 2000 * attempt));
      continue;
    }
    throw new Error(`${res.status} ${body}`);
  }
}

/**
 * Says `said`, then FILLER, and cuts the recording in the pause between them, so the last word ends
 * naturally. ElevenLabs' character timings only say roughly where the extra word starts, so the cut is
 * found in the sound itself: the longest quiet stretch near there, cut just before the extra word
 * begins. If there is no real pause, or the result still ends abruptly, the take is tried again.
 * Returns null after three tries (then the plain recording is used). The full take is kept in audio/takes.
 */
async function speakPadded(said, file) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    const { audio, alignment } = await tts(said + FILLER, true);
    if (!alignment) return null;
    const chars = alignment.characters.join('');
    const fillAt = chars.lastIndexOf(FILLER.trim().replace(/\.$/, ''));
    if (fillAt < 0) continue;
    const fillStart = alignment.character_start_times_seconds[fillAt] * 1000;
    const n = audioFrames(audio).audio.length;
    const rms = (await measure(audio)).rms.slice(0, n);
    const peak = Math.max(...rms, 1e-9);
    const quiet = (k) => rms[k] <= peak * 0.03;
    // Look from just before the timings say the real text ends (never a pause inside the text, like
    // "Quanto … custa?") to 400 ms past where they put the extra word.
    let last = fillAt - 1;
    while (last > 0 && !/\p{L}/u.test(chars[last])) last--;
    const realEnd = alignment.character_end_times_seconds[last] * 1000;
    const lo = Math.max(0, Math.floor((realEnd - 150) / FRAME_MS));
    const hi = Math.min(n - 1, Math.ceil((fillStart + 400) / FRAME_MS));
    let best = null;
    for (let k = lo; k <= hi; k++) {
      if (!quiet(k)) continue;
      let e = k;
      while (e + 1 < n && quiet(e + 1)) e++;
      if (!best || e - k > best.end - best.start) best = { start: k, end: e };
      k = e;
    }
    // A real pause is at least 120 ms; cut one frame before the extra word starts.
    if (!best || best.end - best.start + 1 < 5) continue;
    const cut = best.end;
    mkdirSync('audio/takes', { recursive: true });
    writeFileSync(`audio/takes/${file.split('/').pop()}`, audio);
    return { audio: cutFrames(audio, cut), alignment };
  }
  return null;
}

mkdirSync('audio/w', { recursive: true });
mkdirSync('audio/s', { recursive: true });
mkdirSync('audio/v', { recursive: true });
let done = 0;
const queue = [...todo];
async function worker() {
  for (let job = queue.shift(); job; job = queue.shift()) {
    const hash = hashOf(job.text);
    // A re-recording gets a new file name, so phones that cached the old take fetch the new one.
    const take = manifest[job.id]?.hash === hash ? (manifest[job.id].take ?? 1) + 1 : 1;
    const file = `audio/${job.kind}/${job.id}-${hash}${take > 1 ? `-t${take}` : ''}.mp3`;
    // Single words and short forms come out cleaner with a full stop to finish on.
    const said = /[.!?]$/.test(job.text) ? job.text : `${job.text}.`;
    let rec = await speakPadded(said, file);
    const padded = !!rec;
    if (!rec) {
      console.log(`  (no clear pause before the extra word for "${job.text}" in 3 tries; using a plain recording)`);
      rec = await tts(job.kind === 's' ? job.text : said, job.kind === 's');
    }
    writeFileSync(file, rec.audio);
    const timings = job.kind === 's' && rec.alignment ? wordStarts(job.id, rec.alignment) : null;
    // Keep the untouched take: trimming always starts from it.
    mkdirSync(dirname(originalOf(file)), { recursive: true });
    copyFileSync(file, originalOf(file));
    manifest[job.id] = { kind: job.kind, text: job.text, hash, file, take, padded, uploaded: false, timings, trimmed: false, trimVersion: 0 };
    writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
    done += 1;
    console.log(`${String(done).padStart(3)}/${todo.length}  ${job.text}`);
  }
}
await Promise.all([worker(), worker(), worker()]);
freeDecoder();
console.log('Done. Trim the breaths, then upload: node scripts/trim-audio.mjs && node scripts/upload-audio.mjs');
