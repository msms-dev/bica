// Every form of every verb in the course, for the verb cheat sheets and the Gym's conjugation drill.
// European Portuguese: five persons (eu, tu, ele/ela/você, nós, eles/elas/vocês), no vós.
//
// Regular verbs are built from their endings. Irregular forms are written out by hand below.
// Each form knows its stem and ending, so the cheat sheet can colour the ending.
import { LEXICON, wordById } from './lexicon.ts';

export type Tense = 'present' | 'past' | 'usedTo' | 'goingTo' | 'would';

export const TENSES: { id: Tense; name: string; pt: string; note: string; unit: number; unlock: string }[] = [
  { id: 'present', name: 'Now', pt: 'presente', note: 'What happens now or usually: I eat, I am eating.', unit: 4, unlock: '4.1' },
  { id: 'goingTo', name: 'Going to', pt: 'ir + verbo', note: 'The everyday future: the present of ir, then the verb as it is.', unit: 8, unlock: '8.1' },
  { id: 'past', name: 'Did', pt: 'pretérito perfeito', note: 'One finished action: I ate, I went.', unit: 9, unlock: '9.1' },
  { id: 'usedTo', name: 'Used to', pt: 'imperfeito', note: 'Habits and scenes in the past: I used to eat, I was eating.', unit: 10, unlock: '10.1' },
  { id: 'would', name: 'Would', pt: 'condicional', note: 'Would, and polite requests: I would eat.', unit: 11, unlock: '11.1' },
];

export const PERSONS = ['eu', 'tu', 'ele / ela / você', 'nós', 'eles / elas / vocês'] as const;
const PRONOUN_SE = ['me', 'te', 'se', 'nos', 'se'];

/** One form. `stem` + `ending` + `tail` spell it; `irregular` marks a form that breaks the pattern. */
export type Form = { text: string; stem: string; ending: string; tail: string; irregular: boolean };

export type VerbSheet = {
  id: string;
  infinitive: string;
  en: string;
  group: 'ar' | 'er' | 'ir';
  reflexive: boolean;
  irregular: boolean;
  /** Only "it" forms make sense (chover). */
  impersonal: boolean;
  note?: string;
  forms: Record<Tense, (Form | null)[]>;
};

const ENDINGS: Record<'ar' | 'er' | 'ir', Record<Exclude<Tense, 'goingTo'>, string[]>> = {
  ar: {
    present: ['o', 'as', 'a', 'amos', 'am'],
    past: ['ei', 'aste', 'ou', 'ámos', 'aram'],
    usedTo: ['ava', 'avas', 'ava', 'ávamos', 'avam'],
    would: ['aria', 'arias', 'aria', 'aríamos', 'ariam'],
  },
  er: {
    present: ['o', 'es', 'e', 'emos', 'em'],
    past: ['i', 'este', 'eu', 'emos', 'eram'],
    usedTo: ['ia', 'ias', 'ia', 'íamos', 'iam'],
    would: ['eria', 'erias', 'eria', 'eríamos', 'eriam'],
  },
  ir: {
    present: ['o', 'es', 'e', 'imos', 'em'],
    past: ['i', 'iste', 'iu', 'imos', 'iram'],
    usedTo: ['ia', 'ias', 'ia', 'íamos', 'iam'],
    would: ['iria', 'irias', 'iria', 'iríamos', 'iriam'],
  },
};

