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
  { id: 'lisboa', name: 'Lisboa', called: 'Lisboa', units: [0, 1, 2], facts: [
      { text: "Lisbon's first trams were pulled by horses, from 1873. Electric ones came in 1901, which is why a tram is **um elétrico**.", source: "https://en.wikipedia.org/wiki/Trams_in_Lisbon" },
      { text: "In Lisbon an espresso is often called **uma bica**. That's where this app gets its name.", source: "https://theportugalnews.com/news/2023-03-24/ordering-coffee-in-portugal/75912" },
    ] },
  { id: 'sintra', name: 'Sintra', called: 'Sintra', units: [3], facts: [
      { text: "In the 19th century Sintra became the first centre of European Romantic architecture. Its hills, palaces and gardens are a UNESCO World Heritage site.", source: "https://whc.unesco.org/en/list/723/" },
      { text: "The Pena Palace sits high on a peak above the town, a work of pure Romanticism.", source: "https://whc.unesco.org/en/list/723/" },
    ] },
  { id: 'obidos', name: 'Óbidos', called: 'Óbidos', units: [4], facts: [
      { text: "In 1282 King Dinis gave the whole walled town of Óbidos to Queen Isabel as a wedding present.", source: "https://turismo.obidos.pt/en/the-town/" },
      { text: "From then until 1834, Óbidos belonged to Portugal's queens.", source: "https://turismo.obidos.pt/en/the-town/" },
    ] },
  { id: 'coimbra', name: 'Coimbra', called: 'Coimbra', units: [5, 6], facts: [
      { text: "Coimbra has Portugal's oldest university, founded in 1290. It settled in Coimbra for good in 1537.", source: "https://www.uc.pt/en/sobrenos/history/13th-to-16th-centuries" },
      { text: "Its students still wear long black capes: the **capa e batina**.", source: "https://www.visitportugal.com/pt-pt/node/139388" },
    ] },
  { id: 'aveiro', name: 'Aveiro', called: 'Aveiro', units: [7], facts: [
      { text: "Aveiro's painted boats, the **moliceiros**, were built to rake up **moliço**, water plants farmers used to feed their fields.", source: "https://passeiodemoliceiro.com/en/barco-moliceiro" },
      { text: "Today the moliceiros mostly carry visitors along the canals.", source: "https://ich.unesco.org/en/RL/moliceiro-boat-naval-carpentry-art-of-the-aveiro-region-02332" },
    ] },
  { id: 'porto', name: 'Porto', called: 'Porto', units: [8, 9, 10, 11], facts: [
      { text: "Portugal is named after Portus Cale, the Roman name for the port where Porto stands, at the mouth of the Douro.", source: "https://en.wikipedia.org/wiki/Portus_Cale" },
      { text: "In Porto an espresso is often called **um cimbalino**, after La Cimbali coffee machines. Ask for **uma bica** and people will still understand you.", source: "https://www.portugalresident.com/a-brief-history-of-coffee/" },
    ] },
  { id: 'braga', name: 'Braga', called: 'Braga', units: [12], facts: [
      { text: "Braga's Bom Jesus funicular opened in 1882, the first in the Iberian Peninsula.", source: "https://bomjesus.pt/bom-jesus/elevator-or-funicular/?lang=en" },
      { text: "It still runs on water: the car at the top fills a tank, and its weight pulls the other car up the hill.", source: "https://www.erih.net/i-want-to-go-there/site/bom-jesus-funicular" },
    ] },
  { id: 'douro', name: 'Douro', called: 'the Douro valley', units: [13, 14, 15, 16], facts: [
      { text: "In 1756 the Douro became the world's first wine region with official borders.", source: "https://en.wikipedia.org/wiki/Douro_DOC" },
      { text: "Its terraced vineyards have been a UNESCO World Heritage site since 2001.", source: "https://whc.unesco.org/en/list/1046/" },
    ] },
  { id: 'evora', name: 'Évora', called: 'Évora', units: [17, 18, 19, 20], facts: [
      { text: "Évora's Roman temple was built in the first century and still stands in the middle of the old town.", source: "https://www.worldhistory.org/article/1497/skulls-temples--churches-a-visit-to-the-walled-cit/" },
      { text: "The walls of its Chapel of Bones are covered with the bones of about 5,000 people.", source: "https://www.bostonglobe.com/lifestyle/travel/2015/08/29/portugal-city-bones/9ybkvEeh5a89ke0X5kEjEM/story.html" },
    ] },
  { id: 'algarve', name: 'Algarve', called: 'the Algarve', units: [21, 22, 23, 24, 25], facts: [
      { text: "Cabo de São Vicente, in the Algarve, is the south-western tip of mainland Europe.", source: "https://en.wikipedia.org/wiki/Cape_St._Vincent" },
      { text: "It was the last piece of home Portuguese sailors saw as they set off into the unknown.", source: "https://www.lonelyplanet.com/points-of-interest/cabo-de-sao-vicente/1374607" },
    ] },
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
