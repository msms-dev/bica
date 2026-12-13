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
        spot: ['s0-no-meat', 's0-cold-coffee', 's0-hot-soup'],
        pages: [
          {
            title: 'The little word in front: o and a',
            text: [
              'Every Portuguese noun is either masculine or feminine. It has nothing to do with meaning: coffee is masculine, soup is feminine.',
              'So "the" has two forms. O goes with masculine nouns, a with feminine ones. "A" (as in "a coffee") has two forms too: um and uma.',
            ],
            visual: 'article',
            after: [
              'That is why you will see words written as o café or a sopa. Learn each noun with its little word in front.',
              'How to tell which is which comes in stop 2.3. For now, just notice it.',
            ],
          },
        ],
      },
      peeks: [{ text: 'Gosto de café is literally "I like of coffee". Gostar always takes de after it.', stop: '0.7' }],
      points: [
        'In Bica, nouns are always blue.',
        'You will see nouns shown with o or a in front: o café, a sopa.',
      ],
    },
    {
      id: '0.2', title: 'Verbs: doing and being', adds: 'verb', anchor: 's0-no-meat',
      focus: ['comer', 'gostar'], swaps: [], build: [],
      concept: {
        part: 'verb',
        question: 'What is a verb?',
        what: 'A verb is the action or state in a sentence: what someone does, wants, likes or is. It is the engine: almost every sentence has one.',
        english: 'I [eat] bread. I [like] coffee. I [want] water.',
        examples: ['to be', 'to have', 'to go', 'to live', 'to speak'],
        spot: ['s0-like-coffee', 's0-anchor', 's0-hot-soup'],
        pages: [
          {
            title: 'The ending tells you who',
            text: [
              'In English the verb barely changes: I eat, you eat, we eat. So English always needs I, you or we in front.',
              'In Portuguese the end of the verb changes for each person. Tap each person to see and hear it:',
            ],
            visual: 'whoEnding',
            after: [
              'The ending already says who is doing it. So Portuguese usually leaves out eu (I), tu (you) and nós (we).',
              'Como on its own means "I eat". Comes means "you eat". Comemos means "we eat".',
              'When you meet a verb, look at its ending: that is where the "who" is hiding.',
            ],
          },
        ],
      },
      points: [
        'In Bica, verbs are always orange.',
        'Não como carne: no "I" needed, because como can only mean "I eat".',
      ],
    },
    {
      id: '0.3', title: 'Verb families: -ar, -er, -ir', adds: 'verb', anchor: 's0-like-coffee',
      focus: ['gostar', 'comer'], swaps: [], build: [],
      concept: {
        part: 'verb',
        question: 'Three verb families',
        what: 'Look up any verb in a dictionary and its "to ..." form always ends in -ar, -er or -ir. That ending tells you which family it belongs to.',
        visual: 'families',
        spot: ['s0-no-meat'],
        pages: [
          {
            title: 'Each family has its own endings',
            text: ['Take off the -ar, -er or -ir and add the ending for the person. These are the endings for things happening now:'],
            visual: 'familyEndings',
            after: [
              'Gostar is an -ar verb, so "I like" is gost + o = gosto. Comer is an -er verb: com + o = como.',
              '-er and -ir are almost twins. Only the nós form is different: comemos, partimos.',
            ],
          },
          {
            title: 'Most verbs follow the pattern',
            text: [
              'Around 85 to 90% of Portuguese verbs are regular: they follow their family\'s endings exactly.',
              'The -ar family is the biggest, about 6 in every 10 verbs, and new verbs almost always join it.',
              'So learn the three sets of endings once, and you can use hundreds of verbs.',
            ],
          },
          {
            title: 'The rule-breakers',
            text: [
              'A handful of verbs break the pattern. They are called irregular, and annoyingly they are some of the most common: to be, to have, to go.',
              'They still end in -ar, -er or -ir, but their forms are their own:',
            ],
            visual: 'irregularPeek',
            after: [
              'You will learn them one at a time: ser (to be) in stop 2.2, then estar, ter, ir and the rest.',
              'For now, focus on the regular pattern. Every verb is on the verb cheat sheets in the Gym tab, with the rule-breakers marked in red.',
            ],
          },
        ],
        quiz: { kind: 'family', verbs: ['falar', 'comer', 'gostar', 'beber', 'trabalhar', 'aprender'] },
      },
      points: [
        'Gostar is in the -ar family. Comer is in the -er family.',
        'The family tells you which endings to use.',
      ],
    },
    {
      id: '0.4', title: 'Describing words', adds: 'adjective', anchor: 's0-hot-soup',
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
      id: '0.5', title: 'Pronouns: who', adds: 'pronoun', anchor: 's0-i-like-coffee',
      focus: ['eu'], swaps: [], build: [],
      concept: {
        part: 'pronoun',
        question: 'What is a pronoun?',
        what: 'A pronoun stands in for a person so you do not have to keep saying their name: I, you, he, she, we, they.',
        english: '[I] like coffee. Do [you] like coffee?',
        examples: ['he', 'she', 'we', 'they', 'me'],
        spot: ['s0-anchor', 's0-do-like', 's0-no-coffee'],
      },
      peeks: [{ text: 'Eu is "I". You will meet all of them (tu, ele, ela, nós, eles) in stop 2.1.', stop: '2.1' }],
      points: [
        'In Bica, pronouns are always purple.',
        'Because the verb ending already says who, Portuguese often leaves the pronoun out: gosto de café is enough.',
      ],
    },
    {
      id: '0.6', title: 'Little words: the glue', adds: 'little', anchor: 's0-no-coffee',
      focus: ['nao', 'de'], swaps: [], build: [],
      concept: {
        part: 'little',
        question: 'What are little words?',
        what: 'Little words hold a sentence together: not, of, a, the, and, with. They are short, they are everywhere, and they rarely change.',
        english: 'I do [not] like [a] lot [of] soup.',
        examples: ['the', 'and', 'with', 'in', 'but'],
        spot: ['s0-cold-coffee', 's0-like-hot', 's0-no-meat'],
      },
      points: [
        'In Bica, little words are always yellow.',
        'Learn them early: a handful of little words turns up in nearly every Portuguese sentence.',
      ],
    },
    {
      id: '0.7', title: 'The whole sentence', adds: 'sentence', anchor: 's0-anchor',
      focus: ['eu', 'nao', 'gostar', 'de', 'sopa', 'frio'],
      swaps: ['s0-like-hot', 's0-do-like'], build: ['s0-anchor'],
      points: [
        'Now all five kinds of word together, each in its own colour.',
        'Gostar always takes de after it: gosto de means "I like".',
      ],
    },
    {
      id: '0.8', title: 'Não goes before the verb', adds: 'little', anchor: 's0-no-meat',
      focus: ['nao', 'comer'], swaps: ['s0-no-coffee', 's0-i-like-coffee'], build: ['s0-no-coffee'],
      points: ['Não sits right before the verb.', 'There is no extra word like the English "do" in "I don\'t".'],
    },
    {
      id: '0.9', title: 'Describing words come after', adds: 'adjective', anchor: 's0-hot-soup',
      focus: ['sopa', 'quente'], swaps: ['s0-cold-coffee'], build: ['s0-cold-coffee'],
      points: [
        'The describing word usually comes after the noun: sopa quente, not quente sopa.',
        'Some endings change to match the noun: sopa fria, café frio. Unit 5 explains why.',
      ],
    },
    {
      id: '0.10', title: 'Eu is often dropped', adds: 'pronoun', anchor: 's0-like-coffee',
      focus: ['gostar'], swaps: ['s0-i-like-coffee'], build: ['s0-like-coffee'],
      points: ['The verb ending already says who: gosto means "I like".', 'Eu is added for emphasis or contrast.'],
    },
    {
      id: '0.11', title: 'Build the sentence', adds: 'sentence', anchor: 's0-anchor',
      focus: [], swaps: [], build: ['s0-anchor', 's0-no-meat', 's0-cold-coffee'],
      points: ['Put it all together: who, não, the verb, the thing, and how it is.'],
    },
  ],
};
