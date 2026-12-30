// Compares what the learner said with the target sentence, word by word.
// Pure logic, no React, so it is easy to test.

export type WordCheck = { word: string; heard: boolean; close?: boolean };
export type SayItResult = { words: WordCheck[]; score: number; passed: boolean; heard: string };

/** Lower case, accents and punctuation removed, so "Está" and "esta," match. */
export function normalise(word: string): string {
  return word
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9-]/g, '');
}

/** Numbers the recogniser may write as digits. */
const NUMBERS: Record<string, string> = {
  '0': 'zero', '1': 'um', '2': 'dois', '3': 'tres', '4': 'quatro', '5': 'cinco', '6': 'seis', '7': 'sete', '8': 'oito', '9': 'nove', '10': 'dez',
  '11': 'onze', '12': 'doze', '13': 'treze', '14': 'catorze', '15': 'quinze', '16': 'dezasseis', '17': 'dezassete', '18': 'dezoito', '19': 'dezanove', '20': 'vinte',
};
/** Words that sound the same and that the recogniser swaps freely. */
const SAME: Record<string, string> = { uma: 'um', duas: 'dois', ha: 'a' };

const tokens = (text: string) =>
  text
    // "chamo-me" may come back as "chamo me": keep hyphenated words whole on the target side only.
    .split(/\s+/)
    .map(normalise)
    .filter(Boolean)
    .map((w) => NUMBERS[w] ?? w);

/** How many single-letter edits turn one word into the other (Levenshtein). */
export function editDistance(a: string, b: string): number {
  if (a === b) return 0;
  const prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    let diag = prev[0];
    prev[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const up = prev[j];
      prev[j] = Math.min(prev[j] + 1, prev[j - 1] + 1, diag + (a[i - 1] === b[j - 1] ? 0 : 1));
      diag = up;
    }
  }
  return prev[b.length];
}

/** Exact, or near enough: one letter off in a word of five letters or more counts as heard (close). */
function matches(want: string, said: string): 'exact' | 'close' | null {
  if (want === said || (SAME[want] ?? want) === (SAME[said] ?? said)) return 'exact';
  if (want.length >= 5 && editDistance(want, said) <= 1) return 'close';
  return null;
}

/**
 * Marks each target word as heard if it appears in the transcript, in order.
 * Lenient on purpose: recognition of learners' accents is imperfect,
 * so passing needs 70% of the words, not all of them.
 */
export function checkSaid(target: string, transcript: string, passMark = 0.7): SayItResult {
  // "chamo-me" in the target can be heard as "chamo me" or "chamome": join the transcript's pieces to match.
  const said = tokens(transcript.replace(/-/g, ' '));
  let from = 0;
  const words = target
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => {
      const parts = normalise(word).split('-').filter(Boolean);
      const want = parts.map((p) => NUMBERS[p] ?? p);
      if (!want.length) return { word, heard: true };
      for (let at = from; at < said.length; at++) {
        // A hyphenated word: its parts in a row, or run together.
        const run = said.slice(at, at + want.length);
        const joined = want.join('');
        const allExact = run.length === want.length && want.every((p, k) => matches(p, run[k]) === 'exact');
        const together = matches(joined, said[at]);
        if (allExact) {
          from = at + want.length;
          return { word, heard: true };
        }
        if (together) {
          from = at + 1;
          return together === 'close' ? { word, heard: true, close: true } : { word, heard: true };
        }
        if (want.length > 1) continue;
        const m = matches(want[0], said[at]);
        if (m) {
          from = at + 1;
          return m === 'close' ? { word, heard: true, close: true } : { word, heard: true };
        }
      }
      return { word, heard: false };
    });
  const score = words.length ? words.filter((w) => w.heard).length / words.length : 0;
  return { words, score, passed: score >= passMark, heard: transcript };
}

/** The recogniser offers several guesses: mark against the one closest to what was meant. */
export function bestOf(target: string, transcripts: string[], passMark = 0.7): SayItResult {
  const results = (transcripts.length ? transcripts : ['']).map((t) => checkSaid(target, t, passMark));
  return results.reduce((best, r) => (r.score > best.score ? r : best), results[0]);
}

/** The words to tell the recogniser to expect, so it leans towards them. */
export function expectedWords(target: string): string[] {
  const words = target.split(/\s+/).map((w) => w.replace(/[.,!?;:«»"]/g, '')).filter(Boolean);
  return [...new Set([target.replace(/[.!?]+$/, ''), ...words])];
}
