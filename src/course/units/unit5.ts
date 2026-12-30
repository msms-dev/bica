// Unit 5 · Describing things: adjectives match their noun.
import type { Sentence, Unit } from '../types.ts';

export const sentences5: Sentence[] = [
  {
    id: 's5-anchor', pt: 'As maçãs vermelhas são muito boas.', en: 'The red apples are very good.',
    tokens: [
      { w: 'o', t: 'as', gloss: 'the' }, { w: 'maca', t: 'maçãs', gloss: 'apples' }, { w: 'vermelho', t: 'vermelhas', gloss: 'red' },
      { w: 'ser', t: 'são', gloss: 'are' }, { w: 'muito', gloss: 'very' }, { w: 'bom', t: 'boas', gloss: 'good' },
    ],
  },
  {
    id: 's5-tomates', pt: 'Os tomates estão maduros.', en: 'The tomatoes are ripe.',
    tokens: [{ w: 'o', t: 'os', gloss: 'the' }, { w: 'tomate', t: 'tomates', gloss: 'tomatoes' }, { w: 'estar', t: 'estão', gloss: 'are' }, { w: 'maduro', t: 'maduros', gloss: 'ripe' }],
  },
  {
    id: 's5-sopa-quente', pt: 'Quero uma sopa quente.', en: "I'd like a hot soup.",
    tokens: [{ w: 'querer', t: 'quero', gloss: 'I want' }, { w: 'um', t: 'uma', gloss: 'a' }, { w: 'sopa', gloss: 'soup' }, { w: 'quente', gloss: 'hot' }],
  },
  {
    id: 's5-esta-sopa', pt: 'Esta sopa está muito boa.', en: 'This soup is very good.',
    tokens: [{ w: 'este', t: 'esta', gloss: 'this' }, { w: 'sopa', gloss: 'soup' }, { w: 'estar', t: 'está', gloss: 'is' }, { w: 'muito', gloss: 'very' }, { w: 'bom', t: 'boa', gloss: 'good' }],
  },
  {
    id: 's5-bolo', pt: 'Este bolo é delicioso.', en: 'This cake is delicious.',
    tokens: [{ w: 'este', gloss: 'this' }, { w: 'bolo', gloss: 'cake' }, { w: 'ser', t: 'é', gloss: 'is' }, { w: 'delicioso', gloss: 'delicious' }],
  },
  {
    id: 's5-casa-antiga', pt: 'Aquela casa é antiga.', en: 'That house is old.',
    tokens: [{ w: 'aquele', t: 'aquela', gloss: 'that' }, { w: 'casa', gloss: 'house' }, { w: 'ser', t: 'é', gloss: 'is' }, { w: 'antigo', t: 'antiga', gloss: 'old' }],
  },
  {
    id: 's5-vinho-branco', pt: 'Este vinho branco é bom.', en: 'This white wine is good.',
    tokens: [{ w: 'este', gloss: 'this' }, { w: 'vinho', gloss: 'wine' }, { w: 'branco', gloss: 'white' }, { w: 'ser', t: 'é', gloss: 'is' }, { w: 'bom', gloss: 'good' }],
  },
  {
    id: 's5-vinho-tinto', pt: 'Um vinho tinto, por favor.', en: 'A red wine, please.',
    tokens: [{ w: 'um', gloss: 'a' }, { w: 'vinho', gloss: 'wine' }, { w: 'tinto', gloss: 'red' }, { w: 'por', gloss: 'for' }, { w: 'favor', gloss: 'favour' }],
  },
  {
    id: 's5-casa-pequena', pt: 'A casa é pequena, mas é nova.', en: "The house is small, but it's new.",
    tokens: [
      { w: 'o', t: 'a', gloss: 'the' }, { w: 'casa', gloss: 'house' }, { w: 'ser', t: 'é', gloss: 'is' }, { w: 'pequeno', t: 'pequena', gloss: 'small' },
      { w: 'mas', gloss: 'but' }, { w: 'ser', t: 'é', gloss: 'is' }, { w: 'novo', t: 'nova', gloss: 'new' },
    ],
  },
];

export const unit5: Unit = {
  id: 5,
  section: 'Building sentences',
  title: 'Describing things',
  anchor: 's5-anchor',
  stops: [
    {
      id: '5.1', title: 'Red apple, red apples', adds: 'adjective', anchor: 's5-anchor',
      focus: ['maca', 'vermelho', 'bom'], swaps: ['s5-tomates', 's5-vinho-tinto'], build: ['s5-anchor'],
      ideas: [
        {
          title: 'Back to endings that match',
          text: [
            'You met this in stop 0.4: an adjective changes its ending to match its noun.',
            'Now with all four forms, and with more words. The pattern is the same every time:',
          ],
          visual: 'agreement',
          after: ['Vermelho (red) works the same: tomate vermelho, maçã vermelha, tomates vermelhos, maçãs vermelhas.'],
        },
      ],
      points: [
        'An adjective takes the same ending as its noun: o bolo delicioso, a sopa deliciosa.',
        'In the plural both add -s: as maçãs vermelhas, os tomates maduros.',
      ],
    },
    {
      id: '5.2', title: "Words that don't change: grande, quente", adds: 'adjective', anchor: 's5-sopa-quente',
      focus: ['sopa', 'quente'], swaps: ['s3-pao-quente'], build: ['s5-sopa-quente'],
      points: ['Words ending in -e (quente, grande, triste) are the same for o and a words.', 'Their plural just adds -s: quentes, grandes.'],
    },
    {
      id: '5.3', title: 'Very: muito', adds: 'little', anchor: 's5-esta-sopa',
      focus: ['muito', 'bom'], swaps: ['s5-anchor'], build: ['s5-esta-sopa'],
      points: [
        'Muito before an adjective means "very" and never changes: muito boa.',
        'Muito before a noun means "a lot of" and agrees: muitas maçãs.',
      ],
    },
    {
      id: '5.4', title: 'This and that', adds: 'little', anchor: 's5-bolo',
      focus: ['este', 'bolo', 'delicioso'], swaps: ['s5-casa-antiga', 's5-vinho-branco'], build: ['s5-casa-antiga'],
      points: [
        'Este = this (near me), esse = that (near you), aquele = that (over there).',
        'They agree too: esta sopa, estes bolos, aquela casa.',
      ],
    },
    {
      id: '5.5', title: 'Put it all together', adds: 'sentence', anchor: 's5-casa-pequena',
      focus: [], swaps: [], build: ['s5-casa-pequena', 's5-tomates', 's5-vinho-tinto'],
      points: ['Wine is the exception to remember: vinho tinto for red wine, vermelho for everything else.'],
    },
  ],
};
