// Unit 11 · Would, could, if.
import type { Sentence, Unit } from '../types.ts';

export const sentences11: Sentence[] = [
  {
    id: 's11-anchor', pt: 'Se tiver tempo, gostava de aprender a fazer pastéis de nata.', en: "If I have time, I'd like to learn to make custard tarts.",
    tokens: [
      { w: 'se-if', gloss: 'if' }, { w: 'ter', t: 'tiver', gloss: 'I have' }, { w: 'tempo', gloss: 'time' },
      { w: 'gostar', t: 'gostava', gloss: "I'd like" }, { w: 'de', gloss: '(of)' }, { w: 'aprender', gloss: 'to learn' },
      { w: 'a-prep', gloss: 'to' }, { w: 'fazer', gloss: 'make' }, { w: 'pastel', t: 'pastéis', gloss: 'tarts' },
      { w: 'de', gloss: 'of' }, { w: 'nata', gloss: 'cream' },
    ],
  },
  {
    id: 's11-queria-cafe', pt: 'Queria um café, por favor.', en: "I'd like a coffee, please.",
    tokens: [{ w: 'querer', t: 'queria', gloss: "I'd like" }, { w: 'um', gloss: 'a' }, { w: 'cafe', gloss: 'coffee' }, { w: 'por', gloss: 'for' }, { w: 'favor', gloss: 'favour' }],
  },
  {
    id: 's11-podia', pt: 'Podia ajudar-me?', en: 'Could you help me? (polite)', formal: true,
    tokens: [{ w: 'poder', t: 'podia', gloss: 'could you' }, { w: 'ajudar', gloss: 'help' }, { w: 'me', gloss: 'me', hyphen: true }],
  },
  {
    id: 's11-espero', pt: 'Espero que gostes.', en: 'I hope you like it.',
    tokens: [{ w: 'esperar', t: 'espero', gloss: 'I hope' }, { w: 'que', gloss: 'that' }, { w: 'gostar', t: 'gostes', gloss: 'you like' }],
  },
  {
    id: 's11-talvez', pt: 'Talvez chova amanhã.', en: 'Maybe it will rain tomorrow.',
    tokens: [{ w: 'talvez', gloss: 'maybe' }, { w: 'chover', t: 'chova', gloss: 'it rains' }, { w: 'amanha', gloss: 'tomorrow' }],
  },
  {
    id: 's11-quero-que', pt: 'Quero que venhas.', en: 'I want you to come.',
    tokens: [{ w: 'querer', t: 'quero', gloss: 'I want' }, { w: 'que', gloss: 'that' }, { w: 'vir', t: 'venhas', gloss: 'you come' }],
  },
  {
    id: 's11-quando-chegares', pt: 'Quando chegares, liga-me.', en: 'When you arrive, call me.',
    tokens: [{ w: 'quando', gloss: 'when' }, { w: 'chegar', t: 'chegares', gloss: 'you arrive' }, { w: 'ligar', t: 'liga', gloss: 'call' }, { w: 'me', gloss: 'me', hyphen: true }],
  },
  {
    id: 's11-se-puder', pt: 'Se puder, vou amanhã.', en: "If I can, I'll go tomorrow.",
    tokens: [{ w: 'se-if', gloss: 'if' }, { w: 'poder', t: 'puder', gloss: 'I can' }, { w: 'ir', t: 'vou', gloss: 'I go' }, { w: 'amanha', gloss: 'tomorrow' }],
  },
];

export const unit11: Unit = {
  id: 11,
  section: 'Fluency',
  title: 'Wishes, maybes and ifs',
  anchor: 's11-anchor',
  stops: [
    {
      id: '11.1', title: 'Asking politely', adds: 'verb', anchor: 's11-queria-cafe',
      focus: ['querer', 'cafe'], swaps: ['s11-podia'], build: ['s11-queria-cafe'],
      points: ['In Portugal the "used to" form is the polite one: queria (I\'d like), podia (could you).', 'Gostava de… means "I\'d like to…".'],
    },
    {
      id: '11.2', title: 'Hoping and maybe', adds: 'verb', anchor: 's11-espero',
      focus: ['esperar', 'que', 'gostar'], swaps: ['s11-talvez', 's11-quero-que'], build: ['s11-espero'],
      points: [
        'After wishes and doubts the verb changes form: espero que gostes, talvez chova.',
        '-ar verbs swap to -e endings (gostes). -er and -ir verbs swap to -a endings (chova, venhas).',
      ],
    },
    {
      id: '11.3', title: 'If and when you get there', adds: 'verb', anchor: 's11-quando-chegares',
      focus: ['quando', 'chegar', 'ligar'], swaps: ['s11-se-puder'], build: ['s11-quando-chegares'],
      points: [
        'After se and quando about the future, Portuguese uses a special form: quando chegares, se puder.',
        'For regular verbs it looks like the dictionary form with endings: chegar → chegares.',
      ],
    },
    {
      id: '11.4', title: 'Put it all together', adds: 'sentence', anchor: 's11-anchor',
      focus: [], swaps: [], build: ['s11-anchor', 's11-talvez', 's11-podia'],
      points: ['Se tiver tempo, gostava de… is a whole sentence of this unit in one.'],
    },
  ],
};