/** Hand-written forms. A string replaces the regular form for that person; undefined keeps it. */
type Override = Partial<Record<Exclude<Tense, 'goingTo'>, (string | undefined)[]>>;
const IRREGULAR: Record<string, Override> = {
  ser: {
    present: ['sou', 'és', 'é', 'somos', 'são'],
    past: ['fui', 'foste', 'foi', 'fomos', 'foram'],
    usedTo: ['era', 'eras', 'era', 'éramos', 'eram'],
  },
  estar: {
    present: ['estou', 'estás', 'está', 'estamos', 'estão'],
    past: ['estive', 'estiveste', 'esteve', 'estivemos', 'estiveram'],
  },
  ter: {
    present: ['tenho', 'tens', 'tem', 'temos', 'têm'],
    past: ['tive', 'tiveste', 'teve', 'tivemos', 'tiveram'],
    usedTo: ['tinha', 'tinhas', 'tinha', 'tínhamos', 'tinham'],
  },
  ir: {
    present: ['vou', 'vais', 'vai', 'vamos', 'vão'],
    past: ['fui', 'foste', 'foi', 'fomos', 'foram'],
  },
  fazer: {
    present: ['faço', 'fazes', 'faz', 'fazemos', 'fazem'],
    past: ['fiz', 'fizeste', 'fez', 'fizemos', 'fizeram'],
    would: ['faria', 'farias', 'faria', 'faríamos', 'fariam'],
  },
  querer: {
    present: [undefined, undefined, 'quer', undefined, undefined],
    past: ['quis', 'quiseste', 'quis', 'quisemos', 'quiseram'],
  },
  poder: {
    present: ['posso', undefined, undefined, undefined, undefined],
    past: ['pude', 'pudeste', 'pôde', 'pudemos', 'puderam'],
  },
  dar: {
    present: ['dou', 'dás', 'dá', 'damos', 'dão'],
    past: ['dei', 'deste', 'deu', 'demos', 'deram'],
  },
  vir: {
    present: ['venho', 'vens', 'vem', 'vimos', 'vêm'],
    past: ['vim', 'vieste', 'veio', 'viemos', 'vieram'],
    usedTo: ['vinha', 'vinhas', 'vinha', 'vínhamos', 'vinham'],
  },
  ver: {
    present: ['vejo', 'vês', 'vê', 'vemos', 'veem'],
    past: ['vi', 'viste', 'viu', 'vimos', 'viram'],
  },
  saber: {
    present: ['sei', undefined, undefined, undefined, undefined],
    past: ['soube', 'soubeste', 'soube', 'soubemos', 'souberam'],
  },
  dizer: {
    present: ['digo', undefined, 'diz', undefined, undefined],
    past: ['disse', 'disseste', 'disse', 'dissemos', 'disseram'],
    would: ['diria', 'dirias', 'diria', 'diríamos', 'diriam'],
  },
  ler: { present: ['leio', 'lês', 'lê', 'lemos', 'leem'] },
  ouvir: { present: ['ouço', undefined, undefined, undefined, undefined] },
  dormir: { present: ['durmo', undefined, undefined, undefined, undefined] },
  pedir: { present: ['peço', undefined, undefined, undefined, undefined] },
  preferir: { present: ['prefiro', undefined, undefined, undefined, undefined] },
  sentir: { present: ['sinto', undefined, undefined, undefined, undefined] },
  perder: { present: ['perco', undefined, undefined, undefined, undefined] },
  seguir: { present: ['sigo', undefined, undefined, undefined, undefined] },
  vestir: { present: ['visto', undefined, undefined, undefined, undefined] },
  subir: { present: [undefined, 'sobes', 'sobe', undefined, 'sobem'] },
  trazer: {
    present: ['trago', undefined, 'traz', undefined, undefined],
    past: ['trouxe', 'trouxeste', 'trouxe', 'trouxemos', 'trouxeram'],
    would: ['traria', 'trarias', 'traria', 'traríamos', 'trariam'],
  },
  haver: {
    present: ['hei', 'hás', 'há', 'havemos', 'hão'],
    past: ['houve', 'houveste', 'houve', 'houvemos', 'houveram'],
  },
  sair: {
    present: ['saio', 'sais', 'sai', 'saímos', 'saem'],
    past: ['saí', 'saíste', 'saiu', 'saímos', 'saíram'],
    usedTo: ['saía', 'saías', 'saía', 'saíamos', 'saíam'],
  },
};

/** Spelling changes that keep the sound: chegar → cheguei, conhecer → conheço. Not irregular. */
const SPELLING: Record<string, Override> = {
  chegar: { past: ['cheguei'] },
  'começar': { past: ['comecei'] },
  'almoçar': { past: ['almocei'] },
  ficar: { past: ['fiquei'] },
  pagar: { past: ['paguei'] },
  explicar: { past: ['expliquei'] },
  arriscar: { past: ['arrisquei'] },
  petiscar: { past: ['petisquei'] },
  ligar: { past: ['liguei'] },
  conhecer: { present: ['conheço'] },
};

