// Cuts the breath the voice sometimes adds after a clip. A clip without a breath at the end is left
// exactly as recorded. Run on the Mac, in the bica folder, after make-audio.mjs:
//
//   node scripts/trim-audio.mjs --preview   (writes 12 before/after pairs to audio-test/trim to listen to)
//   node scripts/trim-audio.mjs             (trims new clips, and re-trims older ones from their originals)
//   node scripts/upload-audio.mjs           (uploads whatever changed)
//
// How it works: the clip is decoded to measure how loud each MP3 frame (about 26 ms) is. The speech
// end follows soft word endings (a barely-said -e, a hushed -s) down to the room's quiet level. If a
// sound starts again after that silence (a faint breath, or a short quieter burst after a real pause),
// the clip is cut where it starts, keeping the word and the silence before the breath. The MP3 is cut
// on a frame boundary, so nothing is re-encoded.
//
// The untouched recording is kept in audio/originals/, and trimming always starts from it, so the
// rules can change and every clip can be trimmed again. Clips trimmed before originals were kept
// can get theirs back from ElevenLabs with scripts/recover-audio.mjs.
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, dirname } from 'node:path';
import { audioFrames, cutFrames, FRAME_MS, freeDecoder, keepFrames, measure, originalOf, TRIM_VERSION } from './audio-lib.mjs';

const preview = process.argv.includes('--preview');
const manifestPath = 'audio/manifest.json';
if (!existsSync(manifestPath)) throw new Error('No clips yet. Run scripts/make-audio.mjs first.');
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));

/** The untouched recording of a clip, saving it first if the clip hasn't been trimmed yet. */
function original(m) {
  const orig = originalOf(m.file);
  if (existsSync(orig)) return orig;
  if (m.trimmed) return null; // trimmed by the old rules, before originals were kept
  mkdirSync(dirname(orig), { recursive: true });
  copyFileSync(m.file, orig);
  return orig;
}

async function trimmed(buf, m) {
  const { audio } = audioFrames(buf);
  if (audio.length < 4) return buf;
  const { rms } = await measure(buf);
  // A sentence's word timings say when its last word starts: keep at least 300 ms after that.
  const lastWord = m?.timings?.length ? Math.max(...m.timings) : 0;
  const minEnd = lastWord ? Math.ceil((lastWord + 300) / FRAME_MS) : 0;
  const keep = keepFrames(rms.slice(0, audio.length), minEnd);
  return keep >= audio.length ? buf : cutFrames(buf, keep);
}

const entries = Object.entries(manifest).filter(([, m]) => existsSync(m.file) && (m.trimVersion ?? 0) < TRIM_VERSION);

if (preview) {
  mkdirSync('audio-test/trim', { recursive: true });
  const ready = entries.filter(([, m]) => existsSync(originalOf(m.file)) || !m.trimmed);
  const pick = [...ready.filter(([, m]) => m.kind === 'v').slice(0, 6), ...ready.filter(([, m]) => m.kind !== 'v').slice(0, 6)];
  for (const [id, m] of pick) {
    const src = readFileSync(existsSync(originalOf(m.file)) ? originalOf(m.file) : m.file);
    const out = await trimmed(src, m);
    const name = basename(m.file, '.mp3');
    writeFileSync(`audio-test/trim/${name}-before.mp3`, src);
    writeFileSync(`audio-test/trim/${name}-after.mp3`, out);
    const cut = audioFrames(src).audio.length - audioFrames(out).audio.length;
    console.log(`${id.padEnd(24)} cut ${Math.round(cut * FRAME_MS)} ms`);
  }
  console.log('Listen with: open audio-test/trim');
} else {
  let changed = 0;
  const noOriginal = [];
  for (const [id, m] of entries) {
    const orig = original(m);
    if (!orig) {
      noOriginal.push(id);
      continue;
    }
    const out = await trimmed(readFileSync(orig), m);
    const now = readFileSync(m.file);
    if (!out.equals(now)) {
      writeFileSync(m.file, out);
      m.uploaded = false;
      changed++;
    }
    m.trimmed = true;
    m.trimVersion = TRIM_VERSION;
  }
  writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
  console.log(`Trimmed ${changed} of ${entries.length - noOriginal.length} clips.`);
  if (noOriginal.length) {
    console.log(`\n${noOriginal.length} clips were trimmed by the old rules and have no original saved yet.`);
    console.log('Get the originals back from ElevenLabs (free), then trim again:');
    console.log('  ELEVENLABS_API_KEY=$(cat ~/.secrets/elevenlabs_key) node scripts/recover-audio.mjs');
    console.log('  node scripts/trim-audio.mjs');
  } else console.log('Now run: node scripts/upload-audio.mjs');
}
freeDecoder();
