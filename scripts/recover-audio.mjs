// Gets back the untouched recordings of clips that were trimmed before originals were kept, from
// your ElevenLabs history. Downloading from history is free: no characters are spent.
// Run on the Mac, in the bica folder:
//
//   ELEVENLABS_API_KEY=$(cat ~/.secrets/elevenlabs_key) node scripts/recover-audio.mjs --dry-run   (just counts)
//   ELEVENLABS_API_KEY=$(cat ~/.secrets/elevenlabs_key) node scripts/recover-audio.mjs
//   node scripts/trim-audio.mjs      (re-trims them with the new rules)
//
// Each clip is matched to the newest history item with the same text, voice and model. A match is only
// used if it is at least as long as the trimmed clip (so it really is the same take, before trimming).
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { audioFrames, originalOf, TRIM_VERSION } from './audio-lib.mjs';

const dry = process.argv.includes('--dry-run');
const key = process.env.ELEVENLABS_API_KEY;
if (!key) throw new Error('Set ELEVENLABS_API_KEY first: ELEVENLABS_API_KEY=$(cat ~/.secrets/elevenlabs_key) node scripts/recover-audio.mjs');
const config = JSON.parse(readFileSync(new URL('./voice.config.json', import.meta.url), 'utf8'));
const manifestPath = 'audio/manifest.json';
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));

const wanted = Object.entries(manifest).filter(([, m]) => existsSync(m.file) && !existsSync(originalOf(m.file)) && m.trimmed);
console.log(`${wanted.length} clips need their original.`);
if (!wanted.length) process.exit(0);

// Every history item for this voice, newest first.
const items = [];
let after = null;
for (;;) {
  const q = new URLSearchParams({ page_size: '1000', voice_id: config.voiceId });
  if (after) q.set('start_after_history_item_id', after);
  const res = await fetch(`https://api.elevenlabs.io/v1/history?${q}`, { headers: { 'xi-api-key': key } });
  if (!res.ok) {
    const body = await res.text();
    if (res.status === 401 && body.includes('speech_history_read'))
      throw new Error('Your ElevenLabs key isn\'t allowed to read history. On elevenlabs.io: Developers → API Keys → edit the key → turn on History (Read). Then run this again.');
    throw new Error(`History: ${res.status} ${body}`);
  }
  const json = await res.json();
  items.push(...json.history);
  process.stdout.write(`\rRead ${items.length} history items…`);
  if (!json.has_more || !json.last_history_item_id) break;
  after = json.last_history_item_id;
}
console.log('');

// Match on the text alone (tidied: same Unicode form, no spaces or full stop at the end), preferring the
// newest item with this voice's model. The model is not required to match: ElevenLabs can label it
// differently from the id the clip was made with.
const tidy = (t) => (t ?? '').normalize('NFC').trim().replace(/\.$/, '').trim();
const byText = new Map();
for (const it of items) {
  const k = tidy(it.text);
  const list = byText.get(k) ?? [];
  list.push(it);
  byText.set(k, list);
}
const sameModel = (it) => (it.model_id ?? '').startsWith(config.modelId);
for (const list of byText.values()) list.sort((a, b) => Number(sameModel(b)) - Number(sameModel(a)) || b.date_unix - a.date_unix);
const models = [...new Set(items.map((it) => it.model_id))];
console.log(`History models: ${models.join(', ') || '(none listed)'}`);

let got = 0;
const missing = [];
const noText = [];
const tooShort = [];
const downloadFailed = [];
for (const [id, m] of wanted) {
  const found = byText.get(tidy(m.text)) ?? [];
  if (!found.length) noText.push(m.text);
  const trimmedFrames = audioFrames(readFileSync(m.file)).audio.length;
  let ok = false;
  for (const it of found.slice(0, 3)) {
    if (dry) {
      ok = true;
      break;
    }
    const res = await fetch(`https://api.elevenlabs.io/v1/history/${it.history_item_id}/audio`, { headers: { 'xi-api-key': key } });
    if (!res.ok) {
      downloadFailed.push(`${res.status} ${(await res.text()).slice(0, 160)}`);
      continue;
    }
    const buf = Buffer.from(await res.arrayBuffer());
    if (audioFrames(buf).audio.length < trimmedFrames) {
      tooShort.push(m.text); // a different, shorter take
      continue;
    }
    mkdirSync(dirname(originalOf(m.file)), { recursive: true });
    writeFileSync(originalOf(m.file), buf);
    m.trimVersion = Math.min(m.trimVersion ?? 0, TRIM_VERSION - 1);
    ok = true;
    break;
  }
  if (ok) got++;
  else missing.push(id);
  if ((got + missing.length) % 50 === 0) process.stdout.write(`\r${got + missing.length}/${wanted.length}`);
}
if (!dry) writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
console.log(`\r${dry ? 'Would recover' : 'Recovered'} ${got} of ${wanted.length} originals.`);
if (noText.length) console.log(`${noText.length} had no history item with the same text, e.g. ${noText.slice(0, 3).map((t) => `"${t}"`).join(', ')}.\nSome history texts: ${items.slice(0, 3).map((it) => `"${it.text}"`).join(', ')}`);
if (downloadFailed.length) console.log(`${downloadFailed.length} downloads failed, e.g. ${downloadFailed[0]}`);
if (tooShort.length) console.log(`${tooShort.length} history takes were shorter than the clip (not the same take), e.g. ${tooShort.slice(0, 3).join(', ')}.`);
if (missing.length) {
  console.log(`${missing.length} not found in history. They keep their current trim; check-audio.mjs will say if any sound cut off.`);
  writeFileSync('audio/not-recovered.txt', missing.join('\n'));
  console.log('Their ids are in audio/not-recovered.txt.');
}
if (!dry && got) console.log('Now run: node scripts/trim-audio.mjs');
