// Shared audio helpers for the Bica scripts: reading MP3 frames, measuring loudness, and deciding
// where a clip's speech really ends. Used by trim-audio.mjs, check-audio.mjs and the tests.
import { MPEGDecoder } from 'mpg123-decoder';

/** Bumped when the trimming rules change, so trim-audio.mjs re-trims every clip from its original. */
export const TRIM_VERSION = 4;
/** Where the untouched recording of a clip is kept. */
export const originalOf = (file) => file.replace(/^audio\//, 'audio/originals/');

// ---- MP3 frames ----------------------------------------------------------------------------
const BITRATES = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320];
const RATES = [44100, 48000, 32000];
/** One MP3 frame holds 1152 samples: about 26 ms at 44.1 kHz. */
export const FRAME_MS = (1152 / 44100) * 1000;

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

/** The audio frames of a clip (without the Info frame), and where the Info header is. */
export function audioFrames(buf) {
  const fr = frames(buf);
  if (!fr.length) return { audio: [], info: -1 };
  const info = infoOffset(buf, fr[0]);
  return { audio: info >= 0 ? fr.slice(1) : fr, info };
}

/** The first `keep` audio frames of a clip, with the Info header's counts fixed so players show the right length. */
export function cutFrames(buf, keep) {
  const { audio, info } = audioFrames(buf);
  const endByte = audio[keep - 1].start + audio[keep - 1].len;
  const out = Buffer.from(buf.subarray(0, endByte));
  if (info >= 0) {
    const flags = out.readUInt32BE(info + 4);
    let p = info + 8;
    if (flags & 1) {
      out.writeUInt32BE(keep, p);
      p += 4;
    }
    if (flags & 2) out.writeUInt32BE(out.length, p);
  }
  return out;
}

// ---- Loudness -------------------------------------------------------------------------------
let decoder = null;
let ready = null;
/** One decoder, used by one caller at a time (make-audio records three clips at once). */
let queue = Promise.resolve();
async function dec() {
  if (!ready) {
    decoder = new MPEGDecoder();
    ready = decoder.ready;
  }
  await ready;
  await decoder.reset();
  return decoder;
}
export function freeDecoder() {
  decoder?.free();
  decoder = null;
  ready = null;
}

/** RMS loudness of each 1152-sample frame, plus the loudest single sample and how many samples hit the ceiling. */
export function measure(buf) {
  const run = queue.then(() => measureNow(buf));
  queue = run.catch(() => {});
  return run;
}

async function measureNow(buf) {
  const d = await dec();
  const { channelData, sampleRate } = d.decode(new Uint8Array(buf));
  const x = channelData[0] ?? new Float32Array();
  const rms = [];
  let maxSample = 0;
  let clipped = 0;
  for (let s = 0; s < x.length; s += 1152) {
    let sum = 0;
    const end = Math.min(x.length, s + 1152);
    for (let k = s; k < end; k++) {
      const v = Math.abs(x[k]);
      sum += v * v;
      if (v > maxSample) maxSample = v;
      if (v >= 0.995) clipped++;
    }
    rms.push(Math.sqrt(sum / Math.max(1, end - s)));
  }
  return { rms, maxSample, clipped, sampleRate: sampleRate || 44100 };
}

// ---- Where speech is --------------------------------------------------------------------------
/** Loud frames: above 12% of the clip's loudest frame. Gaps of up to 3 frames join a segment. */
export function segments(rms) {
  const peak = Math.max(...rms, 1e-9);
  const segs = [];
  for (let k = 0; k < rms.length; k++) {
    if (rms[k] <= peak * 0.12) continue;
    const last = segs[segs.length - 1];
    if (last && k - last.end <= 3) last.end = k;
    else segs.push({ start: k, end: k });
  }
  return segs;
}

/** The quiet level of the recording: the 10th-quietest percent of frames. */
export function noiseFloor(rms) {
  const sorted = [...rms].sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length * 0.1)] ?? 0;
}

/**
 * Where the speech ends, as a frame index (exclusive), and whether a breath was found after it.
 *
 * European Portuguese often ends words very softly: a final -e that is barely said, a hushed -s
 * ("peixe", "noite", "mais"). Those quiet sounds sit right after the word with no gap, so they
 * count as speech: the end follows the sound down until it reaches the room's quiet level.
 * A breath is different: a short (under 320 ms), much quieter burst after a real pause (260 ms or more).
 * `minEnd` is a frame the speech is known to reach (from the word timings of a sentence): never cut before it.
 */
