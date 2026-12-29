// Unit 2 · Ser, who, o and a.
import type { Sentence, Unit } from '../types.ts';

export const sentences2: Sentence[] = [
  {
    id: 's2-ingles', pt: 'Eu sou inglês.', en: "I'm English.",
    tokens: [{ w: 'eu', gloss: 'I' }, { w: 'ser', t: 'sou', gloss: 'am' }, { w: 'ingles', gloss: 'English' }],
  },
  {
    id: 's2-ele', pt: 'Ele é inglês.', en: 'He is English.',
    tokens: [{ w: 'ele', gloss: 'he' }, { w: 'ser', t: 'é', gloss: 'is' }, { w: 'ingles', gloss: 'English' }],
  },
  {
    id: 's2-ela', pt: 'Ela é simpática.', en: 'She is nice.',
    tokens: [{ w: 'ela', gloss: 'she' }, { w: 'ser', t: 'é', gloss: 'is' }, { w: 'simpatico', t: 'simpática', gloss: 'nice' }],
  },
  {
    id: 's2-eles-lisboa', pt: 'Eles são de Lisboa.', en: 'They are from Lisbon.',
    tokens: [{ w: 'eles', gloss: 'they' }, { w: 'ser', t: 'são', gloss: 'are' }, { w: 'de', gloss: 'from' }, { w: 'lisboa', gloss: 'Lisbon' }],
  },
  {
    id: 's2-elas', pt: 'Elas são professoras.', en: 'They are teachers.',
    tokens: [{ w: 'elas', gloss: 'they (women)' }, { w: 'ser', t: 'são', gloss: 'are' }, { w: 'professor', t: 'professoras', gloss: 'teachers' }],
  },
  {
    id: 's2-casas', pt: 'As casas são grandes.', en: 'The houses are big.',
    tokens: [{ w: 'o', t: 'as', gloss: 'the' }, { w: 'casa', t: 'casas', gloss: 'houses' }, { w: 'ser', t: 'são', gloss: 'are' }, { w: 'grande', t: 'grandes', gloss: 'big' }],
  },
  {
    id: 's2-cafes', pt: 'Os cafés são bons.', en: 'The coffees are good.',
    tokens: [{ w: 'o', t: 'os', gloss: 'the' }, { w: 'cafe', t: 'cafés', gloss: 'coffees' }, { w: 'ser', t: 'são', gloss: 'are' }, { w: 'bom', t: 'bons', gloss: 'good' }],
  },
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
  title: 'Ser, who, o and a',
  anchor: 's2-anchor',
  stops: [
    {
      id: '2.1', title: 'Ser: I am', adds: 'verb', anchor: 's2-ingles',
      focus: ['eu', 'ser', 'ingles'], swaps: ['s2-londres', 's2-tu'], build: ['s2-ingles'],
      ideas: [
        {
          title: 'Two ways to say "to be"',
          text: [
            'English has one verb "to be". Portuguese has two, and this unit starts with the first.',
            '"I am good" can be either one, and they mean different things:',
          ],
          visual: 'serEstar',
          after: [
            'Ser is for what something is: who you are, where you are from, what something is like for good.',
            'Estar is for how something is right now: tired, at home, hot today. You will learn estar in Unit 3, and stop 3.2 compares the two.',
          ],
        },
        {
          title: 'Ser: "I am"',
          text: [
            'Eu sou means "I am". Sou inglês: I am English. Sou de Londres: I am from London.',
            'As with every verb, you can leave out eu: sou inglês is enough.',
          ],
        },
      ],
      points: ['Eu sou (I am): sou inglês, sou de Londres.', 'Use ser for who you are and where you are from.'],
    },
    {
      id: '2.2', title: 'Ser: is and are', adds: 'verb', anchor: 's2-anchor',
      focus: ['cafe', 'ser', 'bom'], swaps: ['s2-casa', 's2-ana', 's2-tu', 's2-nos', 's2-eles-lisboa'], build: ['s2-casa'],
      ideas: [
        {
          title: 'Where does é come from?',
          text: [
            'Like every verb, ser changes for each person. But ser is irregular, so its forms look nothing like "ser":',
          ],
          visual: 'serForms',
          after: [
            'É is "he, she or it is". So o café é bom is "the coffee is good": é is ser.',
            'São is "they are". Os cafés são bons: the coffees are good.',
          ],
        },
        {
          title: 'Ser is a rule-breaker',
          text: [
            'Ser is the first of the irregular verbs from stop 0.3, and the most used verb in Portuguese.',
            'The other big rule-breakers, ter (to have), ir (to go) and fazer (to do), come in Unit 4. Every one is on the verb cheat sheets.',
          ],
        },
      ],
      points: ['eu sou · tu és · ele / ela é · nós somos · eles / elas são', 'Ser says what something is.'],
    },
    {
      id: '2.3', title: 'Who: eu, tu, ele, ela, nós, eles, elas', adds: 'pronoun', anchor: 's2-tu',
      focus: ['tu', 'ele', 'ela', 'nos', 'eles', 'elas'], swaps: ['s2-ele', 's2-ela', 's2-nos', 's2-eles-lisboa', 's2-elas'], build: ['s2-ela'],
      review: ['eu'],
      points: [
        'eu (I) · tu (you, to a friend) · ele (he) · ela (she) · nós (we) · eles (they, men or mixed) · elas (they, all women)',
        'Você is a polite "you" and uses the ele / ela form: você é… More in stop 2.7.',
        'Names often take o or a in Portugal: o Maxwell, a Ana.',
      ],
    },
    {
      id: '2.4', title: 'Me and te', adds: 'pronoun', anchor: 's2-chamo-tu',
      focus: ['me', 'te'], swaps: ['s1-como', 's2-como-se'], build: ['s2-chamo-tu'],
      ideas: [
        {
          title: 'I and me, you and te',
          text: [
            'Eu and tu do the action. Me and te are who it happens to: "me" and "you", or "myself" and "yourself".',
            'With chamar-se (to be called, literally "to call oneself") you always need one:',
          ],
          visual: 'meTe',
          after: [
            'After a plain verb they hang on with a hyphen: chamo-me. After a question word or não, they jump in front: como te chamas?',
            'More of these little words (o, a, lhe) come in Units 4 and 7.',
          ],
        },
      ],
      points: [
        'Me and te are "me" and "you": chamo-me, como te chamas?',
        'Chamo-me Ana. E tu? The E has a capital because it starts a new sentence after the full stop.',
      ],
    },
    {
      id: '2.5', title: 'O, a, um, uma', adds: 'little', anchor: 's2-uma-sopa',
      focus: ['um', 'sopa', 'pao'], swaps: ['s2-ana', 's2-casa'], build: ['s2-uma-sopa'],
      points: [
        'Every noun is o (masculine) or a (feminine). Learn it with its article: o café, a casa.',
        'Um / uma mean "a" (and "one").',
        'Most words ending in -o are o, most ending in -a are a. A few break the rule: o dia.',
      ],
    },
    {
      id: '2.6', title: 'More than one', adds: 'noun', anchor: 's2-paes',
      focus: ['o', 'pao', 'ser', 'bom'], swaps: ['s2-casas', 's2-cafes', 's2-nos'], build: ['s2-paes', 's2-casas'],
      ideas: [
        {
          title: 'More than one: -s, os and as, and são',
          text: [
            'For more than one, three things change: the noun adds -s, o and a become os and as, and é becomes são.',
            'The describing word adds -s too, so everything matches:',
          ],
          visual: 'plural',
          after: ['Words ending in -ão change more: pão becomes pães. You will meet the others as they come.'],
        },
      ],
      points: ['Add -s for the plural, and the article changes too: os, as.', 'É (is) becomes são (are): o café é bom, os cafés são bons.'],
    },
    {
      id: '2.7', title: 'Being polite: o senhor, a senhora', adds: 'noun', anchor: 's2-senhor',
      focus: ['senhor'], swaps: ['s2-como-se'], build: ['s2-senhor'],
      points: [
        'Use tu with friends and family.',
        'With strangers and older people, use o senhor / a senhora (or você) with the ele / ela form of the verb: o senhor é…',
      ],
    },
  ],
};
