// Unit 4 · Everyday verbs.
import type { Sentence, Unit } from '../types.ts';

export const sentences4: Sentence[] = [
  {
    id: 's4-aprendo', pt: 'Aprendo português.', en: "I'm learning Portuguese.",
    tokens: [{ w: 'aprender', t: 'aprendo', gloss: 'I learn' }, { w: 'portugues', gloss: 'Portuguese' }],
  },
  {
    id: 's4-partimos', pt: 'Partimos amanhã.', en: 'We leave tomorrow.',
    tokens: [{ w: 'partir', t: 'partimos', gloss: 'we leave' }, { w: 'amanha', gloss: 'tomorrow' }],
  },
  {
    id: 's4-abro', pt: 'Abro a porta.', en: 'I open the door.',
    tokens: [{ w: 'abrir', t: 'abro', gloss: 'I open' }, { w: 'o', t: 'a', gloss: 'the' }, { w: 'porta', gloss: 'door' }],
  },
  {
    id: 's4-decide', pt: 'Ela decide hoje.', en: 'She decides today.',
    tokens: [{ w: 'ela', gloss: 'she' }, { w: 'decidir', t: 'decide', gloss: 'decides' }, { w: 'hoje', gloss: 'today' }],
  },
  {
    id: 's4-tem-casa', pt: 'Ela tem uma casa grande.', en: 'She has a big house.',
    tokens: [{ w: 'ela', gloss: 'she' }, { w: 'ter', t: 'tem', gloss: 'has' }, { w: 'um', t: 'uma', gloss: 'a' }, { w: 'casa', gloss: 'house' }, { w: 'grande', gloss: 'big' }],
  },
  {
    id: 's4-temos-tempo', pt: 'Temos tempo.', en: 'We have time.',
    tokens: [{ w: 'ter', t: 'temos', gloss: 'we have' }, { w: 'tempo', gloss: 'time' }],
  },
  {
    id: 's4-vou-lisboa', pt: 'Vou a Lisboa.', en: "I'm going to Lisbon.",
    tokens: [{ w: 'ir', t: 'vou', gloss: 'I go' }, { w: 'a-prep', gloss: 'to' }, { w: 'lisboa', gloss: 'Lisbon' }],
  },
  {
    id: 's4-vais-mercado', pt: 'Vais ao mercado?', en: 'Are you going to the market?',
    tokens: [{ w: 'ir', t: 'vais', gloss: 'you go' }, { w: 'ao', gloss: 'to the' }, { w: 'mercado', gloss: 'market' }],
  },
  { id: 's4-vamos', pt: 'Vamos!', en: "Let's go!", tokens: [{ w: 'ir', t: 'vamos', gloss: "let's go" }] },
  {
    id: 's4-que-fazes', pt: 'O que fazes?', en: 'What do you do?',
    tokens: [{ w: 'o', gloss: '(the)' }, { w: 'que', gloss: 'what' }, { w: 'fazer', t: 'fazes', gloss: 'you do' }],
  },
  {
    id: 's4-faz-frio', pt: 'Faz frio.', en: "It's cold.",
    tokens: [{ w: 'fazer', t: 'faz', gloss: 'it makes' }, { w: 'frio', gloss: 'cold' }],
  },
  {
    id: 's4-da-presente', pt: 'Ele dá um presente.', en: 'He gives a present.',
    tokens: [{ w: 'ele', gloss: 'he' }, { w: 'dar', t: 'dá', gloss: 'gives' }, { w: 'um', gloss: 'a' }, { w: 'presente', gloss: 'present' }],
  },
  {
    id: 's4-dou-cafe', pt: 'Dou um café ao Pedro.', en: 'I give Pedro a coffee.',
    tokens: [{ w: 'dar', t: 'dou', gloss: 'I give' }, { w: 'um', gloss: 'a' }, { w: 'cafe', gloss: 'coffee' }, { w: 'ao', gloss: 'to (the)' }, { w: 'pedro', gloss: 'Pedro' }],
  },
  {
    id: 's4-anchor', pt: 'Eu gosto de cozinhar peixe.', en: 'I like cooking fish.',
    tokens: [{ w: 'eu', gloss: 'I' }, { w: 'gostar', t: 'gosto', gloss: 'like' }, { w: 'de', gloss: '(of)' }, { w: 'cozinhar', gloss: 'to cook' }, { w: 'peixe', gloss: 'fish' }],
  },
  {
    id: 's4-moro', pt: 'Eu moro em Londres.', en: 'I live in London.',
    tokens: [{ w: 'eu', gloss: 'I' }, { w: 'morar', t: 'moro', gloss: 'live' }, { w: 'em', gloss: 'in' }, { w: 'londres', gloss: 'London' }],
  },
  {
    id: 's4-trabalha', pt: 'Ele trabalha em Lisboa.', en: 'He works in Lisbon.',
    tokens: [{ w: 'ele', gloss: 'he' }, { w: 'trabalhar', t: 'trabalha', gloss: 'works' }, { w: 'em', gloss: 'in' }, { w: 'lisboa', gloss: 'Lisbon' }],
  },
  {
    id: 's4-moras', pt: 'Onde moras?', en: 'Where do you live?',
    tokens: [{ w: 'onde', gloss: 'where' }, { w: 'morar', t: 'moras', gloss: 'you live' }],
  },
  {
    id: 's4-bebemos', pt: 'Bebemos vinho ao jantar.', en: 'We drink wine with dinner.',
    tokens: [{ w: 'beber', t: 'bebemos', gloss: 'we drink' }, { w: 'vinho', gloss: 'wine' }, { w: 'ao', gloss: 'at the' }, { w: 'jantar', gloss: 'dinner' }],
  },
  {
    id: 's4-comes', pt: 'Comes peixe?', en: 'Do you eat fish?',
    tokens: [{ w: 'comer', t: 'comes', gloss: 'you eat' }, { w: 'peixe', gloss: 'fish' }],
  },
  {
    id: 's4-fome', pt: 'Tens fome?', en: 'Are you hungry?',
    tokens: [{ w: 'ter', t: 'tens', gloss: 'you have' }, { w: 'fome', gloss: 'hunger' }],
  },
  {
    id: 's4-tenho-fome', pt: 'Tenho fome.', en: "I'm hungry.",
    tokens: [{ w: 'ter', t: 'tenho', gloss: 'I have' }, { w: 'fome', gloss: 'hunger' }],
  },
  {
    id: 's4-faco', pt: 'Faço o jantar.', en: 'I make dinner.',
    tokens: [{ w: 'fazer', t: 'faço', gloss: 'I make' }, { w: 'o', gloss: 'the' }, { w: 'jantar', gloss: 'dinner' }],
  },
  {
    id: 's4-da-me', pt: 'Dá-me o pão, por favor.', en: 'Pass me the bread, please.',
    tokens: [
      { w: 'dar', t: 'dá', gloss: 'give' }, { w: 'me', gloss: 'me', hyphen: true }, { w: 'o', gloss: 'the' },
      { w: 'pao', gloss: 'bread' }, { w: 'por', gloss: 'for' }, { w: 'favor', gloss: 'favour' },
    ],
  },
  {
    id: 's4-senhor-quer', pt: 'O senhor quer um café?', en: 'Would you like a coffee? (polite)', formal: true,
    tokens: [{ w: 'o', gloss: 'the' }, { w: 'senhor', gloss: 'you (sir)' }, { w: 'querer', t: 'quer', gloss: 'want' }, { w: 'um', gloss: 'a' }, { w: 'cafe', gloss: 'coffee' }],
  },
];