const NOTES: Record<string, string> = {
  ser: 'What something is: who you are, where you are from, what something is like for good.',
  estar: 'How or where something is right now. Estou cansado: I am tired (today).',
  ir: 'Ir is also how you say "going to": vou comer, I am going to eat. For ir itself, just use vou: vou a Lisboa amanhã.',
  ter: 'Also "to have to": tenho de ir, I have to go.',
  querer: 'To order politely, use the "used to" form: queria um café, I would like a coffee.',
  poder: 'Followed by the verb as it is: posso ajudar? Can I help?',
  gostar: 'Always followed by de: gosto de café.',
  chover: 'Only used for "it": chove, it rains.',
  'chamar-se': 'The little word se moves round the verb: chamo-me, chamas-te, chama-se.',
};

const GROUP = (inf: string) => inf.slice(-2) as 'ar' | 'er' | 'ir';

function attach(form: string, person: number): string {
  // nós drops its final s before -nos: chamamos + nos → chamamo-nos.
  const base = person === 3 && form.endsWith('s') ? form.slice(0, -1) : form;
  return `${base}-${PRONOUN_SE[person]}`;
}

function regularForm(root: string, ending: string): Form {
  return { text: root + ending, stem: root, ending, tail: '', irregular: false };
}

/** The forms of one verb, by lexicon id. */
export function conjugate(id: string): VerbSheet {
  const w = wordById[id];
  if (!w || w.part !== 'verb') throw new Error(`not a verb: ${id}`);
  const reflexive = w.pt.endsWith('-se');
  const inf = reflexive ? w.pt.slice(0, -3) : w.pt;
  const group = GROUP(inf);
  const root = inf.slice(0, -2);
  const over = IRREGULAR[inf] ?? {};
  const spell = SPELLING[inf] ?? {};
  const impersonal = inf === 'chover';
  const forms = {} as Record<Tense, (Form | null)[]>;

  for (const tense of ['present', 'past', 'usedTo', 'would'] as const) {
    forms[tense] = ENDINGS[group][tense].map((ending, p) => {
      if (impersonal && p !== 2) return null;
      const hand = over[tense]?.[p];
      const spelled = spell[tense]?.[p];
      let f: Form;
      if (hand) f = { text: hand, stem: hand, ending: '', tail: '', irregular: true };
      else if (spelled) f = { text: spelled, stem: spelled.slice(0, spelled.length - ending.length), ending, tail: '', irregular: false };
      else if (tense === 'would') f = { text: inf + ending.slice(2), stem: inf, ending: ending.slice(2), tail: '', irregular: false };
      else f = regularForm(root, ending);
      if (!reflexive) return f;
      if (tense === 'would') {
        // The pronoun sits in the middle (mesóclise): chamar-me-ia.
        return { text: `${inf}-${PRONOUN_SE[p]}-${f.ending}`, stem: `${inf}-${PRONOUN_SE[p]}-`, ending: f.ending, tail: '', irregular: false };
      }
      const text = attach(f.text, p);
      const body = text.slice(0, text.indexOf('-'));
      return f.irregular
        ? { text, stem: body, ending: '', tail: text.slice(body.length), irregular: true }
        : { text, stem: f.stem, ending: body.slice(f.stem.length), tail: text.slice(body.length), irregular: false };
    });
  }

  // Going to: the present of ir, then the infinitive. For ir itself, the present does the job.
  const vou = ['vou', 'vais', 'vai', 'vamos', 'vão'];
  forms.goingTo = vou.map((v, p) => {
    if (impersonal && p !== 2) return null;
    if (inf === 'ir') return { text: v, stem: v, ending: '', tail: '', irregular: true };
    const verb = reflexive ? `${inf}-${PRONOUN_SE[p]}` : inf;
    // The part that changes is ir (vou, vais...); the verb after it stays as it is.
    return { text: `${v} ${verb}`, stem: '', ending: v, tail: ` ${verb}`, irregular: false };
  });

  return {
    id,
    infinitive: w.pt,
    en: w.en,
    group,
    reflexive,
    irregular: inf in IRREGULAR,
    impersonal,
    note: NOTES[inf] ?? NOTES[w.pt],
    forms,
  };
}

