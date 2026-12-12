// Unit 0 · How a sentence works.
// The whole shape of a Portuguese sentence before any vocabulary drills.
import type { Sentence, Unit } from '../types.ts';

export const sentences0: Sentence[] = [
  {
    id: 's0-anchor', pt: 'Eu não gosto de sopa fria.', en: "I don't like cold soup.",
    tokens: [
      { w: 'eu', gloss: 'I' },
      { w: 'nao', gloss: 'not' },
      { w: 'gostar', t: 'gosto', gloss: 'like' },
      { w: 'de', gloss: '(of)' },
      { w: 'sopa', gloss: 'soup' },
      { w: 'frio', t: 'fria', gloss: 'cold' },
    ],
  },
  {
    id: 's0-like-hot', pt: 'Eu não gosto de sopa quente.', en: "I don't like hot soup.",
    tokens: [
      { w: 'eu', gloss: 'I' }, { w: 'nao', gloss: 'not' }, { w: 'gostar', t: 'gosto', gloss: 'like' },
      { w: 'de', gloss: '(of)' }, { w: 'sopa', gloss: 'soup' }, { w: 'quente', gloss: 'hot' },
    ],
  },
  {
    id: 's0-do-like', pt: 'Eu gosto de sopa fria.', en: 'I like cold soup.',
    tokens: [
      { w: 'eu', gloss: 'I' }, { w: 'gostar', t: 'gosto', gloss: 'like' }, { w: 'de', gloss: '(of)' },
      { w: 'sopa', gloss: 'soup' }, { w: 'frio', t: 'fria', gloss: 'cold' },
    ],
  },
  {
    id: 's0-no-meat', pt: 'Não como carne.', en: "I don't eat meat.",
    tokens: [{ w: 'nao', gloss: 'not' }, { w: 'comer', t: 'como', gloss: 'I eat' }, { w: 'carne', gloss: 'meat' }],
  },
  {
    id: 's0-no-coffee', pt: 'Eu não gosto de café.', en: "I don't like coffee.",
    tokens: [
      { w: 'eu', gloss: 'I' }, { w: 'nao', gloss: 'not' }, { w: 'gostar', t: 'gosto', gloss: 'like' },
      { w: 'de', gloss: '(of)' }, { w: 'cafe', gloss: 'coffee' },
    ],
  },
  {
    id: 's0-hot-soup', pt: 'Gosto de sopa quente.', en: 'I like hot soup.',
    tokens: [{ w: 'gostar', t: 'gosto', gloss: 'I like' }, { w: 'de', gloss: '(of)' }, { w: 'sopa', gloss: 'soup' }, { w: 'quente', gloss: 'hot' }],
  },
  {
    id: 's0-cold-coffee', pt: 'Não gosto de café frio.', en: "I don't like cold coffee.",
    tokens: [
      { w: 'nao', gloss: 'not' }, { w: 'gostar', t: 'gosto', gloss: 'I like' }, { w: 'de', gloss: '(of)' },
      { w: 'cafe', gloss: 'coffee' }, { w: 'frio', gloss: 'cold' },
    ],
  },
  {
    id: 's0-like-coffee', pt: 'Gosto de café.', en: 'I like coffee.',
    tokens: [{ w: 'gostar', t: 'gosto', gloss: 'I like' }, { w: 'de', gloss: '(of)' }, { w: 'cafe', gloss: 'coffee' }],
  },
  {
    id: 's0-i-like-coffee', pt: 'Eu gosto de café.', en: 'I like coffee.',
    tokens: [{ w: 'eu', gloss: 'I' }, { w: 'gostar', t: 'gosto', gloss: 'like' }, { w: 'de', gloss: '(of)' }, { w: 'cafe', gloss: 'coffee' }],
  },
];

export const unit0: Unit = {
  id: 0,
  section: 'Foundations',
  title: 'How a sentence works',
  anchor: 's0-anchor',
  stops: [
    {
      id: '0.1', title: 'The whole sentence', adds: 'sentence', anchor: 's0-anchor',
      focus: ['eu', 'nao', 'gostar', 'de', 'sopa', 'frio'],
      swaps: ['s0-like-hot', 's0-do-like'], build: ['s0-anchor'],
      points: [
        'Every sentence is built from five kinds of word, each with its own colour.',
        'Gostar always takes de after it: gosto de means "I like".',
      ],
    },
    {
      id: '0.2', title: 'Não goes before the verb', adds: 'little', anchor: 's0-no-meat',
      focus: ['nao', 'comer'], swaps: ['s0-no-coffee', 's0-i-like-coffee'], build: ['s0-no-coffee'],
      points: ['Não sits right before the verb.', 'There is no extra word like the English "do" in "I don\'t".'],
    },
    {
      id: '0.3', title: 'Describing words come after', adds: 'adjective', anchor: 's0-hot-soup',
      focus: ['sopa', 'quente'], swaps: ['s0-cold-coffee'], build: ['s0-cold-coffee'],
      points: [
        'The describing word usually comes after the noun: sopa quente, not quente sopa.',
        'Some endings change to match the noun: sopa fria, café frio. Unit 5 explains why.',
      ],
    },
    {
      id: '0.4', title: 'Eu is often dropped', adds: 'pronoun', anchor: 's0-like-coffee',
      focus: ['gostar'], swaps: ['s0-i-like-coffee'], build: ['s0-like-coffee'],
      points: ['The verb ending already says who: gosto means "I like".', 'Eu is added for emphasis or contrast.'],
    },
    {
      id: '0.5', title: 'Build the sentence', adds: 'sentence', anchor: 's0-anchor',
      focus: [], swaps: [], build: ['s0-anchor', 's0-no-meat', 's0-cold-coffee'],
      points: ['Put it all together: who, não, the verb, the thing, and how it is.'],
    },
  ],
};
