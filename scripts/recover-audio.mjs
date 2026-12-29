// Gets back the untouched recordings of clips that were trimmed before originals were kept, from
// your ElevenLabs history. Downloading from history is free: no characters are spent.
// Run on the Mac, in the bica folder:
//
//   ELEVENLABS_API_KEY=$(cat ~/.secrets/elevenlabs_key) node scripts/recover-audio.mjs --dry-run   (just counts)
//   ELEVENLABS_API_KEY=$(cat ~/.secrets/elevenlabs_key) node scripts/recover-audio.mjs
//   node scripts/trim-audio.mjs      (re-trims them with the new rules)
//
// Each clip is matched to its take by the audio itself (see below), so the match is exact.
// --dry-run downloads the takes to match them but saves nothing.
import { createHash } from 'node:crypto';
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

// History items rarely carry their text, so clips are matched on the audio itself: a trimmed clip is the
// first part of its original, byte for byte. Each clip is keyed by its first audio frames (up to 30,
// about 0.8 s, which always includes speech), and each history take is checked against those keys.
const MAX_KEY = 30;
const frameBytes = (buf, k) => {
  const { audio } = audioFrames(buf);
  if (audio.length < k) return null;
  return buf.subarray(audio[0].start, audio[k - 1].start + audio[k - 1].len);
};
const hash = (b) => createHash('sha1').update(b).digest('hex');
const keyOf = new Map(); // "k:hash" → clip id
const sizes = new Set();
for (const [id, m] of wanted) {
  const buf = readFileSync(m.file);
  const k = Math.min(MAX_KEY, audioFrames(buf).audio.length);
  const b = frameBytes(buf, k);
  if (!b) continue;
  keyOf.set(`${k}:${hash(b)}`, id);
  sizes.add(k);
}

let got = 0;
let checked = 0;
let failed = 0;
const found = new Set();
const queue = [...items];
async function worker() {
  for (let it = queue.shift(); it; it = queue.shift()) {
    if (found.size === wanted.length) return;
    const res = await fetch(`https://api.elevenlabs.io/v1/history/${it.history_item_id}/audio`, { headers: { 'xi-api-key': key } });
    checked++;
    if (!res.ok) {
      failed++;
      if (failed === 1) console.log(`\nA download failed: ${res.status} ${(await res.text()).slice(0, 160)}`);
      continue;
    }
    const buf = Buffer.from(await res.arrayBuffer());
    for (const k of sizes) {
      const b = frameBytes(buf, k);
      const id = b && keyOf.get(`${k}:${hash(b)}`);
      if (!id || found.has(id)) continue;
      found.add(id);
      got++;
      if (!dry) {
        const m = manifest[id];
        mkdirSync(dirname(originalOf(m.file)), { recursive: true });
        writeFileSync(originalOf(m.file), buf);
        m.trimVersion = Math.min(m.trimVersion ?? 0, TRIM_VERSION - 1);
      }
      break;
    }
    if (checked % 50 === 0) {
      process.stdout.write(`\rChecked ${checked}/${items.length} history takes, matched ${got} clips…`);
      if (!dry) writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
    }
  }
}
await Promise.all([worker(), worker(), worker(), worker()]);
const missing = wanted.map(([id]) => id).filter((id) => !found.has(id));
if (!dry) writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
console.log(`\r${dry ? 'Would recover' : 'Recovered'} ${got} of ${wanted.length} originals (checked ${checked} history takes${failed ? `, ${failed} downloads failed` : ''}).`);
if (missing.length) {
  console.log(`${missing.length} not found in history. They keep their current trim; the report shows any that sound cut off.`);
  writeFileSync('audio/not-recovered.txt', missing.join('\n'));
  console.log('Their ids are in audio/not-recovered.txt.');
}
if (!dry && got) console.log('Now run: node scripts/trim-audio.mjs');
