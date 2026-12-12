// Where each word of a sentence sits in its text, so audio can light words up as they're spoken.
import type { Sentence } from './types.ts';
import { wordById } from './lexicon.ts';

export type Span = { start: number; end: number };

const formOf = (t: { w: string; t?: string }) => (t.t ?? wordById[t.w]?.pt ?? t.w).toLowerCase();

/** Character span of each token in `sentence.pt`, in order. */
export function tokenOffsets(sentence: Sentence): Span[] {
  const text = sentence.pt.toLowerCase();
  let from = 0;
  return sentence.tokens.map((t) => {
    const form = formOf(t);
    let at = text.indexOf(form, from);
    if (at < 0) at = from;
    from = at + form.length;
    return { start: at, end: at + form.length };
  });
}

/** The token being spoken at character `charIndex` (the last one that has started). */
export function tokenAtChar(spans: Span[], charIndex: number): number {
  let idx = 0;
  for (let i = 0; i < spans.length; i++) if (spans[i].start <= charIndex) idx = i;
  return idx;
}

/** The token being spoken at `ms` into the clip, given each token's start time. */
export function tokenAtTime(starts: number[], ms: number): number {
  let idx = 0;
  for (let i = 0; i < starts.length; i++) if (starts[i] <= ms) idx = i;
  return idx;
}
