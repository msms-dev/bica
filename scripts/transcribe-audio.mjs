// Writes down what each clip actually says, with ElevenLabs speech-to-text, so check-audio.mjs can
// flag clips that are mumbled, garbled or say the wrong thing. Run on the Mac, in the bica folder:
//
//   node scripts/transcribe-audio.mjs --dry-run      (how many clips and minutes, spends nothing)
//   ELEVENLABS_API_KEY=$(cat ~/.secrets/elevenlabs_key) node scripts/transcribe-audio.mjs
//   node scripts/transcribe-audio.mjs --model=scribe_v1   (another speech-to-text model)
//
// Results go in audio/transcripts.json. A clip is only sent again when its audio changes, so after the
// first run only new or re-recorded clips cost anything.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { audioFrames, FRAME_MS } from './audio-lib.mjs';

const args = process.argv.slice(2);
const dry = args.includes('--dry-run');
let model = (args.find((a) => a.startsWith('--model=')) ?? '--model=scribe_v2').slice(8);
const manifest = JSON.parse(readFileSync('audio/manifest.json', 'utf8'));
const outPath = 'audio/transcripts.json';
const transcripts = existsSync(outPath) ? JSON.parse(readFileSync(outPath, 'utf8')) : {};

const sha = (buf) => createHash('sha1').update(buf).digest('hex').slice(0, 12);
const todo = [];
let ms = 0;
for (const [id, m] of Object.entries(manifest)) {
  if (!existsSync(m.file)) continue;
  const buf = readFileSync(m.file);
  const audio = sha(buf);
  if (transcripts[id]?.audio === audio) continue;
  todo.push({ id, m, buf, audio });
  ms += audioFrames(buf).audio.length * FRAME_MS;
}
console.log(`${todo.length} clips to transcribe, about ${Math.ceil(ms / 60000)} minutes of audio.`);
if (dry || !todo.length) process.exit(0);

const key = process.env.ELEVENLABS_API_KEY;
if (!key) throw new Error('Set ELEVENLABS_API_KEY first: ELEVENLABS_API_KEY=$(cat ~/.secrets/elevenlabs_key) node scripts/transcribe-audio.mjs');

async function transcribe(buf) {
  for (let attempt = 1; ; attempt++) {
    const form = new FormData();
    form.append('model_id', model);
    form.append('language_code', 'por');
    form.append('tag_audio_events', 'false');
    form.append('file', new Blob([buf], { type: 'audio/mpeg' }), 'clip.mp3');
    const res = await fetch('https://api.elevenlabs.io/v1/speech-to-text', { method: 'POST', headers: { 'xi-api-key': key }, body: form });
    if (res.ok) return res.json();
    const body = await res.text();
    if ((res.status === 429 || res.status >= 500) && attempt < 6) {
      await new Promise((r) => setTimeout(r, 2000 * attempt));
      continue;
    }
    if (res.status === 401 && body.includes('speech_to_text'))
      throw new Error('Your ElevenLabs key isn\'t allowed to use speech-to-text. On elevenlabs.io: Developers → API Keys → edit the key → turn on Speech to Text. Then run this again.');
    // An older account may not have this model yet: fall back once.
    if (res.status < 500 && /model/i.test(body) && model !== 'scribe_v1') {
      console.log(`\n${model} isn't available (${res.status}); using scribe_v1.`);
      model = 'scribe_v1';
      continue;
    }
    throw new Error(`${res.status} ${body}`);
  }
}

let done = 0;
const queue = [...todo];
async function worker() {
  for (let job = queue.shift(); job; job = queue.shift()) {
    const r = await transcribe(job.buf);
    transcripts[job.id] = { audio: job.audio, heard: (r.text ?? '').trim(), language: r.language_code, model };
    done++;
    if (done % 20 === 0 || done === todo.length) {
      writeFileSync(outPath, JSON.stringify(transcripts, null, 2));
      process.stdout.write(`\r${done}/${todo.length}`);
    }
  }
}
await Promise.all([worker(), worker(), worker(), worker()]);
writeFileSync(outPath, JSON.stringify(transcripts, null, 2));
console.log('\nDone. Now run: node scripts/check-audio.mjs');
