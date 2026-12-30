// Unit 7 · Asking questions, saying no.
import type { Sentence, Unit } from '../types.ts';

export const sentences7: Sentence[] = [
  {
    id: 's7-anchor', pt: 'Onde é que compras o peixe?', en: 'Where do you buy the fish?',
    tokens: [
      { w: 'onde', gloss: 'where' }, { w: 'ser', t: 'é', gloss: 'is (it)' }, { w: 'que', gloss: 'that' },
      { w: 'comprar', t: 'compras', gloss: 'you buy' }, { w: 'o', gloss: 'the' }, { w: 'peixe', gloss: 'fish' },
    ],
  },
  {
    id: 's7-queres-cafe', pt: 'Queres café?', en: 'Do you want coffee?',
    tokens: [{ w: 'querer', t: 'queres', gloss: 'you want' }, { w: 'cafe', gloss: 'coffee' }],
  },
  {
    id: 's7-o-que', pt: 'O que é isto?', en: "What's this?",
    tokens: [{ w: 'o', gloss: '(the)' }, { w: 'que', gloss: 'what' }, { w: 'ser', t: 'é', gloss: 'is' }, { w: 'isto', gloss: 'this' }],
  },
  { id: 's7-quem', pt: 'Quem é?', en: 'Who is it?', tokens: [{ w: 'quem', gloss: 'who' }, { w: 'ser', t: 'é', gloss: 'is' }] },
  {
    id: 's7-quando', pt: 'Quando é o jantar?', en: 'When is dinner?',
    tokens: [{ w: 'quando', gloss: 'when' }, { w: 'ser', t: 'é', gloss: 'is' }, { w: 'o', gloss: 'the' }, { w: 'jantar', gloss: 'dinner' }],
  },
  {
    id: 's7-quanto', pt: 'Quanto custa?', en: 'How much is it?',
    tokens: [{ w: 'quanto', gloss: 'how much' }, { w: 'custar', t: 'custa', gloss: 'costs' }],
  },
  {
    id: 's7-porque', pt: 'Porque é que não vens?', en: "Why aren't you coming?",
    tokens: [
      { w: 'porque', gloss: 'why' }, { w: 'ser', t: 'é', gloss: 'is (it)' }, { w: 'que', gloss: 'that' },
      { w: 'nao', gloss: 'not' }, { w: 'vir', t: 'vens', gloss: 'you come' },
    ],
  },
  {
    id: 's7-nada', pt: 'Não quero nada.', en: "I don't want anything.",
    tokens: [{ w: 'nao', gloss: 'not' }, { w: 'querer', t: 'quero', gloss: 'I want' }, { w: 'nada', gloss: 'nothing' }],
  },
  {
    id: 's7-nunca', pt: 'Nunca bebo leite.', en: 'I never drink milk.',
    tokens: [{ w: 'nunca', gloss: 'never' }, { w: 'beber', t: 'bebo', gloss: 'I drink' }, { w: 'leite', gloss: 'milk' }],
  },
  {
    id: 's7-ninguem', pt: 'Não está ninguém em casa.', en: "Nobody's home.",
    tokens: [{ w: 'nao', gloss: 'not' }, { w: 'estar', t: 'está', gloss: 'is' }, { w: 'ninguem', gloss: 'nobody' }, { w: 'em', gloss: 'at' }, { w: 'casa', gloss: 'home' }],
  },
  {
    id: 's7-lembro', pt: 'Não me lembro.', en: "I don't remember.",
    tokens: [{ w: 'nao', gloss: 'not' }, { w: 'me', gloss: 'myself' }, { w: 'lembrar-se', t: 'lembro', gloss: 'I remember' }],
  },
  {
    id: 's7-conheco', pt: 'Não te conheço.', en: "I don't know you.",
    tokens: [{ w: 'nao', gloss: 'not' }, { w: 'te', gloss: 'you' }, { w: 'conhecer', t: 'conheço', gloss: 'I know' }],
  },
];

export const unit7: Unit = {
  id: 7,
  section: 'Building sentences',
  title: 'Asking questions, saying no',
  anchor: 's7-anchor',
  stops: [
    {
      id: '7.1', title: 'Yes or no questions', adds: 'sentence', anchor: 's7-queres-cafe',
      focus: ['querer', 'cafe'], swaps: ['s1-nao-obrigado'], build: ['s7-queres-cafe'],
      points: ['A yes or no question is the same sentence with your voice going up: Queres café?', 'Answer with the verb: Quero! Or: Não, obrigado.'],
    },
    {
      id: '7.2', title: 'Question words again', adds: 'little', anchor: 's7-o-que',
      focus: ['que', 'isto'], swaps: ['s7-quem', 's7-quando', 's7-quanto'], build: ['s7-quanto'],
      points: ['o que (what) · quem (who) · onde (where) · quando (when) · como (how) · quanto (how much) · porquê (why)'],
    },
    {
      id: '7.3', title: 'The everyday way to ask: onde é que…?', adds: 'little', anchor: 's7-anchor',
      focus: ['onde', 'ser', 'que', 'comprar'], swaps: ['s7-porque'], build: ['s7-anchor'],
      points: [
        'People in Portugal often add é que after a question word: onde é que compras…?',
        'After é que, the rest of the sentence keeps its normal order.',
      ],
    },
    {
      id: '7.4', title: 'Never, nothing, nobody: não… nada', adds: 'little', anchor: 's7-nada',
      focus: ['nao', 'nada'], swaps: ['s7-nunca', 's7-ninguem'], build: ['s7-nunca'],
      points: [
        'After the verb, nada, ninguém and nunca keep não in front: não quero nada.',
        'Nunca can also come first, without não: nunca bebo leite.',
      ],
    },
    {
      id: '7.5', title: 'Não me lembro: where me goes', adds: 'pronoun', anchor: 's7-lembro',
      focus: ['me', 'lembrar-se'], swaps: ['s7-conheco', 's1-como'], build: ['s7-conheco'],
      points: [
        'After não and after question words, me, te and se move in front of the verb: não me lembro, como te chamas?',
        'Otherwise they stay after it, with a hyphen: lembro-me.',
      ],
    },
    {
      id: '7.6', title: 'Put it all together', adds: 'sentence', anchor: 's7-anchor',
      focus: [], swaps: [], build: ['s7-anchor', 's7-nada', 's7-quanto'],
      points: ['You can now ask and answer: where, what, who, when and how much.'],
    },
  ],
};