/** All the course's verbs, most useful first: the irregulars, then regulars by group. */
export const VERB_IDS: string[] = (() => {
  const ids = LEXICON.filter((w) => w.part === 'verb').map((w) => w.id);
  const inf = (id: string) => wordById[id].pt.replace(/-se$/, '');
  const order = ['ser', 'estar', 'ter', 'ir', 'fazer', 'querer', 'poder', 'vir', 'ver', 'dar', 'sair'];
  const irr = order.filter((v) => ids.some((id) => inf(id) === v)).map((v) => ids.find((id) => inf(id) === v)!);
  const rest = ids.filter((id) => !irr.includes(id)).sort((a, b) => inf(a).localeCompare(inf(b), 'pt'));
  return [...irr, ...rest];
})();

/** The model regular verbs shown on the patterns card. */
export const MODELS: Record<'ar' | 'er' | 'ir', string> = { ar: 'falar', er: 'comer', ir: 'abrir' };

/** Regular endings for the patterns card. */
export function endings(group: 'ar' | 'er' | 'ir', tense: Tense): string[] {
  if (tense === 'goingTo') return ['vou', 'vais', 'vai', 'vamos', 'vão'].map((v) => `${v} + -${group}`);
  return ENDINGS[group][tense].map((e) => (tense === 'would' ? `-${group}${e.slice(2)}` : `-${e}`));
}

/** Tenses the learner has reached: "now" from the start, the rest once their unit's first stop is done. */
export function reachedTenses(stopsDone: Record<string, unknown>): Tense[] {
  return TENSES.filter((t) => t.id === 'present' || !!stopsDone[t.unlock]).map((t) => t.id);
}

export type ConjQuestion = { verbId: string; tense: Tense; person: number; answer: string; options: string[] };

/** A "who + verb = ?" question: four different forms to choose from, one right. `seed` varies it. */
export function conjQuestion(verbId: string, tenses: Tense[], seed: number): ConjQuestion | null {
  const v = conjugate(verbId);
  const pool = tenses.length ? tenses : (['present'] as Tense[]);
  const tense = pool[seed % pool.length];
  const people = v.forms[tense].map((f, p) => (f ? p : -1)).filter((p) => p >= 0);
  if (!people.length) return null;
  const person = people[Math.floor(seed / pool.length) % people.length];
  const answer = v.forms[tense][person]!.text;
  const others = new Set<string>();
  for (const f of v.forms[tense]) if (f && f.text !== answer) others.add(f.text);
  for (const t of TENSES) {
    const f = v.forms[t.id][person];
    if (f && f.text !== answer) others.add(f.text);
  }
  const wrong = [...others].slice(0, 3);
  if (wrong.length < 1) return null;
  const all = [answer, ...wrong];
  const shift = seed % all.length;
  return { verbId, tense, person, answer, options: all.map((_, i) => all[(i + shift) % all.length]) };
}

const MARKS: Record<string, string> = { '\u0301': '1', '\u0300': '2', '\u0302': '3', '\u0303': '4', '\u0327': '5' };

/**
 * The audio clip id for a verb form, from its spelling, so a form shared by two tenses
 * (comemos) is recorded once. Accents become digits so falamos and falámos stay apart:
 * "falámos" → "v-fala1mos", "vou comer" → "v-vou_comer".
 */
export function formClipId(text: string): string {
  const out = [...text.toLowerCase().normalize('NFD')]
    .map((ch) => (/[a-z0-9-]/.test(ch) ? ch : ch === ' ' ? '_' : (MARKS[ch] ?? '')))
    .join('');
  return `v-${out}`;
}

/** Every distinct verb form in the course, for recording. */
export function allForms(): { id: string; text: string }[] {
  const seen = new Map<string, string>();
  for (const id of VERB_IDS) {
    const v = conjugate(id);
    for (const t of TENSES) for (const f of v.forms[t.id]) if (f) seen.set(formClipId(f.text), f.text);
  }
  return [...seen].map(([id, text]) => ({ id, text }));
}

