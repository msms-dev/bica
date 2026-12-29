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
  // Batch 2: more varied nouns, and one sentence for each pronoun.
  {
    id: 's0-like-bread', pt: 'Gosto de pão.', en: 'I like bread.',
    tokens: [{ w: 'gostar', t: 'gosto', gloss: 'I like' }, { w: 'de', gloss: '(of)' }, { w: 'pao', gloss: 'bread' }],
  },
  {
    id: 's0-eat-fish', pt: 'Como peixe.', en: 'I eat fish.',
    tokens: [{ w: 'comer', t: 'como', gloss: 'I eat' }, { w: 'peixe', gloss: 'fish' }],
  },
  {
    id: 's0-cold-water', pt: 'Gosto de água fria.', en: 'I like cold water.',
    tokens: [{ w: 'gostar', t: 'gosto', gloss: 'I like' }, { w: 'de', gloss: '(of)' }, { w: 'agua', gloss: 'water' }, { w: 'frio', t: 'fria', gloss: 'cold' }],
  },
  {
    id: 's0-good-wine', pt: 'Gosto de vinho bom.', en: 'I like good wine.',
    tokens: [{ w: 'gostar', t: 'gosto', gloss: 'I like' }, { w: 'de', gloss: '(of)' }, { w: 'vinho', gloss: 'wine' }, { w: 'bom', gloss: 'good' }],
  },
  {
    id: 's0-tu-gostas', pt: 'Tu gostas de vinho.', en: 'You like wine.',
    tokens: [{ w: 'tu', gloss: 'you' }, { w: 'gostar', t: 'gostas', gloss: 'like' }, { w: 'de', gloss: '(of)' }, { w: 'vinho', gloss: 'wine' }],
  },
  {
    id: 's0-ele-come', pt: 'Ele come peixe.', en: 'He eats fish.',
    tokens: [{ w: 'ele', gloss: 'he' }, { w: 'comer', t: 'come', gloss: 'eats' }, { w: 'peixe', gloss: 'fish' }],
  },
  {
    id: 's0-ela-carne', pt: 'Ela não come carne.', en: "She doesn't eat meat.",
    tokens: [{ w: 'ela', gloss: 'she' }, { w: 'nao', gloss: 'not' }, { w: 'comer', t: 'come', gloss: 'eats' }, { w: 'carne', gloss: 'meat' }],
  },
  {
    id: 's0-nos-pao', pt: 'Nós gostamos de pão.', en: 'We like bread.',
    tokens: [{ w: 'nos', gloss: 'we' }, { w: 'gostar', t: 'gostamos', gloss: 'like' }, { w: 'de', gloss: '(of)' }, { w: 'pao', gloss: 'bread' }],
  },
  {
    id: 's0-eles-fruta', pt: 'Eles comem fruta.', en: 'They eat fruit.',
    tokens: [{ w: 'eles', gloss: 'they' }, { w: 'comer', t: 'comem', gloss: 'eat' }, { w: 'fruta', gloss: 'fruit' }],
  },
  {
    id: 's0-elas-agua', pt: 'Elas gostam de água.', en: 'They like water.',
    tokens: [{ w: 'elas', gloss: 'they (women)' }, { w: 'gostar', t: 'gostam', gloss: 'like' }, { w: 'de', gloss: '(of)' }, { w: 'agua', gloss: 'water' }],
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
      focus: ['cafe', 'pao', 'peixe'], swaps: [], build: [],
      concept: {
        part: 'noun',
        question: 'What is a noun?',
        what: 'A noun names a thing, a person, a place or an idea. If you can put "the" or "a" in front of it, it is probably a noun.',
        english: 'I like [coffee] and [bread].',
        examples: ['water', 'fish', 'friend', 'Lisbon', 'day'],
        spot: ['s0-no-meat', 's0-like-bread', 's0-eat-fish'],
        pages: [
          {
            title: 'The little word in front: o and a',
            text: [
              'Every Portuguese noun is either masculine or feminine. It has nothing to do with meaning: coffee is masculine, water is feminine.',
              'So "the" has two forms. O goes with masculine nouns, a with feminine ones. "A" (as in "a coffee") has two forms too: um and uma.',
            ],
            visual: 'article',
            after: [
              'That is why you will see words written as o café or a água. Learn each noun with its little word in front.',
              'How to tell which is which comes in stop 2.5. For now, just notice it.',
            ],
          },
        ],
      },
      peeks: [{ text: 'Gosto de café is literally "I like of coffee". Gostar always takes de after it.', stop: '0.9' }],
      points: [
        'In Bica, nouns are always blue.',
        'You will see nouns shown with o or a in front: o café, o pão, a água.',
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
        spot: ['s0-like-coffee', 's0-eat-fish', 's0-like-bread'],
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
              'Partir is an -ir verb (to leave): part + o = parto, "I leave". Abrir (to open) and decidir (to decide) work the same way.',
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
              'You will learn them one at a time: ser (to be) in stop 2.1, then estar in Unit 3, and ter, ir and fazer in Unit 4.',
              'For now, focus on the regular pattern. Every verb is on the verb cheat sheets in the Gym tab, with the rule-breakers marked in red.',
            ],
          },
        ],
        quiz: { kind: 'family', verbs: ['falar', 'comer', 'abrir', 'gostar', 'beber', 'partir', 'decidir'] },
      },
      points: [
        'Gostar is in the -ar family. Comer is in the -er family.',
        'The family tells you which endings to use.',
      ],
    },
    {
      id: '0.4', title: 'Describing words (adjectives)', adds: 'adjective', anchor: 's0-hot-soup',
      focus: ['quente', 'frio', 'bom'], swaps: [], build: [],
      concept: {
        part: 'adjective',
        question: 'What is a describing word?',
        what: 'A describing word, called an adjective, tells you more about a noun: what it is like, its size, colour or temperature.',
        english: 'I like [hot] soup and [cold] water.',
        examples: ['big', 'small', 'new', 'tired', 'nice'],
        spot: ['s0-cold-coffee', 's0-cold-water', 's0-good-wine'],
        pages: [
          {
            title: 'It comes after the noun',
            text: [
              'In English the describing word comes first: hot soup. In Portuguese it usually comes after: sopa quente, "soup hot".',
              'So café frio is "cold coffee", and água fria is "cold water".',
            ],
          },
          {
            title: 'Its ending matches the noun',
            text: [
              'Remember that every noun is masculine or feminine? The describing word changes its ending to match, and to match "more than one" too.',
              'For most describing words the rule is always the same: -o for masculine, -a for feminine, then add -s for more than one.',
            ],
            visual: 'agreement',
            after: [
              'Words ending in -e, like quente (hot), don\'t change between masculine and feminine: café quente, sopa quente. They just add -s for more than one.',
              'A few common ones have their own feminine. The main one is bom (good), which becomes boa: bom dia, boa tarde.',
              'You will practise all of this properly in Unit 5. For now, notice the ending.',
            ],
          },
        ],
      },
      points: [
        'In Bica, describing words are always green.',
        'They come after the noun, and their ending matches it: café frio, água fria.',
      ],
    },
    {
      id: '0.5', title: 'Pronouns: who', adds: 'pronoun', anchor: 's0-i-like-coffee',
      focus: ['eu', 'tu', 'ela', 'nos', 'eles'], swaps: [], build: [],
      concept: {
        part: 'pronoun',
        question: 'What is a pronoun?',
        what: 'A pronoun stands in for a person so you do not have to keep saying their name: I, you, he, she, we, they.',
        english: '[I] like coffee. [She] eats fish. [We] like bread.',
        examples: ['he', 'they', 'me', 'us'],
        spot: ['s0-tu-gostas', 's0-ela-carne', 's0-nos-pao', 's0-eles-fruta'],
        pages: [
          {
            title: 'The pronouns, one by one',
            text: ['Here is each one in a sentence. Tap a sentence to hear it.'],
            visual: 'pronounList',
            after: [
              'Eles is "they" for men or a mixed group. Elas is "they" when everyone is a woman.',
              'Look at the verb in each sentence: its ending changes with the person. That is the pattern from stop 0.2.',
              'You can also say você for a polite "you". That comes in Unit 2.',
            ],
          },
        ],
      },
      points: [
        'In Bica, pronouns are always purple.',
        'eu (I), tu (you), ele (he), ela (she), nós (we), eles and elas (they).',
      ],
    },
    {
      id: '0.6', title: 'Eu is often dropped', adds: 'pronoun', anchor: 's0-like-coffee',
      focus: ['gostar'], swaps: ['s0-i-like-coffee', 's0-like-bread', 's0-ele-come', 's0-elas-agua'], build: ['s0-like-coffee'],
      points: [
        'The verb ending already says who: gosto can only mean "I like".',
        'So eu is usually left out. Say it for emphasis or contrast: eu gosto, mas tu não.',
      ],
    },
    {
      id: '0.7', title: 'Little function words: the glue', adds: 'little', anchor: 's0-no-coffee',
      focus: ['nao', 'de'], swaps: [], build: [],
      concept: {
        part: 'little',
        question: 'What are little function words?',
        what: 'Little function words hold a sentence together: not, of, a, the, and, with. They are short, they are everywhere, and they rarely change.',
        english: 'I do [not] like [a] lot [of] soup.',
        examples: ['the', 'and', 'with', 'in', 'but'],
        spot: ['s0-cold-coffee', 's0-like-hot', 's0-no-meat'],
        pages: [
          {
            title: 'Their grammar names',
            text: ['Little function words come in a few kinds. You do not need the names to speak, but they help when you look things up:'],
            visual: 'littleKinds',
            after: ['In Bica they are all yellow, and each word card shows its grammar name.'],
          },
        ],
      },
      points: [
        'In Bica, little function words are always yellow.',
        'Learn them early: a handful of little function words turns up in nearly every Portuguese sentence.',
      ],
    },
    {
      id: '0.8', title: 'Não goes before the verb', adds: 'little', anchor: 's0-no-meat',
      focus: ['nao', 'comer'], swaps: ['s0-no-coffee', 's0-ela-carne'], build: ['s0-no-coffee'],
      points: ['Não sits right before the verb.', 'There is no extra word like the English "do" in "I don\'t".'],
    },
    {
      id: '0.9', title: 'The whole sentence', adds: 'sentence', anchor: 's0-anchor',
      focus: ['eu', 'nao', 'gostar', 'de', 'sopa', 'frio'],
      swaps: ['s0-like-hot', 's0-do-like', 's0-cold-water'], build: ['s0-anchor', 's0-no-meat', 's0-cold-water'],
      points: [
        'Now all five kinds of word together, each in its own colour: who, não, the verb, the thing, and what it is like.',
        'Gostar always takes de after it: gosto de means "I like".',
      ],
    },
  ],
};
