// Finds clips that are silent, nearly silent or cut too short, so they can be recorded again.
// Run on the Mac, in the bica folder:
//
//   node scripts/check-audio.mjs
//
// It prints the suspect clips and the command to re-record them, then you upload as usual.
import { existsSync, readFileSync } from 'node:fs';
import { MPEGDecoder } from 'mpg123-decoder';

const manifest = JSON.parse(readFileSync('audio/manifest.json', 'utf8'));
const decoder = new MPEGDecoder();
await decoder.ready;

const bad = [];
for (const [id, m] of Object.entries(manifest)) {
  if (!existsSync(m.file)) continue;
  await decoder.reset();
  const { channelData, sampleRate } = decoder.decode(new Uint8Array(readFileSync(m.file)));
  const x = channelData[0] ?? new Float32Array();
  const rms = [];
  for (let s = 0; s < x.length; s += 1152) {
    let sum = 0;
    const end = Math.min(x.length, s + 1152);
    for (let k = s; k < end; k++) sum += x[k] * x[k];
    rms.push(Math.sqrt(sum / Math.max(1, end - s)));
  }
  const peak = Math.max(0, ...rms);
  const speechMs = (rms.filter((r) => r > Math.max(0.02, peak * 0.12)).length * 1152 * 1000) / (sampleRate || 44100);
  const minMs = Math.min(350, 90 * m.text.replace(/[^a-zà-ú]/gi, '').length);
  if (peak < 0.03) bad.push([id, m.text, 'silent']);
  else if (speechMs < minMs) bad.push([id, m.text, `only ${Math.round(speechMs)} ms of speech`]);
}
decoder.free();
if (!bad.length) console.log('All clips have speech in them.');
else {
  for (const [id, text, why] of bad) console.log(`${id.padEnd(24)} ${text.padEnd(24)} ${why}`);
  console.log(`\n${bad.length} to re-record:\nELEVENLABS_API_KEY=$(cat ~/.secrets/elevenlabs_key) node scripts/make-audio.mjs --redo=${bad.map((b) => b[0]).join(',')}`);
  console.log('Then: node scripts/trim-audio.mjs && node scripts/upload-audio.mjs');
}
