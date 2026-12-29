// Builds a sentence's tokens from its plain text, so later units can be written as
// auto('s13-acordo', 'Acordo às sete.', 'I wake up at seven.').
//
// Each word is looked up among every form the lexicon knows: dictionary forms, feminines and plurals,
// articles, and every conjugated verb form. A word that could be two things (a = "the" or "to")
// takes the first match unless `hints` says otherwise: { a: 'a-prep' }. A word the lexicon doesn't
// know throws, so a test catches it before it reaches the app.
import type { Sentence, Token } from './types.ts';
import { LEXICON, wordById } from './lexicon.ts';
import { PERSONS, TENSES, VERB_IDS, conjugate, englishFor, type Tense } from './verbs.ts';

type Hit = { w: string; gloss: string; verb?: { tense: Tense; person: number } };

let index: Map<string, Hit[]> | null = null;

function add(map: Map<string, Hit[]>, form: string, hit: Hit) {
  const k = form.toLowerCase();
  const list = map.get(k) ?? [];
  if (!list.some((h) => h.w === hit.w)) list.push(hit);
  map.set(k, list);
}

const firstMeaning = (en: string) => en.split(/[,;(]/)[0].trim();

function build(): Map<string, Hit[]> {
  const map = new Map<string, Hit[]>();
  // Plain words first, so "como" (how) wins over comer's "como" unless a hint says otherwise.
  // Articles first: a plain "a" is "the" far more often than "to".
  for (const [f, g] of [['a', 'the'], ['os', 'the'], ['as', 'the']] as const) add(map, f, { w: 'o', gloss: g });
  for (const [f, g] of [['uma', 'a'], ['uns', 'some'], ['umas', 'some']] as const) add(map, f, { w: 'um', gloss: g });
  const meaning = (w: (typeof LEXICON)[number]) => (w.en.startsWith('(') ? w.pt : firstMeaning(w.en));
  // Dictionary forms before anything else, so "ela" is the word ela, not the feminine of ele.
  for (const w of LEXICON) if (w.part !== 'verb') add(map, w.pt, { w: w.id, gloss: meaning(w) });
  for (const w of LEXICON) {
    if (w.part === 'verb') continue;
    const g = meaning(w);
    if (w.feminine) add(map, w.feminine, { w: w.id, gloss: g });
    if (w.plural) add(map, w.plural, { w: w.id, gloss: g });
    if (w.part === 'noun' || w.part === 'adjective') {
      add(map, `${w.pt}s`, { w: w.id, gloss: g });
      if (w.feminine) add(map, `${w.feminine}s`, { w: w.id, gloss: g });
    }
  }
  // Every verb form.
  for (const id of VERB_IDS) {
    const v = conjugate(id);
    add(map, v.infinitive.replace(/-se$/, ''), { w: id, gloss: `to ${firstMeaning(wordById[id].en).replace(/^to /, '')}` });
    for (const t of TENSES) {
      if (t.id === 'goingTo') continue;
      v.forms[t.id].forEach((f, p) => {
        if (f && !f.text.includes('-')) add(map, f.text, { w: id, gloss: englishFor(id, t.id, p), verb: { tense: t.id, person: p } });
      });
    }
  }
  return map;
}

const PRONOUN_WORDS = new Set(['eu', 'tu', 'ele', 'ela', 'nos', 'eles', 'elas', 'voce']);
const stripWho = (gloss: string) => gloss.replace(/^(I|you|he \/ she|we|they|it) /, '');

/** The sentence, with tokens found from its text. `hints` picks the word for an ambiguous form. */
export function auto(id: string, pt: string, en: string, hints: Record<string, string> = {}, extra: Partial<Sentence> = {}): Sentence {
  if (!index) index = build();
  const tokens: Token[] = [];
  const words = pt.replace(/[.,!?;:«»"]/g, ' ').split(/\s+/).filter(Boolean);
  const seen: Record<string, number> = {};
  for (const raw of words) {
    const parts = raw.split('-');
    parts.forEach((part, n) => {
      const key = part.toLowerCase();
      seen[key] = (seen[key] ?? 0) + 1;
      // A hint can name one occurrence: { 'a@2': 'o' } is the second "a".
      // A hint is a word id, optionally with the gloss to show: 'ficar:is'.
      const [hinted, glossHint] = (hints[`${key}@${seen[key]}`] ?? hints[key] ?? hints[part] ?? '').split(':');
      const hits = index!.get(key) ?? [];
      const found = hinted ? (hits.find((h) => h.w === hinted) ?? { w: hinted, gloss: firstMeaning(wordById[hinted]?.en ?? key) }) : hits[0];
      const hit = found && glossHint ? { ...found, gloss: glossHint, verb: undefined } : found;
      if (!hit || !wordById[hit.w]) throw new Error(`${id}: no word for "${part}" in "${pt}"`);
      const w = wordById[hit.w];
      // With a subject already said (ela, o café…), the verb's gloss drops its own "he / she".
      const hasSubject = tokens.some((t) => PRONOUN_WORDS.has(t.w) || wordById[t.w]?.part === 'noun');
      let gloss = hit.verb && hasSubject && !glossHint ? stripWho(hit.gloss) : hit.gloss;
      // A noun in the plural gets a plural gloss: olhos → eyes.
      if (!glossHint && w.part === 'noun' && key !== w.pt.toLowerCase() && key.endsWith('s') && !gloss.endsWith('s')) {
        gloss = /(sh|ch|x)$/.test(gloss) ? `${gloss}es` : `${gloss}s`;
      }
      const t: Token = { w: hit.w, gloss };
      if (key !== w.pt.toLowerCase()) t.t = key;
      if (n > 0) t.hyphen = true;
      tokens.push(t);
    });
  }
  return { id, pt, en, tokens, ...extra };
}

/** For tests: who a verb form is (eu, tu…), if the token is a verb form. */
export const personOf = (form: string) => {
  if (!index) index = build();
  const v = index.get(form.toLowerCase())?.find((h) => h.verb)?.verb;
  return v ? PERSONS[v.person] : null;
};
