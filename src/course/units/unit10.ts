// Unit 10 · How things used to be.
import type { Sentence, Unit } from '../types.ts';

export const sentences10: Sentence[] = [
  {
    id: 's10-anchor', pt: 'Quando era pequeno, comia sopa todos os dias.', en: 'When I was little, I ate soup every day.',
    tokens: [
      { w: 'quando', gloss: 'when' }, { w: 'ser', t: 'era', gloss: 'I was' }, { w: 'pequeno', gloss: 'little' },
      { w: 'comer', t: 'comia', gloss: 'I used to eat' }, { w: 'sopa', gloss: 'soup' }, { w: 'todo', t: 'todos', gloss: 'every' },
      { w: 'o', t: 'os', gloss: '(the)' }, { w: 'dia', t: 'dias', gloss: 'days' },
    ],
  },
  {
    id: 's10-morava', pt: 'Antigamente morava em Lisboa.', en: 'I used to live in Lisbon.',
    tokens: [{ w: 'antigamente', gloss: 'in the old days' }, { w: 'morar', t: 'morava', gloss: 'I lived' }, { w: 'em', gloss: 'in' }, { w: 'lisboa', gloss: 'Lisbon' }],
  },
  {
    id: 's10-avo', pt: 'A minha avó fazia bolos.', en: 'My grandmother used to make cakes.',
    tokens: [{ w: 'o', t: 'a', gloss: '(the)' }, { w: 'meu', t: 'minha', gloss: 'my' }, { w: 'avo', gloss: 'grandmother' }, { w: 'fazer', t: 'fazia', gloss: 'used to make' }, { w: 'bolo', t: 'bolos', gloss: 'cakes' }],
  },
  {
    id: 's10-estava', pt: 'Estava a chover.', en: 'It was raining.',
    tokens: [{ w: 'estar', t: 'estava', gloss: 'it was' }, { w: 'a-prep', gloss: '(-ing)' }, { w: 'chover', gloss: 'raining' }],
  },
  {
    id: 's10-levanto', pt: 'Levanto-me às sete.', en: 'I get up at seven.',
    tokens: [{ w: 'levantar-se', t: 'levanto', gloss: 'I get up' }, { w: 'me', gloss: 'myself', hyphen: true }, { w: 'aas', gloss: 'at' }, { w: 'sete', gloss: 'seven' }],
  },
  {
    id: 's10-lembro', pt: 'Lembro-me bem.', en: 'I remember well.',
    tokens: [{ w: 'lembrar-se', t: 'lembro', gloss: 'I remember' }, { w: 'me', gloss: 'myself', hyphen: true }, { w: 'bem', gloss: 'well' }],
  },
  {
    id: 's10-domingo', pt: 'Ao domingo não me levanto cedo.', en: "On Sundays I don't get up early.",
    tokens: [
      { w: 'ao', gloss: 'on the' }, { w: 'domingo', gloss: 'Sunday' }, { w: 'nao', gloss: 'not' }, { w: 'me', gloss: 'myself' },
      { w: 'levantar-se', t: 'levanto', gloss: 'I get up' }, { w: 'cedo', gloss: 'early' },
    ],
  },
  {
    id: 's10-vejo-o', pt: 'Vejo-o amanhã.', en: "I'll see him tomorrow.",
    tokens: [{ w: 'ver', t: 'vejo', gloss: 'I see' }, { w: 'o-pron', gloss: 'him', hyphen: true }, { w: 'amanha', gloss: 'tomorrow' }],
  },
  {
    id: 's10-nao-o-vejo', pt: 'Não o vejo.', en: "I don't see it.",
    tokens: [{ w: 'nao', gloss: 'not' }, { w: 'o-pron', gloss: 'it' }, { w: 'ver', t: 'vejo', gloss: 'I see' }],
  },
  {
    id: 's10-sal', pt: 'Dá-me o sal, por favor.', en: 'Pass me the salt, please.',
    tokens: [
      { w: 'dar', t: 'dá', gloss: 'give' }, { w: 'me', gloss: 'me', hyphen: true }, { w: 'o', gloss: 'the' },
      { w: 'sal', gloss: 'salt' }, { w: 'por', gloss: 'for' }, { w: 'favor', gloss: 'favour' },
    ],
  },
];

export const unit10: Unit = {
  id: 10,
  section: 'Fluency',
  title: 'How things used to be',
  anchor: 's10-anchor',
  stops: [
    {
      id: '10.1', title: 'Used to', adds: 'verb', anchor: 's10-anchor',
      focus: ['quando', 'ser', 'comer', 'todo'], swaps: ['s10-morava', 's10-avo'], build: ['s10-morava'],
      points: [
        'morar: morava · moravas · morava · morávamos · moravam',
        'comer: comia · comias · comia · comíamos · comiam',
        'ser: era · eras · era · éramos · eram',
        'Use it for habits in the past and for describing how things were.',
      ],
    },
    {
      id: '10.2', title: 'Setting the scene', adds: 'verb', anchor: 's10-estava',
      focus: ['estar', 'chover'], swaps: ['s10-avo'], build: ['s10-estava'],
      points: ['This past sets the scene: estava a chover (it was raining).', 'The past from Unit 9 says what happened: ontem fui ao mercado.'],
    },
    {
      id: '10.3', title: 'Myself verbs: levantar-se', adds: 'pronoun', anchor: 's10-levanto',
      focus: ['levantar-se', 'me'], swaps: ['s10-lembro'], build: ['s10-levanto'],
      points: ['levantar-se (to get up), lembrar-se (to remember), chamar-se (to be called)', 'The pronoun matches the person: levanto-me, levantas-te, levanta-se.'],
    },
    {
      id: '10.4', title: 'Where me, te and se go', adds: 'pronoun', anchor: 's10-domingo',
      focus: ['nao', 'me'], swaps: ['s10-vejo-o', 's10-nao-o-vejo', 's10-sal'], build: ['s10-domingo'],
      points: [
        'After the verb by default: vejo-o, dá-me, levanto-me.',
        'Before the verb after não, que, question words, and words like já, também and nunca: não o vejo, já me lembro.',
      ],
    },
    {
      id: '10.5', title: 'Put it all together', adds: 'sentence', anchor: 's10-anchor',
      focus: [], swaps: [], build: ['s10-anchor', 's10-avo', 's10-sal'],
      points: ['Todos os dias = every day. Ao domingo = on Sundays.'],
    },
  ],
};
