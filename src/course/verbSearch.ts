// Searching the verb cheat sheet: by English ("eat", "be"), by the verb itself ("comer", "com"),
// or by any form you've seen ("fui", "tenho", "vou comer"), which also says who and which tense.
import { conjugate, englishFor, TENSES, VERB_IDS, type Tense, type VerbSheet } from './verbs.ts';

/** Lower case, no accents, single spaces: "Comêmos" and "comemos" match. */
export const fold = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

export type FormHit = { verb: VerbSheet; tense: Tense; person: number; text: string; en: string };
export type VerbSearch = { verbs: VerbSheet[]; forms: FormHit[]; note?: string };

const SHEETS = () => VERB_IDS.map(conjugate);

export function searchVerbs(query: string): VerbSearch {
  const q = fold(query);
  if (!q) return { verbs: [], forms: [] };
  const sheets = SHEETS();

  // Forms you've seen: an exact match on any form, in any tense.
  const forms: FormHit[] = [];
  for (const v of sheets) {
    for (const t of TENSES) {
      v.forms[t.id].forEach((f, p) => {
        if (f && fold(f.text) === q && !forms.some((h) => h.verb.id === v.id && h.tense === t.id && h.person === p)) {
          forms.push({ verb: v, tense: t.id, person: p, text: f.text, en: englishFor(v.id, t.id, p) });
        }
      });
    }
  }
  // Going to repeats "now" for ir (vou, vais...): keep one hit per verb and person for the same text.
  const seen = new Set<string>();
  const uniqueForms = forms.filter((h) => {
    const key = `${h.verb.id}:${h.person}:${fold(h.text)}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  // Verbs, best first: the verb itself, a whole English word ("be"), the start of the verb ("com"),
  // then the start of an English word ("drin").
  const words = (en: string) => fold(en).split(/[^a-z]+/).filter(Boolean);
  const inf = (v: VerbSheet) => fold(v.infinitive);
  const tiers = [
    (v: VerbSheet) => inf(v) === q,
    (v: VerbSheet) => words(v.en).includes(q),
    (v: VerbSheet) => inf(v).startsWith(q),
    (v: VerbSheet) => q.length >= 3 && words(v.en).some((w) => w.startsWith(q)),
  ];
  const verbs: VerbSheet[] = [];
  for (const tier of tiers) for (const v of sheets) if (!verbs.includes(v) && tier(v)) verbs.push(v);

  let note: string | undefined;
  const ids = new Set([...verbs.map((v) => v.id), ...uniqueForms.map((h) => h.verb.id)]);
  const pastShared = uniqueForms.some((h) => h.tense === 'past' && h.verb.id === 'ir') && uniqueForms.some((h) => h.tense === 'past' && h.verb.id === 'ser');
  if (pastShared) {
    note = 'In the past (Did), ir and ser share all five forms. The sentence tells you which one: **Fui a Lisboa** is "I went to Lisbon", **Fui feliz** is "I was happy".';
  } else if (ids.has('ser') && ids.has('estar')) {
    note = '**Sou inglês**: who I am. **Estou cansado**: how I am right now.';
  }
  return { verbs, forms: uniqueForms, note };
}
