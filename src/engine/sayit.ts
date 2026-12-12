// Compares what the learner said with the target sentence, word by word.
// Pure logic, no React, so it is easy to test.

export type WordCheck = { word: string; heard: boolean };
export type SayItResult = { words: WordCheck[]; score: number; passed: boolean };

/** Lower case, accents and punctuation removed, so "Está" and "esta," match. */
export function normalise(word: string): string {
  return word
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9-]/g, '');
}

const tokens = (text: string) => text.split(/\s+/).map(normalise).filter(Boolean);

/**
 * Marks each target word as heard if it appears in the transcript, in order.
 * Lenient on purpose: recognition of learners' accents is imperfect,
 * so passing needs 70% of the words, not all of them.
 */
export function checkSaid(target: string, transcript: string, passMark = 0.7): SayItResult {
  const said = tokens(transcript);
  let from = 0;
  const words = target
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => {
      const want = normalise(word);
      const at = said.indexOf(want, from);
      if (want && at >= 0) {
        from = at + 1;
        return { word, heard: true };
      }
      return { word, heard: false };
    });
  const score = words.length ? words.filter((w) => w.heard).length / words.length : 0;
  return { words, score, passed: score >= passMark };
}
