// Unit 4 · Everyday verbs.
import type { Sentence, Unit } from '../types.ts';

export const sentences4: Sentence[] = [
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
    id: 's4-faco', pt: 'Faço o jantar.', en: "I'll make dinner.",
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
      points: ['morar: moro · moras · mora · moramos · moram', 'Most verbs end in -ar and all follow this pattern.'],
    },
    {
      id: '4.2', title: '-er and -ir verbs', adds: 'verb', anchor: 's4-bebemos',
      focus: ['beber', 'vinho'], swaps: ['s4-comes'], build: ['s4-comes'],
      points: [
        'beber: bebo · bebes · bebe · bebemos · bebem',
        '-ir verbs are almost the same, except nós: abrir → abrimos.',
        'Ao jantar is "with dinner": a + o join up into ao. Unit 6 covers these.',
      ],
    },
    {
      id: '4.3', title: 'Ter, querer, fazer', adds: 'verb', anchor: 's4-fome',
      focus: ['ter', 'fome'], swaps: ['s4-tenho-fome', 's4-faco'], build: ['s4-tenho-fome'],
      points: [
        'ter: tenho · tens · tem · temos · têm',
        'querer: quero · queres · quer · queremos · querem',
        'fazer: faço · fazes · faz · fazemos · fazem',
        'In Portuguese you "have hunger": tenho fome means "I\'m hungry".',
      ],
    },
    {
      id: '4.4', title: 'Me after the verb', adds: 'pronoun', anchor: 's4-da-me',
      focus: ['dar', 'me'], swaps: ['s1-anchor'], build: ['s4-da-me'],
      points: ['Little pronouns hang after the verb with a hyphen: dá-me (give me), chamo-me.', 'Unit 7 shows when they jump in front.'],
    },
    {
      id: '4.5', title: 'Asking politely', adds: 'noun', anchor: 's4-senhor-quer',
      focus: ['senhor', 'querer'], swaps: ['s1-queria'], build: ['s4-senhor-quer'],
      points: ['With o senhor / a senhora, use the ele / ela form: o senhor quer…?'],
    },
    {
      id: '4.6', title: 'Build the sentence', adds: 'sentence', anchor: 's4-anchor',
      focus: ['cozinhar', 'peixe'], swaps: [], build: ['s4-anchor', 's4-moro', 's4-faco'],
      points: ['After gosto de, the next verb stays in its dictionary form: gosto de cozinhar.'],
    },
  ],
};
