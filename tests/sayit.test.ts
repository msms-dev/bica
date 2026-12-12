import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkSaid, normalise } from '../src/engine/sayit.ts';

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
