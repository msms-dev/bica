import { test } from 'node:test';
import assert from 'node:assert/strict';
// @ts-expect-error plain JS script module
import { keepFrames, speechEnd, similarity } from '../scripts/audio-lib.mjs';

const word = (n: number, level = 0.5) => Array(n).fill(level);
const quiet = (n: number) => Array(n).fill(0.002);

test('a soft word ending (a hushed -e or -sh) is kept, not trimmed as a breath', () => {
  // Loud word, then a soft tail at 5% of the peak straight after it (like "peixe"), then silence.
  const rms = [...quiet(5), ...word(20), ...word(6, 0.025), ...quiet(30)];
  const { end } = speechEnd(rms);
  assert.ok(end >= 31, `ends at ${end}, should include the soft tail ending at 31`);
  assert.equal(keepFrames(rms), rms.length, 'no breath, so nothing is trimmed');
});

test('a breath after a real pause is cut, with quiet kept before it', () => {
  const rms = [...quiet(5), ...word(20), ...quiet(12), ...word(8, 0.12), ...quiet(10)];
  const { breathAt } = speechEnd(rms);
  assert.equal(breathAt, 37);
  const keep = keepFrames(rms);
  assert.equal(keep, 36, 'cut where the breath starts, keeping the silence before it');
});

test('a second loud word after a pause is speech, not a breath', () => {
  const rms = [...quiet(5), ...word(20), ...quiet(12), ...word(10, 0.4), ...quiet(20)];
  assert.equal(speechEnd(rms).breathAt, -1);
  assert.equal(keepFrames(rms), rms.length);
});

test('speech-to-text comparison ignores accents, punctuation, numbers and a dropped article', () => {
  assert.equal(similarity('Seis pães, por favor.', '6 pães por favor'), 1);
  assert.equal(similarity('o pão', 'Pão.'), 1);
  assert.ok(similarity('Gosto de café.', 'Gosto de chá.') < 0.85);
  assert.ok(similarity('Eu sou inglês.', 'Não sei.') < 0.7);
});

test('a quieter last word after a pause is never cut when the timings say it is there', () => {
  // "Quanto ... custa?": the second word is short and quiet, after a pause.
  const rms = [...quiet(5), ...word(15), ...quiet(11), ...word(10, 0.1), ...quiet(20)];
  assert.equal(speechEnd(rms).breathAt, 31); // looks like a breath on loudness alone
  assert.equal(keepFrames(rms, 34), rms.length, 'kept once the timings say the last word starts there');
});

test('a faint breath after the silence is left out (like subir and tudo)', () => {
  // Word, a soft tail, silence, then a breath at 2% of the peak.
  const rms = [...quiet(2), ...word(14), ...word(2, 0.012), ...quiet(3), ...word(5, 0.01), ...quiet(2)];
  const keep = keepFrames(rms);
  assert.ok(keep <= 21, `keeps ${keep}, should stop before the breath at 21`);
  assert.ok(keep >= 16, 'keeps the whole word');
});

test('a clip with no breath is left exactly as recorded, silence and all', () => {
  const rms = [...quiet(3), ...word(20), ...quiet(40)];
  assert.equal(keepFrames(rms), rms.length);
});
