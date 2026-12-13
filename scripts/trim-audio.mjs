// Cuts the breath or gasp the voice sometimes adds after a clip, and any long silence at the end.
// Run on the Mac, in the bica folder, after make-audio.mjs:
//
//   node scripts/trim-audio.mjs --preview   (writes 12 before/after pairs to audio-test/trim to listen to)
//   node scripts/trim-audio.mjs             (trims every clip in audio/ and marks it for upload)
//   node scripts/upload-audio.mjs           (re-uploads the trimmed clips)
//
// How it works: the clip is decoded to measure how loud each MP3 frame (about 26 ms) is. Speech is
// the loud part. A short, quieter sound after a gap at the very end is a breath, so it goes, and
// the file is cut a little after the last spoken frame. The MP3 itself is cut on a frame boundary,
// so nothing is re-encoded and the voice is untouched. Already-trimmed clips are skipped.
import { existsSync, mkdirSync, readFileSync, writeFileSync, copyFileSync } from 'node:fs';
import { basename } from 'node:path';
import { MPEGDecoder } from 'mpg123-decoder';

const preview = process.argv.includes('--preview');
const manifestPath = 'audio/manifest.json';
if (!existsSync(manifestPath)) throw new Error('No clips yet. Run scripts/make-audio.mjs first.');
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));

// ---- MP3 frames ----------------------------------------------------------------------------
const BITRATES = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320];
const RATES = [44100, 48000, 32000];

/** Byte offsets of each MPEG-1 Layer III frame. */
export function frames(buf) {
  let i = 0;
  if (buf[0] === 0x49 && buf[1] === 0x44 && buf[2] === 0x33) {
    const size = (buf[6] << 21) | (buf[7] << 14) | (buf[8] << 7) | buf[9];
    i = 10 + size;
  }
  const out = [];
  while (i + 4 <= buf.length) {
    if (buf[i] !== 0xff || (buf[i + 1] & 0xe0) !== 0xe0) {
      i++;
      continue;
    }
    const br = BITRATES[buf[i + 2] >> 4];
    const sr = RATES[(buf[i + 2] >> 2) & 3];
    const pad = (buf[i + 2] >> 1) & 1;
    if (!br || !sr) {
      i++;
      continue;
    }
    const len = Math.floor((144000 * br) / sr) + pad;
    out.push({ start: i, len });
    i += len;
  }
  return out;
}

/** The Xing/Info frame at the start, if any (it holds a frame count that must stay right). */
function infoOffset(buf, f) {
  const s = buf.toString('latin1', f.start, f.start + f.len);
  const at = Math.max(s.indexOf('Xing'), s.indexOf('Info'));
  return at >= 0 ? f.start + at : -1;
}

// ---- Loudness -------------------------------------------------------------------------------
const decoder = new MPEGDecoder();
await decoder.ready;

/** RMS loudness of each 1152-sample frame. */
async function loudness(buf) {
  await decoder.reset();
  const { channelData } = decoder.decode(new Uint8Array(buf));
  const x = channelData[0];
  const out = [];
  for (let s = 0; s < x.length; s += 1152) {
    let sum = 0;
    const end = Math.min(x.length, s + 1152);
    for (let k = s; k < end; k++) sum += x[k] * x[k];
    out.push(Math.sqrt(sum / Math.max(1, end - s)));
  }
  return out;
}

/**
 * How many audio frames to keep. Speech = frames above 12% of the clip's loudest frame.
 * A final burst after a gap of 3+ quiet frames that is short (under ~0.45 s) and quieter than
 * 45% of the peak is a breath, and is cut. Then keep 3 frames (~80 ms) of tail.
 */
export function keepFrames(rms) {
  const peak = Math.max(...rms, 1e-9);
  const on = rms.map((r) => r > peak * 0.12);
  const segs = [];
  for (let k = 0; k < on.length; k++) {
    if (!on[k]) continue;
    const last = segs[segs.length - 1];
    if (last && k - last.end <= 3) last.end = k;
    else segs.push({ start: k, end: k });
  }
  if (!segs.length) return rms.length;
  while (segs.length > 1) {
    const s = segs[segs.length - 1];
    const loud = Math.max(...rms.slice(s.start, s.end + 1));
    if (s.end - s.start + 1 <= 17 && loud < peak * 0.45) segs.pop();
    else break;
  }
  return Math.min(rms.length, segs[segs.length - 1].end + 1 + 3);
}

async function trim(buf) {
  const fr = frames(buf);
  if (fr.length < 4) return null;
  const info = infoOffset(buf, fr[0]);
  const audio = info >= 0 ? fr.slice(1) : fr;
  const rms = await loudness(buf);
  // The decoder skips the Info frame, so rms[k] lines up with audio[k].
  const keep = keepFrames(rms.slice(0, audio.length));
  if (keep >= audio.length - 1) return null;
  const endByte = audio[keep - 1].start + audio[keep - 1].len;
  const out = Buffer.from(buf.subarray(0, endByte));
  if (info >= 0) {
    // Fix the frame and byte counts in the Info header so players show the right length.
    const flags = out.readUInt32BE(info + 4);
    let p = info + 8;
    if (flags & 1) {
      out.writeUInt32BE(keep, p);
      p += 4;
    }
    if (flags & 2) out.writeUInt32BE(out.length, p);
  }
  return { out, before: audio.length, after: keep };
}

// ---- Run ------------------------------------------------------------------------------------
const entries = Object.entries(manifest).filter(([, m]) => existsSync(m.file) && !m.trimmed);
if (preview) {
  mkdirSync('audio-test/trim', { recursive: true });
  const pick = [...entries.filter(([, m]) => m.kind === 'v').slice(0, 6), ...entries.filter(([, m]) => m.kind !== 'v').slice(0, 6)];
  for (const [id, m] of pick) {
    const buf = readFileSync(m.file);
    const r = await trim(buf);
    const name = basename(m.file, '.mp3');
    copyFileSync(m.file, `audio-test/trim/${name}-before.mp3`);
    writeFileSync(`audio-test/trim/${name}-after.mp3`, r ? r.out : buf);
    console.log(`${id}: ${r ? `${r.before} → ${r.after} frames (cut ${((r.before - r.after) * 26).toFixed(0)} ms)` : 'nothing to cut'}`);
  }
  console.log('Listen with: open audio-test/trim');
} else {
  let cut = 0;
  for (const [, m] of entries) {
    const buf = readFileSync(m.file);
    const r = await trim(buf);
    if (r) {
      writeFileSync(m.file, r.out);
      m.uploaded = false;
      cut++;
    }
    m.trimmed = true;
  }
  writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
  console.log(`Trimmed ${cut} of ${entries.length} clips. Now run: node scripts/upload-audio.mjs`);
}
decoder.free();
