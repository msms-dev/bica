// Bica's content model. Pure data types, no React.
//
// Words live once in the lexicon. Sentences are lists of tokens that point at words,
// so every word on screen knows its colour (part of speech), its role and its place.

/** The five kinds of word, each with its own colour in the app. */
export type Part = 'pronoun' | 'verb' | 'noun' | 'adjective' | 'little';

export type Gender = 'm' | 'f';

export type PackId = 'food' | 'travel' | 'work' | 'family';

export type Word = {
  id: string;
  /** Dictionary form: the infinitive for verbs, masculine singular for adjectives. */
  pt: string;
  en: string;
  part: Part;
  /** Nouns only. */
  gender?: Gender;
  /** Nouns and adjectives, when not just + s. */
  plural?: string;
  /** Feminine form of an adjective or of a word like obrigado. */
  feminine?: string;
  note?: string;
  packs?: PackId[];
};

export type Token = {
  /** Lexicon id. */
  w: string;
  /** The form used in this sentence, when it differs from the dictionary form (está, boa, chamo). */
  t?: string;
  /** Short English under the word in this sentence. */
  gloss: string;
  /** Joins to the previous token with a hyphen, as in chamo-me. */
  hyphen?: boolean;
};

export type Sentence = {
  id: string;
  pt: string;
  en: string;
  tokens: Token[];
  /** Formal register (o senhor / a senhora). */
  formal?: boolean;
};

/** One stop on a unit's tram line. */
export type Stop = {
  id: string;
  title: string;
  /** The part of the sentence this stop teaches. */
  adds: Part | 'sentence' | 'sounds';
  /** The sentence the lesson opens with. */
  anchor: string;
  /** Word ids to zoom into, in order. */
  focus: string[];
  /** Sentences that swap one word, to hear the change. */
  swaps: string[];
  /** Sentences to build from tiles. */
  build: string[];
  /** Short teaching points shown during the lesson. */
  points: string[];
  /** A conversation or short text, line by line, shown instead of a single sentence. */
  lines?: { speaker: string; sentence: string }[];
};

export type Unit = {
  id: number;
  section: 'Foundations' | 'Building sentences' | 'Moving in time' | 'Fluency';
  title: string;
  /** The unit's anchor sentence id. */
  anchor: string;
  stops: Stop[];
};