export function speechEnd(rms, minEnd = 0) {
  const peak = Math.max(...rms, 1e-9);
  const segs = segments(rms);
  if (!segs.length) return { end: rms.length, breathAt: -1 };
  let breathAt = -1;
  while (segs.length > 1) {
    const s = segs[segs.length - 1];
    const prev = segs[segs.length - 2];
    const loud = Math.max(...rms.slice(s.start, s.end + 1));
    const gap = s.start - prev.end - 1;
    // Strict on purpose: cutting a real syllable is far worse than leaving a breath in.
    if (gap >= 10 && s.end - s.start + 1 <= 12 && loud < peak * 0.25 && s.start > minEnd) {
      breathAt = s.start;
      segs.pop();
    } else break;
  }
  // Follow the soft tail down: frames still clearly above the quiet level belong to the word.
  const quiet = Math.max(peak * 0.02, noiseFloor(rms) * 2);
  const limit = breathAt >= 0 ? breathAt - 2 : rms.length;
  let end = Math.max(segs[segs.length - 1].end + 1, Math.min(minEnd, limit));
  while (end < limit && end - segs[segs.length - 1].end <= 15 && rms[end] > quiet) end++;
  return { end, breathAt };
}

/** Frames of quiet kept after the speech: about 260 ms, so the clip never stops dead. */
export const TAIL_FRAMES = 10;

/**
 * Where a faint sound starts again after the speech has gone quiet: usually a soft breath, too quiet
 * to look like speech (around 1–3% of the voice's loudest). -1 if the quiet just carries on.
 * Silence here is under 0.8% of the peak; the sound must come after 50 ms of silence and last 80 ms.
 */
export function softBreathAt(rms, end) {
  const peak = Math.max(...rms, 1e-9);
  const silent = Math.max(peak * 0.008, noiseFloor(rms) * 1.5);
  let k = end;
  while (k < rms.length && rms[k] > silent) k++; // the word dying away
  const quietFrom = k;
  while (k < rms.length && rms[k] <= silent) k++;
  if (k >= rms.length || k - quietFrom < 2) return -1; // needs 50 ms of real silence first
  // …and must last 80 ms or more, so a click or a blip in the silence doesn't count.
  let len = 0;
  while (k + len < rms.length && rms[k + len] > silent) len++;
  return len >= 3 ? k : -1;
}

/**
 * Where a breath at the end starts, as a frame index, or -1 if there is none: either a short, quieter
 * burst after a real pause, or a faint sound that starts again after the silence.
 */
export function breathStart(rms, minEnd = 0) {
  const { end, breathAt } = speechEnd(rms, minEnd);
  const soft = softBreathAt(rms, end);
  const at = [breathAt >= 0 ? breathAt - 1 : -1, soft].filter((k) => k >= 0);
  return at.length ? Math.min(...at) : -1;
}

/**
 * How many frames to keep when trimming. A clip is only trimmed if it ends with a breath: then it is
 * cut where the breath starts, keeping the word and the silence after it. Otherwise it is left whole.
 */
export function keepFrames(rms, minEnd = 0) {
  const at = breathStart(rms, minEnd);
  return at >= 0 ? Math.max(1, at) : rms.length;
}

// ---- Comparing what was said with what should be said ----------------------------------------------
const NUMBERS = ['zero', 'um', 'dois', 'tres', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez', 'onze', 'doze', 'treze', 'catorze', 'quinze', 'dezasseis', 'dezassete', 'dezoito', 'dezanove', 'vinte'];

/** Lower case, no accents or punctuation, numbers as words: so "6 pães!" and "Seis pães." match. */
export function normalise(text) {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\b\d+\b/g, (n) => NUMBERS[Number(n)] ?? n)
    .replace(/[-–—]/g, ' ')
    .replace(/[^a-z ]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function editDistance(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}

/**
 * How closely what was heard matches the text, from 0 to 1. Letters are compared, so one slightly
 * misheard word in a sentence costs little, while a wrong or missing word costs a lot.
 * For a word card ("o pão") the article may be dropped by the listener, so that counts as a match too.
 */
export function similarity(expected, heard) {
  const e = normalise(expected);
  const h = normalise(heard);
  if (!e) return 1;
  const score = (x) => 1 - editDistance(x, h) / Math.max(x.length, h.length, 1);
  const bare = e.replace(/^(o|a|os|as) /, '');
  return Math.max(score(e), score(bare));
}
