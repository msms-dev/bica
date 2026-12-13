// Unit 0 · How a sentence works.
// First the building blocks (what a noun, verb, describing word, pronoun and little word are),
// then the whole shape of a Portuguese sentence before any vocabulary drills.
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
      id: '0.1', title: 'Nouns: things', adds: 'noun', anchor: 's0-like-coffee',
      focus: ['cafe', 'carne', 'sopa'], swaps: [], build: [],
      concept: {
        part: 'noun',
        question: 'What is a noun?',
        what: 'A noun names a thing, a person, a place or an idea. If you can put "the" or "a" in front of it, it is probably a noun.',
        english: 'I like [coffee] and [soup].',
        examples: ['bread', 'water', 'friend', 'Lisbon', 'day'],
        spot: ['s0-no-meat', 's1-tres-paes', 's0-hot-soup'],
      },
      points: [
        'In Bica, nouns are always blue.',
        'Every Portuguese noun is either masculine or feminine: o café, a sopa. You will see why in Unit 2.',
      ],
    },
    {
      id: '0.2', title: 'Verbs: doing and being', adds: 'verb', anchor: 's0-no-meat',
      focus: ['comer', 'gostar', 'querer'], swaps: [], build: [],
      concept: {
        part: 'verb',
        question: 'What is a verb?',
        what: 'A verb is the action or state in a sentence: what someone does, wants, likes or is. It is the engine: almost every sentence has one.',
        english: 'I [eat] bread. I [like] coffee. I [want] water.',
        examples: ['to be', 'to have', 'to go', 'to live', 'to speak'],
        spot: ['s0-like-coffee', 's1-quero', 's0-hot-soup'],
      },
      points: [
        'In Bica, verbs are always orange.',
        'Portuguese verbs change their ending to show who is doing it: como means "I eat", comes means "you eat". So the ending does a lot of work.',
      ],
    },
    {
      id: '0.3', title: 'Describing words', adds: 'adjective', anchor: 's0-hot-soup',
      focus: ['quente', 'frio', 'bom'], swaps: [], build: [],
      concept: {
        part: 'adjective',
        question: 'What is a describing word?',
        what: 'A describing word (an adjective) tells you more about a noun: what it is like, its size, colour or temperature.',
        english: 'I like [hot] soup and [cold] water.',
        examples: ['big', 'small', 'new', 'tired', 'nice'],
        spot: ['s0-cold-coffee', 's0-like-hot', 's1-boa-tarde'],
      },
      points: [
        'In Bica, describing words are always green.',
        'In Portuguese they usually come after the noun: sopa quente, "soup hot".',
      ],
    },
    {
      id: '0.4', title: 'Pronouns: who', adds: 'pronoun', anchor: 's0-i-like-coffee',
      focus: ['eu'], swaps: [], build: [],
      concept: {
        part: 'pronoun',
        question: 'What is a pronoun?',
        what: 'A pronoun stands in for a person so you do not have to keep saying their name: I, you, he, she, we, they.',
        english: '[I] like coffee. Do [you] like coffee?',
        examples: ['he', 'she', 'we', 'they', 'me'],
        spot: ['s0-anchor', 's0-do-like', 's0-no-coffee'],
      },
      points: [
        'In Bica, pronouns are always purple.',
        'Because the verb ending already says who, Portuguese often leaves the pronoun out: gosto de café is enough.',
      ],
    },
    {
      id: '0.5', title: 'Little words: the glue', adds: 'little', anchor: 's0-no-coffee',
      focus: ['nao', 'de', 'um'], swaps: [], build: [],
      concept: {
        part: 'little',
        question: 'What are little words?',
        what: 'Little words hold a sentence together: not, of, a, the, and, with. They are short, they are everywhere, and they rarely change.',
        english: 'I do [not] like [a] lot [of] soup.',
        examples: ['the', 'and', 'with', 'in', 'but'],
        spot: ['s0-cold-coffee', 's1-quero', 's0-no-meat'],
      },
      points: [
        'In Bica, little words are always yellow.',
        'Learn them early: a handful of little words turns up in nearly every Portuguese sentence.',
      ],
    },
    {
      id: '0.6', title: 'The whole sentence', adds: 'sentence', anchor: 's0-anchor',
      focus: ['eu', 'nao', 'gostar', 'de', 'sopa', 'frio'],
      swaps: ['s0-like-hot', 's0-do-like'], build: ['s0-anchor'],
      points: [
        'Now all five kinds of word together, each in its own colour.',
        'Gostar always takes de after it: gosto de means "I like".',
      ],
    },
    {
      id: '0.7', title: 'Não goes before the verb', adds: 'little', anchor: 's0-no-meat',
      focus: ['nao', 'comer'], swaps: ['s0-no-coffee', 's0-i-like-coffee'], build: ['s0-no-coffee'],
      points: ['Não sits right before the verb.', 'There is no extra word like the English "do" in "I don\'t".'],
    },
    {
      id: '0.8', title: 'Describing words come after', adds: 'adjective', anchor: 's0-hot-soup',
      focus: ['sopa', 'quente'], swaps: ['s0-cold-coffee'], build: ['s0-cold-coffee'],
      points: [
        'The describing word usually comes after the noun: sopa quente, not quente sopa.',
        'Some endings change to match the noun: sopa fria, café frio. Unit 5 explains why.',
      ],
    },
    {
      id: '0.9', title: 'Eu is often dropped', adds: 'pronoun', anchor: 's0-like-coffee',
      focus: ['gostar'], swaps: ['s0-i-like-coffee'], build: ['s0-like-coffee'],
      points: ['The verb ending already says who: gosto means "I like".', 'Eu is added for emphasis or contrast.'],
    },
    {
      id: '0.10', title: 'Build the sentence', adds: 'sentence', anchor: 's0-anchor',
      focus: [], swaps: [], build: ['s0-anchor', 's0-no-meat', 's0-cold-coffee'],
      points: ['Put it all together: who, não, the verb, the thing, and how it is.'],
    },
  ],
};
