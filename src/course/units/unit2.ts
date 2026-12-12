// Unit 2 · Eu sou · o / a.
import type { Sentence, Unit } from '../types.ts';

export const sentences2: Sentence[] = [
  {
    id: 's2-anchor', pt: 'O café é bom.', en: 'The coffee is good.',
    tokens: [{ w: 'o', gloss: 'the' }, { w: 'cafe', gloss: 'coffee' }, { w: 'ser', t: 'é', gloss: 'is' }, { w: 'bom', gloss: 'good' }],
  },
  {
    id: 's2-sou', pt: 'Eu sou o Maxwell.', en: "I'm Maxwell.",
    tokens: [{ w: 'eu', gloss: 'I' }, { w: 'ser', t: 'sou', gloss: 'am' }, { w: 'o', gloss: '(the)' }, { w: 'maxwell', gloss: 'Maxwell' }],
  },
  {
    id: 's2-londres', pt: 'Sou de Londres.', en: "I'm from London.",
    tokens: [{ w: 'ser', t: 'sou', gloss: 'I am' }, { w: 'de', gloss: 'from' }, { w: 'londres', gloss: 'London' }],
  },
  {
    id: 's2-tu', pt: 'Tu és simpático.', en: "You're nice.",
    tokens: [{ w: 'tu', gloss: 'you' }, { w: 'ser', t: 'és', gloss: 'are' }, { w: 'simpatico', gloss: 'nice' }],
  },
  {
    id: 's2-nos', pt: 'Nós somos ingleses.', en: "We're English.",
    tokens: [{ w: 'nos', gloss: 'we' }, { w: 'ser', t: 'somos', gloss: 'are' }, { w: 'ingles', t: 'ingleses', gloss: 'English' }],
  },
  {
    id: 's2-ana', pt: 'A Ana é professora.', en: 'Ana is a teacher.',
    tokens: [{ w: 'o', t: 'a', gloss: '(the)' }, { w: 'ana', gloss: 'Ana' }, { w: 'ser', t: 'é', gloss: 'is' }, { w: 'professor', t: 'professora', gloss: 'teacher' }],
  },
  {
    id: 's2-casa', pt: 'A casa é grande.', en: 'The house is big.',
    tokens: [{ w: 'o', t: 'a', gloss: 'the' }, { w: 'casa', gloss: 'house' }, { w: 'ser', t: 'é', gloss: 'is' }, { w: 'grande', gloss: 'big' }],
  },
  {
    id: 's2-uma-sopa', pt: 'Uma sopa e um pão, por favor.', en: 'A soup and a bread roll, please.',
    tokens: [
      { w: 'um', t: 'uma', gloss: 'a' }, { w: 'sopa', gloss: 'soup' }, { w: 'e', gloss: 'and' }, { w: 'um', gloss: 'a' },
      { w: 'pao', gloss: 'bread roll' }, { w: 'por', gloss: 'for' }, { w: 'favor', gloss: 'favour' },
    ],
  },
  {
    id: 's2-paes', pt: 'Os pães são bons.', en: 'The bread rolls are good.',
    tokens: [{ w: 'o', t: 'os', gloss: 'the' }, { w: 'pao', t: 'pães', gloss: 'bread rolls' }, { w: 'ser', t: 'são', gloss: 'are' }, { w: 'bom', t: 'bons', gloss: 'good' }],
  },
  {
    id: 's2-senhor', pt: 'O senhor é de Lisboa?', en: 'Are you from Lisbon? (polite)', formal: true,
    tokens: [{ w: 'o', gloss: 'the' }, { w: 'senhor', gloss: 'you (sir)' }, { w: 'ser', t: 'é', gloss: 'are' }, { w: 'de', gloss: 'from' }, { w: 'lisboa', gloss: 'Lisbon' }],
  },
  {
    id: 's2-como-se', pt: 'Como se chama?', en: "What's your name? (polite)", formal: true,
    tokens: [{ w: 'como', gloss: 'how' }, { w: 'se', gloss: 'yourself' }, { w: 'chamar-se', t: 'chama', gloss: 'you call' }],
  },
  {
    id: 's2-chamo-tu', pt: 'Chamo-me Ana. E tu, como te chamas?', en: "My name is Ana. And you, what's your name?",
    tokens: [
      { w: 'chamar-se', t: 'chamo', gloss: 'I call' }, { w: 'me', gloss: 'myself', hyphen: true }, { w: 'ana', gloss: 'Ana' },
      { w: 'e', gloss: 'and' }, { w: 'tu', gloss: 'you' }, { w: 'como', gloss: 'how' }, { w: 'te', gloss: 'yourself' },
      { w: 'chamar-se', t: 'chamas', gloss: 'you call' },
    ],
  },
];

export const unit2: Unit = {
  id: 2,
  section: 'Foundations',
  title: 'Eu sou · o / a',
  anchor: 's2-anchor',
  stops: [
    {
      id: '2.1', title: 'Who: eu, tu, nós', adds: 'pronoun', anchor: 's2-sou',
      focus: ['eu', 'ser'], swaps: ['s2-tu', 's2-nos', 's2-londres'], build: ['s2-sou'],
      points: [
        'Eu (I), tu (you, to a friend), ele / ela (he / she), nós (we), eles / elas (they).',
        'Names often take o or a in Portugal: o Maxwell, a Ana.',
      ],
    },
    {
      id: '2.2', title: 'Ser: is and are', adds: 'verb', anchor: 's2-anchor',
      focus: ['cafe', 'ser', 'bom'], swaps: ['s2-casa', 's2-ana'], build: ['s2-casa'],
      points: ['eu sou · tu és · ele / ela é · nós somos · eles / elas são', 'Ser says what something is.'],
    },
    {
      id: '2.3', title: 'O, a, um, uma', adds: 'little', anchor: 's2-uma-sopa',
      focus: ['um', 'sopa', 'pao'], swaps: ['s2-ana', 's2-casa'], build: ['s2-uma-sopa'],
      points: [
        'Every noun is o (masculine) or a (feminine). Learn it with its article: o café, a sopa.',
        'Um / uma mean "a" (and "one").',
        'Most words ending in -o are o, most ending in -a are a. A few break the rule: o dia.',
      ],
    },
    {
      id: '2.4', title: 'More than one', adds: 'noun', anchor: 's2-paes',
      focus: ['o', 'pao', 'bom'], swaps: ['s2-nos'], build: ['s2-paes'],
      points: ['Add -s for the plural, and the article changes too: os, as.', 'Words ending in -ão change more: pão → pães.'],
    },
    {
      id: '2.5', title: 'Being polite: o senhor, a senhora', adds: 'noun', anchor: 's2-senhor',
      focus: ['senhor'], swaps: ['s2-como-se'], build: ['s2-senhor'],
      points: [
        'Use tu with friends and family.',
        'With strangers and older people, use o senhor / a senhora with the ele / ela form of the verb: o senhor é…',
      ],
    },
    {
      id: '2.6', title: 'Me and te', adds: 'pronoun', anchor: 's2-chamo-tu',
      focus: ['me', 'te'], swaps: ['s1-como', 's2-como-se'], build: ['s2-chamo-tu'],
      points: [
        'Me and te are "myself" and "yourself".',
        'After a plain verb they hang on with a hyphen: chamo-me.',
        'After a question word they jump in front: como te chamas?',
      ],
    },
  ],
};
