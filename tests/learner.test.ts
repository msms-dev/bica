import { test } from 'node:test';
import assert from 'node:assert/strict';
import { completeStop, dueCount, gymQueue, initialState, migrate, nextStop, rateItem, streakDays, xpToday, XP } from '../src/engine/learner.ts';
import { msPerDay } from '../src/engine/srs.ts';

const T0 = Date.UTC(2026, 11, 12, 12);

test('finishing a stop marks it done, adds XP once and fills the Gym', () => {
  let s = completeStop(initialState, '0.1', ['sopa', 'frio'], ['s0-anchor'], T0);
  assert.ok(s.stops['0.1']);
  assert.equal(xpToday(s, T0), XP.stop);
  assert.equal(Object.keys(s.words).length, 2);
  s = completeStop(s, '0.1', ['sopa', 'frio'], ['s0-anchor'], T0 + 1000);
  assert.equal(xpToday(s, T0), XP.stop, 'repeating a stop gives no extra XP');
});

test('new words are due in a few days, and a wrong answer brings them back sooner', () => {
  let s = completeStop(initialState, '0.1', ['sopa'], [], T0);
  assert.equal(dueCount(s, T0), 0);
  assert.equal(dueCount(s, T0 + 4 * msPerDay), 1);
  s = rateItem(s, 'word', 'sopa', 'again', T0 + 4 * msPerDay);
  assert.equal(dueCount(s, T0 + 4 * msPerDay + 11 * 60 * 1000), 1);
});

test('the Gym queue puts due items first and caps the length', () => {
  let s = completeStop(initialState, '0.1', ['a', 'b', 'c'], ['x'], T0);
  s = completeStop(s, '0.2', ['d'], [], T0 + 5 * msPerDay);
  const q = gymQueue(s, T0 + 5 * msPerDay, 3);
  assert.equal(q.length, 3);
  assert.notEqual(q[0].id, 'd');
});

test('next stop is the first unfinished one, and the streak counts active days', () => {
  const stops = [{ id: '0.1' }, { id: '0.2' }];
  let s = completeStop(initialState, '0.1', [], [], T0);
  assert.equal(nextStop(s, stops)?.id, '0.2');
  s = completeStop(s, '0.2', [], [], T0 + msPerDay);
  assert.equal(streakDays(s, T0 + msPerDay), 2);
});

test('old saved state picks up new settings', () => {
  const s = migrate({ stops: { '0.1': T0 }, settings: { pack: 'travel' } });
  assert.equal(s.settings.pack, 'travel');
  assert.equal(s.settings.slowRate, 0.75);
});

test('progress saved before the building-block stops moves to the renumbered stops', () => {
  const s = migrate({ v: 1, stops: { '0.1': 5, '0.5': 6, '1.2': 7 } });
  assert.deepEqual(s.stops, { '0.9': 5, '1.2': 7 }, 'old whole sentence and build merged into 0.9');
  assert.equal(s.v, 6);
  const v3 = migrate({ v: 3, stops: { '0.4': 1, '0.6': 2, '0.7': 3, '0.8': 4, '0.9': 5, '0.10': 6, '0.11': 7 } });
  assert.deepEqual(v3.stops, { '0.4': 1, '0.7': 2, '0.9': 3, '0.8': 4, '0.6': 6 });
  const again = migrate(s);
  assert.deepEqual(again.stops, s.stops, 'already-migrated progress is left alone');
});

test('version 5 moves Units 1 and 2 stops and leaves the new ones not done', () => {
  const s = migrate({ v: 4, stops: { '1.3': 1, '1.5': 2, '1.6': 3, '2.1': 4, '2.2': 5, '2.6': 6 } });
  assert.deepEqual(s.stops, { '1.4': 1, '1.6': 2, '1.8': 3, '2.3': 4, '2.2': 5, '2.4': 6 });
  assert.ok(!s.stops['1.3'] && !s.stops['1.7'] && !s.stops['2.1']);
});

test('version 6 moves the old Unit 4 stops and leaves the new verb stops not done', () => {
  const s = migrate({ v: 5, stops: { '4.1': 1, '4.2': 2, '4.3': 3, '4.4': 4, '4.5': 5, '4.6': 6 } });
  assert.deepEqual(s.stops, { '4.1': 1, '4.2': 2, '4.4': 3, '4.8': 4, '4.9': 5, '4.10': 6 });
});
