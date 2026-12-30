// Where you are on the journey around Portugal.
import { ALL_STOPS, type UnitEntry } from '../course/index.ts';
import { PLACES, placeOfUnit, unitsOfPlace, type Place } from '../course/places.ts';
import { nextStop, type LearnerState } from './learner.ts';

export const unitDone = (state: LearnerState, u: UnitEntry) => u.stops.length > 0 && u.stops.every((s) => state.stops[s.id]);
export const placeDone = (state: LearnerState, p: Place) => unitsOfPlace(p).every((u) => unitDone(state, u));

/** Which place you're in: where your next stop is, or the last place once everything is done. */
export function currentPlaceIndex(state: LearnerState): number {
  const next = nextStop(state, ALL_STOPS);
  if (!next) return PLACES.length - 1;
  return PLACES.indexOf(placeOfUnit(next.unit));
}
