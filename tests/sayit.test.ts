import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bestOf, checkSaid, expectedWords, normalise } from '../src/engine/sayit.ts';

test('normalise ignores accents, capitals and punctuation', () => {
  assert.equal(normalise('Está,'), 'esta');
  assert.equal(normalise('Chamo-me'), 'chamo-me');
});

test('a perfect answer passes with every word heard', () => {
  const r = checkSaid('A sopa está quente.', 'a sopa esta quente');
  assert.equal(r.score, 1);
  assert.ok(r.passed);
  assert.ok(r.words.every((w) => w.heard));
});

test('one missed word in four still passes, two do not', () => {
  assert.ok(checkSaid('Quero um café, por favor.', 'quero um café por').passed);
  assert.equal(checkSaid('A sopa está quente.', 'a sopa').passed, false);
});

test('words must come in order', () => {
  const r = checkSaid('Eu não gosto de sopa fria.', 'fria sopa de gosto não eu');
  assert.equal(r.passed, false);
});

test('a word one letter off counts, but short words must be exact', () => {
  const r = checkSaid('Eu gosto de chocolate.', 'eu gosto de chocolati');
  assert.ok(r.words[3].heard && r.words[3].close);
  assert.equal(checkSaid('Eu sou inglês.', 'eu so ingles').words[1].heard, false);
});

test('digits count as the number words, and hyphenated words can come back split', () => {
  assert.ok(checkSaid('Tenho três irmãos.', 'tenho 3 irmãos').passed);
  const r = checkSaid('Chamo-me Maxwell.', 'chamo me Maxwell');
  assert.ok(r.words[0].heard && r.words[1].heard);
});

test('the best of several guesses is used', () => {
  const r = bestOf('A sopa está quente.', ['a sopa esta frente', 'a sopa esta quente']);
  assert.equal(r.score, 1);
  assert.ok(expectedWords('A sopa está quente.').includes('quente'));
});
