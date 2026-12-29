// Generates Bica's audio with the chosen voice: one clip per word and one per sentence.
//
// Usage (on the Mac, in the bica folder):
//   ELEVENLABS_API_KEY=$(cat ~/.secrets/elevenlabs_key) node scripts/make-audio.mjs 0 1
//   node scripts/make-audio.mjs 0 1 --dry-run      (counts characters, spends nothing)
//   node scripts/make-audio.mjs verbs              (every form on the verb cheat sheets)
//
// Arguments are unit numbers, "all", and/or "verbs". Clips go to audio/ (gitignored) and are listed in
// audio/manifest.json. A clip is only made again if its text, voice, model or speed changed.
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { originalOf } from './audio-lib.mjs';
import { createHash } from 'node:crypto';
import { UNITS, sentenceById, wordById, tokenText } from '../src/course/index.ts';
import { PACK_STOPS } from '../src/course/packs.ts';
import { allForms } from '../src/course/verbs.ts';

const config = JSON.parse(readFileSync(new URL('./voice.config.json', import.meta.url), 'utf8'));
const args = process.argv.slice(2);
const dry = args.includes('--dry-run');
const verbs = args.includes('verbs');
const wanted = args.filter((a) => !a.startsWith('--') && a !== 'verbs');
if (!wanted.length && !verbs && !args.some((a) => a.startsWith('--redo='))) throw new Error('Say which units, for example: node scripts/make-audio.mjs 0 1 (or verbs)');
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
if (redo.size) {
  for (const id of redo) {
    if (jobs.some((j) => j.id === id)) continue;
    const m = manifest[id];
    if (m) jobs.push({ id, kind: m.kind, text: m.text });
    else console.log(`No clip called ${id}; skipping it.`);
  }
}
const todo = jobs.filter((j) => redo.has(j.id) || manifest[j.id]?.hash !== hashOf(j.text) || !existsSync(manifest[j.id].file));
const chars = todo.reduce((n, j) => n + j.text.length, 0);
console.log(`${[units.length ? `Units ${units.map((u) => u.id).join(', ')}` : '', verbs ? 'verb forms' : ''].filter(Boolean).join(' + ')}: ${jobs.length} clips, ${todo.length} to make, about ${chars} characters.`);
if (dry || !todo.length) process.exit(0);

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

let timestamps = true;
/** A sentence with word timings, or null if this voice/model can't return them. */
async function speakTimed(text) {
  if (!timestamps) return null;
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${config.voiceId}/with-timestamps?output_format=mp3_44100_64`, {
    method: 'POST',
    headers: { 'xi-api-key': key, 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, model_id: config.modelId, voice_settings: config.settings }),
  });
  if (!res.ok) {
    if (res.status === 429 || res.status >= 500) return null;
    timestamps = false;
    console.log(`Word timings not available (${res.status}). The app will estimate them instead.`);
    return null;
  }
  const json = await res.json();
  return { audio: Buffer.from(json.audio_base64, 'base64'), alignment: json.alignment ?? json.normalized_alignment };
}

async function speak(text) {
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${config.voiceId}?output_format=mp3_44100_64`, {
      method: 'POST',
      headers: { 'xi-api-key': key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, model_id: config.modelId, voice_settings: config.settings }),
    });
    if (res.ok) return Buffer.from(await res.arrayBuffer());
    const body = await res.text();
    if ((res.status === 429 || res.status >= 500) && attempt < 5) {
      await new Promise((r) => setTimeout(r, 2000 * attempt));
      continue;
    }
    throw new Error(`${res.status} ${body}`);
  }
}

mkdirSync('audio/w', { recursive: true });
mkdirSync('audio/s', { recursive: true });
mkdirSync('audio/v', { recursive: true });
let done = 0;
const queue = [...todo];
async function worker() {
  for (let job = queue.shift(); job; job = queue.shift()) {
    const hash = hashOf(job.text);
    const file = `audio/${job.kind}/${job.id}-${hash}.mp3`;
    let timings = null;
    const timed = job.kind === 's' ? await speakTimed(job.text) : null;
    if (timed?.alignment) {
      writeFileSync(file, timed.audio);
      timings = wordStarts(job.id, timed.alignment);
    } else {
      // Single words and short forms come out cleaner with a full stop to finish on.
      const said = /[.!?]$/.test(job.text) ? job.text : `${job.text}.`;
      writeFileSync(file, await speak(job.kind === 's' ? job.text : said));
    }
    // Keep the untouched take: trimming always starts from it.
    mkdirSync(dirname(originalOf(file)), { recursive: true });
    copyFileSync(file, originalOf(file));
    manifest[job.id] = { kind: job.kind, text: job.text, hash, file, uploaded: false, timings, trimmed: false, trimVersion: 0 };
    writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
    done += 1;
    console.log(`${String(done).padStart(3)}/${todo.length}  ${job.text}`);
  }
}
await Promise.all([worker(), worker(), worker()]);
console.log('Done. Trim the breaths, then upload: node scripts/trim-audio.mjs && node scripts/upload-audio.mjs');
