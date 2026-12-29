// The whole course: units in order, every sentence, and lookups. The only import screens use.
import type { Part, Sentence, Stop, Unit, Word } from './types.ts';
import { LEXICON, wordById } from './lexicon.ts';
import { sentences0, unit0 } from './units/unit0.ts';
import { sentences1, unit1 } from './units/unit1.ts';
import { sentences2, unit2 } from './units/unit2.ts';
import { sentences3, unit3 } from './units/unit3.ts';
import { sentences4, unit4 } from './units/unit4.ts';
import { sentences5, unit5 } from './units/unit5.ts';
import { sentences6, unit6 } from './units/unit6.ts';
import { sentences7, unit7 } from './units/unit7.ts';
import { sentences8, unit8 } from './units/unit8.ts';
import { sentences9, unit9 } from './units/unit9.ts';
import { sentences10, unit10 } from './units/unit10.ts';
import { sentences11, unit11 } from './units/unit11.ts';
import { sentences12, unit12 } from './units/unit12.ts';
import { sentencesMoreVerbs, unit13, unit14, unit15, unit16 } from './units/moreVerbs.ts';
import { sentencesMoreWords, unit17, unit18, unit19, unit20, unit21, unit22, unit23, unit24, unit25 } from './units/moreWords.ts';
import { packSentences } from './packs.ts';

/** A unit on the map. Units still being written have no stops yet. */
export type UnitEntry = Unit & { preview: { pt: string; en: string } };

/** Units still being written. */
const planned: Omit<UnitEntry, 'stops' | 'anchor'>[] = [];

export const SENTENCES: Sentence[] = [...sentences0, ...sentences1, ...sentences2, ...sentences3, ...sentences4, ...sentences5, ...sentences6, ...sentences7, ...sentences8, ...sentences9, ...sentences10, ...sentences11, ...sentences12, ...sentencesMoreVerbs, ...sentencesMoreWords, ...packSentences];
export const sentenceById: Record<string, Sentence> = Object.fromEntries(SENTENCES.map((s) => [s.id, s]));

const written: Unit[] = [unit0, unit1, unit2, unit3, unit4, unit5, unit6, unit7, unit8, unit9, unit10, unit11, unit12, unit13, unit14, unit15, unit16, unit17, unit18, unit19, unit20, unit21, unit22, unit23, unit24, unit25];

export const UNITS: UnitEntry[] = [
  ...written.map((u) => {
    const s = sentenceById[u.anchor];
    return { ...u, preview: { pt: s.pt, en: s.en } };
  }),
  ...planned.map((p) => ({ ...p, anchor: '', stops: [] })),
];

export const SECTIONS = ['Foundations', 'Building sentences', 'Moving in time', 'Fluency', 'More verbs', 'More words', 'Sayings'] as const;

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

/** Every word a stop shows: its focus words plus all words in its anchor, swaps, build and example sentences. */
export function shownWords(stop: Stop): string[] {
  const ids = [stop.anchor, ...stop.build, ...stop.swaps, ...(stop.concept?.spot ?? []), ...(stop.lines ?? []).map((l) => l.sentence)];
  return [...new Set([...stop.focus, ...ids.flatMap((id) => sentenceById[id]?.tokens.map((t) => t.w) ?? [])])];
}