export const unit4: Unit = {
  id: 4,
  section: 'Building sentences',
  title: 'Everyday verbs',
  anchor: 's4-anchor',
  stops: [
    {
      id: '4.1', title: '-ar verbs', adds: 'verb', anchor: 's4-moro',
      focus: ['morar', 'em'], swaps: ['s4-trabalha', 's4-moras'], build: ['s4-moro'],
      points: ['morar: moro · moras · mora · moramos · moram', 'Most verbs end in -ar and follow this pattern (stop 0.3).'],
    },
    {
      id: '4.2', title: '-er verbs', adds: 'verb', anchor: 's4-bebemos',
      focus: ['beber', 'vinho'], swaps: ['s4-comes', 's4-aprendo'], build: ['s4-comes'],
      points: [
        'beber: bebo · bebes · bebe · bebemos · bebem',
        'Ao jantar is "with dinner": a + o join up into ao. Unit 6 covers these.',
      ],
    },
    {
      id: '4.3', title: '-ir verbs', adds: 'verb', anchor: 's4-partimos',
      focus: ['partir', 'abrir', 'decidir'], swaps: ['s4-abro', 's4-decide'], build: ['s4-partimos'],
      ideas: [
        {
          title: '-ir verbs: almost twins of -er',
          text: ['The third family. Its endings match -er verbs except for one: nós.'],
          visual: 'familyEndings',
          after: ['comemos (we eat), but partimos (we leave). That one ending is the only difference.'],
        },
      ],
      points: ['partir: parto · partes · parte · partimos · partem', 'abrir (to open) and decidir (to decide) work the same way.'],
    },
    {
      id: '4.4', title: 'Ter: to have', adds: 'verb', anchor: 's4-fome',
      focus: ['ter', 'fome'], swaps: ['s4-tenho-fome', 's4-tem-casa', 's4-temos-tempo'], build: ['s4-tenho-fome'],
      ideas: [
        {
          title: 'The rule-breakers: ter, ir, fazer',
          text: [
            'The next three stops are the big irregular verbs you met in stop 0.3: ter (to have), ir (to go) and fazer (to do, to make). Then dar (to give).',
            'Ser has a partner, estar, because Portuguese splits "to be" in two. These verbs have no partner: ter is the only "to have", ir the only "to go", fazer the only "to do".',
            'So there is just one set of forms to learn for each, and you will use them every day.',
          ],
        },
      ],
      points: [
        'ter: tenho · tens · tem · temos · têm',
        'In Portuguese you "have hunger": tenho fome means "I\'m hungry".',
      ],
    },
    {
      id: '4.5', title: 'Ir: to go', adds: 'verb', anchor: 's4-vou-lisboa',
      focus: ['ir', 'lisboa'], swaps: ['s4-vais-mercado', 's4-vamos'], build: ['s4-vou-lisboa'],
      points: [
        'ir: vou · vais · vai · vamos · vão',
        'Vamos! on its own means "let\'s go!".',
        'Vou is also how you say "going to": vou comer (I\'m going to eat). That comes in Unit 8.',
      ],
      peeks: [{ text: 'Ao is a + o, "to the". All of these join-ups are in stop 6.3.', stop: '6.3' }],
    },
    {
      id: '4.6', title: 'Fazer: to do, to make', adds: 'verb', anchor: 's4-faco',
      focus: ['fazer', 'jantar'], swaps: ['s4-que-fazes', 's4-faz-frio'], build: ['s4-que-fazes'],
      points: [
        'fazer: faço · fazes · faz · fazemos · fazem',
        'Fazer is "to do" and "to make": faço o jantar (I make dinner).',
        'Weather uses fazer too: faz frio (it\'s cold), faz calor (it\'s hot).',
      ],
    },
    {
      id: '4.7', title: 'Dar: to give', adds: 'verb', anchor: 's4-da-presente',
      focus: ['dar', 'presente'], swaps: ['s4-dou-cafe'], build: ['s4-da-presente'],
      points: ['dar: dou · dás · dá · damos · dão', 'Next stop: dar with me, as in dá-me (give me).'],
    },
    {
      id: '4.8', title: 'Me after the verb', adds: 'pronoun', anchor: 's4-da-me',
      focus: ['dar', 'me'], swaps: ['s1-anchor'], build: ['s4-da-me'],
      points: ['Little pronouns hang after the verb with a hyphen: dá-me (give me), chamo-me.', 'Unit 7 shows when they jump in front.'],
    },
    {
      id: '4.9', title: 'Asking politely', adds: 'noun', anchor: 's4-senhor-quer',
      focus: ['senhor', 'querer'], swaps: ['s1-queria'], build: ['s4-senhor-quer'],
      points: ['With o senhor / a senhora, use the ele / ela form: o senhor quer…?'],
    },
    {
      id: '4.10', title: 'Put it all together', adds: 'sentence', anchor: 's4-anchor',
      focus: ['cozinhar', 'peixe'], swaps: [], build: ['s4-anchor', 's4-moro', 's4-faco'],
      points: ['After gosto de, the next verb stays in its dictionary form: gosto de cozinhar.'],
    },
  ],
};
