import { test } from 'node:test';
import assert from 'node:assert/strict';
import { searchVerbs } from '../src/course/verbSearch.ts';

test('a form you have seen finds its verb, person and tense', () => {
  const r = searchVerbs('fui');
  const ids = r.forms.map((h) => `${h.verb.id}:${h.tense}:${h.person}`).sort();
  assert.deepEqual(ids, ['ir:past:0', 'ser:past:0']);
  assert.ok(r.note?.includes('share all five forms'));
});

test('English finds the verbs that mean it, and "be" explains ser and estar', () => {
  const r = searchVerbs('be');
  const ids = r.verbs.map((v) => v.id);
  assert.ok(ids.includes('ser') && ids.includes('estar'));
  assert.ok(ids.indexOf('ser') < ids.indexOf('beber'), 'the English meaning comes before verbs that only start with it');
  assert.ok(r.note?.includes('Sou'));
  assert.ok(searchVerbs('eat').verbs.some((v) => v.id === 'comer'));
});

test('the start of a verb finds it, accents and capitals do not matter', () => {
  assert.equal(searchVerbs('Com').verbs[0].id, 'comecar');
  assert.ok(searchVerbs('comer').verbs.some((v) => v.id === 'comer'));
  assert.ok(searchVerbs('comemos').forms.some((h) => h.verb.id === 'comer' && h.person === 3));
  assert.ok(searchVerbs('vao').forms.some((h) => h.verb.id === 'ir'));
  assert.deepEqual(searchVerbs('  ').verbs, []);
});