// ---- English for each form --------------------------------------------------------------------
// [base, he/she form, past, -ing]. English is irregular too, so these are written by hand.
const EN: Record<string, [string, string, string, string]> = {
  gostar: ['like', 'likes', 'liked', 'liking'],
  comer: ['eat', 'eats', 'ate', 'eating'],
  'chamar-se': ['am called', 'is called', 'was called', 'being called'],
  querer: ['want', 'wants', 'wanted', 'wanting'],
  fazer: ['do', 'does', 'did', 'doing'],
  desculpar: ['excuse', 'excuses', 'excused', 'excusing'],
  ser: ['am', 'is', 'was', 'being'],
  estar: ['am', 'is', 'was', 'being'],
  morar: ['live', 'lives', 'lived', 'living'],
  trabalhar: ['work', 'works', 'worked', 'working'],
  cozinhar: ['cook', 'cooks', 'cooked', 'cooking'],
  beber: ['drink', 'drinks', 'drank', 'drinking'],
  ter: ['have', 'has', 'had', 'having'],
  dar: ['give', 'gives', 'gave', 'giving'],
  ir: ['go', 'goes', 'went', 'going'],
  comprar: ['buy', 'buys', 'bought', 'buying'],
  custar: ['cost', 'costs', 'cost', 'costing'],
  vir: ['come', 'comes', 'came', 'coming'],
  conhecer: ['know', 'knows', 'knew', 'knowing'],
  'lembrar-se': ['remember', 'remembers', 'remembered', 'remembering'],
  'jantar-v': ['have dinner', 'has dinner', 'had dinner', 'having dinner'],
  falar: ['speak', 'speaks', 'spoke', 'speaking'],
  'levantar-se': ['get up', 'gets up', 'got up', 'getting up'],
  ver: ['see', 'sees', 'saw', 'seeing'],
  chover: ['rain', 'rains', 'rained', 'raining'],
  poder: ['can', 'can', 'could', 'being able to'],
  esperar: ['hope', 'hopes', 'hoped', 'hoping'],
  chegar: ['arrive', 'arrives', 'arrived', 'arriving'],
  ligar: ['call', 'calls', 'called', 'calling'],
  aprender: ['learn', 'learns', 'learned', 'learning'],
  ajudar: ['help', 'helps', 'helped', 'helping'],
  desejar: ['wish', 'wishes', 'wished', 'wishing'],
  sair: ['leave', 'leaves', 'left', 'leaving'],
  viajar: ['travel', 'travels', 'travelled', 'travelling'],
  abrir: ['open', 'opens', 'opened', 'opening'],
  partir: ['leave', 'leaves', 'left', 'leaving'],
  decidir: ['decide', 'decides', 'decided', 'deciding'],
  acordar: ['wake up', 'wakes up', 'woke up', 'waking up'],
  tomar: ['have', 'has', 'had', 'having'],
  comecar: ['start', 'starts', 'started', 'starting'],
  almocar: ['have lunch', 'has lunch', 'had lunch', 'having lunch'],
  acabar: ['finish', 'finishes', 'finished', 'finishing'],
  voltar: ['come back', 'comes back', 'came back', 'coming back'],
  lavar: ['wash', 'washes', 'washed', 'washing'],
  limpar: ['clean', 'cleans', 'cleaned', 'cleaning'],
  arrumar: ['tidy', 'tidies', 'tidied', 'tidying'],
  ficar: ['stay', 'stays', 'stayed', 'staying'],
  andar: ['walk', 'walks', 'walked', 'walking'],
  apanhar: ['catch', 'catches', 'caught', 'catching'],
  correr: ['run', 'runs', 'ran', 'running'],
  pagar: ['pay', 'pays', 'paid', 'paying'],
  procurar: ['look for', 'looks for', 'looked for', 'looking for'],
  encontrar: ['find', 'finds', 'found', 'finding'],
  perguntar: ['ask', 'asks', 'asked', 'asking'],
  responder: ['answer', 'answers', 'answered', 'answering'],
  mudar: ['change', 'changes', 'changed', 'changing'],
  visitar: ['visit', 'visits', 'visited', 'visiting'],
  pensar: ['think', 'thinks', 'thought', 'thinking'],
  achar: ['think', 'thinks', 'thought', 'thinking'],
  saber: ['know', 'knows', 'knew', 'knowing'],
  dizer: ['say', 'says', 'said', 'saying'],
  contar: ['tell', 'tells', 'told', 'telling'],
  explicar: ['explain', 'explains', 'explained', 'explaining'],
  ler: ['read', 'reads', 'read', 'reading'],
  escrever: ['write', 'writes', 'wrote', 'writing'],
  perceber: ['understand', 'understands', 'understood', 'understanding'],
  mostrar: ['show', 'shows', 'showed', 'showing'],
  dormir: ['sleep', 'sleeps', 'slept', 'sleeping'],
  sentir: ['feel', 'feels', 'felt', 'feeling'],
  pedir: ['ask for', 'asks for', 'asked for', 'asking for'],
  preferir: ['prefer', 'prefers', 'preferred', 'preferring'],
  ouvir: ['hear', 'hears', 'heard', 'hearing'],
  perder: ['lose', 'loses', 'lost', 'losing'],
  trazer: ['bring', 'brings', 'brought', 'bringing'],
  seguir: ['follow', 'follows', 'followed', 'following'],
  subir: ['go up', 'goes up', 'went up', 'going up'],
  vestir: ['wear', 'wears', 'wore', 'wearing'],
  fechar: ['close', 'closes', 'closed', 'closing'],
  enviar: ['send', 'sends', 'sent', 'sending'],
  estudar: ['study', 'studies', 'studied', 'studying'],
  precisar: ['need', 'needs', 'needed', 'needing'],
  experimentar: ['try', 'tries', 'tried', 'trying'],
  aceitar: ['accept', 'accepts', 'accepted', 'accepting'],
  valer: ['be worth', 'is worth', 'was worth', 'being worth'],
  encher: ['fill', 'fills', 'filled', 'filling'],
  arriscar: ['risk', 'risks', 'risked', 'risking'],
  petiscar: ['nibble', 'nibbles', 'nibbled', 'nibbling'],
  haver: ['have', 'has', 'had', 'having'],
  mover: ['move', 'moves', 'moved', 'moving'],
  voar: ['fly', 'flies', 'flew', 'flying'],
  tirar: ['take out', 'takes out', 'took out', 'taking out'],
};

