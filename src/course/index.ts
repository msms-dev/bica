// The whole course: units in order, every sentence, and lookups. The only import screens use.
import type { Part, Sentence, Stop, Unit, Word } from './types.ts';
import { LEXICON, wordById } from './lexicon.ts';
import { sentences0, unit0 } from './units/unit0.ts';
import { sentences1, unit1 } from './units/unit1.ts';
import { sentences2, unit2 } from './units/unit2.ts';
import { sentences3, unit3 } from './units/unit3.ts';
import { sentences4, unit4 } from './units/unit4.ts';

/** A unit on the map. Units still being written have no stops yet. */
export type UnitEntry = Unit & { preview: { pt: string; en: string } };

/** Units 5–12 as planned in the syllabus doc, until their content is written. */
const planned: Omit<UnitEntry, 'stops' | 'anchor'>[] = [
  { id: 5, section: 'Building sentences', title: 'Describing words agree', preview: { pt: 'As maçãs vermelhas são muito boas.', en: 'The red apples are very good.' } },
  { id: 6, section: 'Building sentences', title: 'Little words: no, na, do, da', preview: { pt: 'O pão está na mesa da cozinha.', en: 'The bread is on the kitchen table.' } },
  { id: 7, section: 'Building sentences', title: 'Questions and não', preview: { pt: 'Onde é que compras o peixe?', en: 'Where do you buy the fish?' } },
  { id: 8, section: 'Moving in time', title: 'Future and now', preview: { pt: 'Amanhã vou cozinhar bacalhau.', en: "Tomorrow I'm going to cook salt cod." } },
  { id: 9, section: 'Moving in time', title: 'The past', preview: { pt: 'Ontem comi peixe grelhado no restaurante.', en: 'Yesterday I had grilled fish at the restaurant.' } },
  { id: 10, section: 'Fluency', title: 'Habits and pronouns', preview: { pt: 'Quando era pequeno, comia sopa todos os dias.', en: 'When I was little, I ate soup every day.' } },
  { id: 11, section: 'Fluency', title: 'Would, could, if', preview: { pt: 'Se tiver tempo, gostava de aprender a fazer pastéis de nata.', en: "If I have time, I'd like to learn to make custard tarts." } },
  { id: 12, section: 'Fluency', title: 'Keep going', preview: { pt: 'Vamos ao mercado para comprarmos fruta.', en: "Let's go to the market to buy fruit." } },
];

export const SENTENCES: Sentence[] = [...sentences0, ...sentences1, ...sentences2, ...sentences3, ...sentences4];
export const sentenceById: Record<string, Sentence> = Object.fromEntries(SENTENCES.map((s) => [s.id, s]));

const written: Unit[] = [unit0, unit1, unit2, unit3, unit4];

export const UNITS: UnitEntry[] = [
  ...written.map((u) => {
    const s = sentenceById[u.anchor];
    return { ...u, preview: { pt: s.pt, en: s.en } };
  }),
  ...planned.map((p) => ({ ...p, anchor: '', stops: [] })),
];

export const SECTIONS = ['Foundations', 'Building sentences', 'Moving in time', 'Fluency'] as const;

export const ALL_STOPS: (Stop & { unit: number })[] = UNITS.flatMap((u) => u.stops.map((s) => ({ ...s, unit: u.id })));
export const stopById: Record<string, Stop & { unit: number }> = Object.fromEntries(ALL_STOPS.map((s) => [s.id, s]));
export const unitById: Record<number, UnitEntry> = Object.fromEntries(UNITS.map((u) => [u.id, u]));

export { LEXICON, wordById };
export type { Part, Sentence, Stop, Unit, Word };

/** The form of a token as it appears in the sentence. */
export const tokenText = (t: { w: string; t?: string }) => t.t ?? wordById[t.w]?.pt ?? t.w;

/** The words a stop teaches: its focus words, or every word in its anchor sentence if it has none. */
export function wordsOfStop(stop: Stop): string[] {
  if (stop.focus.length) return stop.focus;
  return [...new Set(sentenceById[stop.anchor].tokens.map((t) => t.w))];
}
