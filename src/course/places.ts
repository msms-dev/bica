// A viagem: the course as a journey by tram around Portugal. Each place holds a run of units.
// Facts are short, true and checked against a source (see facts below); they appear on the
// arrival postcard and now and then on idea pages.
import { UNITS, type UnitEntry } from './index.ts';

export type PlaceId = 'lisboa' | 'sintra' | 'obidos' | 'coimbra' | 'aveiro' | 'porto' | 'braga' | 'douro' | 'evora' | 'algarve';

export type Fact = { text: string; source: string };

export type Place = {
  id: PlaceId;
  name: string;
  /** How the journey line names it, e.g. "the Douro valley". */
  called: string;
  /** Units held here, in order. */
  units: number[];
  /** Short, checked facts. The first is the one on the postcard. */
  facts: Fact[];
};

export const PLACES: Place[] = [
  { id: 'lisboa', name: 'Lisboa', called: 'Lisboa', units: [0, 1, 2], facts: [] },
  { id: 'sintra', name: 'Sintra', called: 'Sintra', units: [3], facts: [] },
  { id: 'obidos', name: 'Óbidos', called: 'Óbidos', units: [4], facts: [] },
  { id: 'coimbra', name: 'Coimbra', called: 'Coimbra', units: [5, 6], facts: [] },
  { id: 'aveiro', name: 'Aveiro', called: 'Aveiro', units: [7], facts: [] },
  { id: 'porto', name: 'Porto', called: 'Porto', units: [8, 9, 10, 11], facts: [] },
  { id: 'braga', name: 'Braga', called: 'Braga', units: [12], facts: [] },
  { id: 'douro', name: 'Douro', called: 'the Douro valley', units: [13, 14, 15, 16], facts: [] },
  { id: 'evora', name: 'Évora', called: 'Évora', units: [17, 18, 19, 20], facts: [] },
  { id: 'algarve', name: 'Algarve', called: 'the Algarve', units: [21, 22, 23, 24, 25], facts: [] },
];

export const placeById: Record<PlaceId, Place> = Object.fromEntries(PLACES.map((p) => [p.id, p])) as Record<PlaceId, Place>;

/** The place a unit belongs to. Units past the list stay in the last place. */
export function placeOfUnit(unit: number): Place {
  return PLACES.find((p) => p.units.includes(unit)) ?? PLACES[PLACES.length - 1];
}

/** The units of a place, as course entries. */
export function unitsOfPlace(place: Place): UnitEntry[] {
  return place.units.map((id) => UNITS.find((u) => u.id === id)).filter((u): u is UnitEntry => !!u);
}

/** Where each place sits on the small map of Portugal (viewBox -2 0 122 184). */
export const PLACE_XY: Record<PlaceId, [number, number]> = {
  lisboa: [16, 120],
  sintra: [7, 117],
  obidos: [15, 98],
  coimbra: [40, 70],
  aveiro: [32, 55],
  porto: [34, 37],
  braga: [40, 24],
  douro: [62, 37],
  evora: [57, 125],
  algarve: [48, 175],
};