const WHO_EN = ['I', 'you', 'he / she', 'we', 'they'];

/** "I eat", "you ate", "we used to eat"... for one form of a verb. */
export function englishFor(verbId: string, tense: Tense, person: number): string {
  const e = EN[verbId];
  if (!e) return '';
  const [base, s3, past] = e;
  const who = verbId === 'chover' ? 'it' : WHO_EN[person];
  const be = (p: number) => ['am', 'are', 'is', 'are', 'are'][p];
  const was = (p: number) => ['was', 'were', 'was', 'were', 'were'][p];
  const isBe = verbId === 'ser' || verbId === 'estar';
  const called = verbId === 'chamar-se';
  const can = verbId === 'poder';
  switch (tense) {
    case 'present':
      if (isBe) return `${who} ${be(person)}`;
      if (called) return `${who} ${be(person)} called`;
      return `${who} ${person === 2 || verbId === 'chover' ? s3 : base}`;
    case 'past':
      if (isBe) return `${who} ${was(person)}`;
      if (called) return `${who} ${was(person)} called`;
      return `${who} ${past}`;
    case 'usedTo':
      if (isBe) return `${who} used to be`;
      if (called) return `${who} used to be called`;
      if (can) return `${who} could`;
      return `${who} used to ${base}`;
    case 'goingTo':
      if (verbId === 'ir') return `${who} ${person === 0 ? 'am' : person === 2 ? 'is' : 'are'} going`;
      if (isBe) return `${who} ${person === 0 ? "am" : person === 2 ? 'is' : 'are'} going to be`;
      if (called) return `${who} ${person === 0 ? 'am' : person === 2 ? 'is' : 'are'} going to be called`;
      if (can) return `${who} will be able to`;
      return `${who} ${person === 0 ? 'am' : person === 2 ? 'is' : 'are'} going to ${base}`;
    case 'would':
      if (isBe) return `${who} would be`;
      if (called) return `${who} would be called`;
      if (can) return `${who} could`;
      return `${who} would ${base}`;
  }
}
