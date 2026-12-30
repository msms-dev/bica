import { test } from 'node:test';
import assert from 'node:assert/strict';
import { UNITS, ALL_STOPS } from '../src/course/index.ts';
import { PLACES, PLACE_XY, placeOfUnit } from '../src/course/places.ts';
import { currentPlaceIndex, placeDone } from '../src/engine/journey.ts';
import { initialState } from '../src/engine/learner.ts';

test('every unit belongs to exactly one place, and places run in course order', () => {
  const placed = PLACES.flatMap((p) => p.units);
  assert.deepEqual([...placed].sort((a, b) => a - b), UNITS.map((u) => u.id).sort((a, b) => a - b));
  assert.equal(new Set(placed).size, placed.length);
  assert.deepEqual(placed, [...placed].sort((a, b) => a - b));
});

test('every place has a spot on the map and at least one checked fact with a source', () => {
  for (const p of PLACES) {
    assert.ok(PLACE_XY[p.id], p.id);
    assert.ok(p.facts.length > 0, p.id);
    for (const f of p.facts) assert.match(f.source, /^https:\/\//, p.id);
  }
});

test('the journey starts in Lisboa and ends in the Algarve', () => {
  assert.equal(PLACES[0].id, 'lisboa');
  assert.equal(PLACES[PLACES.length - 1].id, 'algarve');
  assert.equal(placeOfUnit(25).id, 'algarve');
});

test('you are in Lisboa at the start, and in the last place once every stop is done', () => {
  assert.equal(currentPlaceIndex(initialState), 0);
  const all = { ...initialState, stops: Object.fromEntries(ALL_STOPS.map((s) => [s.id, 1])) };
  assert.equal(currentPlaceIndex(all), PLACES.length - 1);
  assert.ok(PLACES.every((p) => placeDone(all as typeof initialState, p)));
});
