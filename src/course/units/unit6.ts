// Unit 6 · Little function words: no, na, do, da.
import type { Sentence, Unit } from '../types.ts';

export const sentences6: Sentence[] = [
  {
    id: 's6-anchor', pt: 'O pão está na mesa da cozinha.', en: 'The bread is on the kitchen table.',
    tokens: [
      { w: 'o', gloss: 'the' }, { w: 'pao', gloss: 'bread' }, { w: 'estar', t: 'está', gloss: 'is' }, { w: 'na', gloss: 'on the' },
      { w: 'mesa', gloss: 'table' }, { w: 'da', gloss: 'of the' }, { w: 'cozinha', gloss: 'kitchen' },
    ],
  },
  {
    id: 's6-porto', pt: 'Moro no Porto.', en: 'I live in Porto.',
    tokens: [{ w: 'morar', t: 'moro', gloss: 'I live' }, { w: 'no', gloss: 'in the' }, { w: 'porto', gloss: 'Porto' }],
  },
  {
    id: 's6-cafe-mesa', pt: 'O café está na mesa.', en: 'The coffee is on the table.',
    tokens: [{ w: 'o', gloss: 'the' }, { w: 'cafe', gloss: 'coffee' }, { w: 'estar', t: 'está', gloss: 'is' }, { w: 'na', gloss: 'on the' }, { w: 'mesa', gloss: 'table' }],
  },
  {
    id: 's6-mercado', pt: 'Vou ao mercado.', en: "I'm going to the market.",
    tokens: [{ w: 'ir', t: 'vou', gloss: 'I go' }, { w: 'ao', gloss: 'to the' }, { w: 'mercado', gloss: 'market' }],
  },
  {
    id: 's6-praia', pt: 'Vou à praia.', en: "I'm going to the beach.",
    tokens: [{ w: 'ir', t: 'vou', gloss: 'I go' }, { w: 'aa', gloss: 'to the' }, { w: 'praia', gloss: 'beach' }],
  },
  {
    id: 's6-copo', pt: 'Queria um copo de água.', en: "I'd like a glass of water.",
    tokens: [{ w: 'querer', t: 'queria', gloss: "I'd like" }, { w: 'um', gloss: 'a' }, { w: 'copo', gloss: 'glass' }, { w: 'de', gloss: 'of' }, { w: 'agua', gloss: 'water' }],
  },
  {
    id: 's6-presente', pt: 'Este presente é para ti.', en: 'This present is for you.',
    tokens: [{ w: 'este', gloss: 'this' }, { w: 'presente', gloss: 'present' }, { w: 'ser', t: 'é', gloss: 'is' }, { w: 'para', gloss: 'for' }, { w: 'ti', gloss: 'you' }],
  },
  {
    id: 's6-irmao', pt: 'O meu irmão trabalha num restaurante.', en: 'My brother works in a restaurant.',
    tokens: [
      { w: 'o', gloss: '(the)' }, { w: 'meu', gloss: 'my' }, { w: 'irmao', gloss: 'brother' }, { w: 'trabalhar', t: 'trabalha', gloss: 'works' },
      { w: 'num', gloss: 'in a' }, { w: 'restaurante', gloss: 'restaurant' },
    ],
  },
  {
    id: 's6-minha-casa', pt: 'A minha casa é perto da praia.', en: 'My house is near the beach.',
    tokens: [
      { w: 'o', t: 'a', gloss: '(the)' }, { w: 'meu', t: 'minha', gloss: 'my' }, { w: 'casa', gloss: 'house' }, { w: 'ser', t: 'é', gloss: 'is' },
      { w: 'perto', gloss: 'near' }, { w: 'da', gloss: 'of the' }, { w: 'praia', gloss: 'beach' },
    ],
  },
];

export const unit6: Unit = {
  id: 6,
  section: 'Building sentences',
  title: 'In the, of the, to the',
  anchor: 's6-anchor',
  stops: [
    {
      id: '6.1', title: 'In the: no, na', adds: 'little', anchor: 's6-porto',
      focus: ['no', 'porto'], swaps: ['s6-cafe-mesa'], build: ['s6-porto'],
      points: ['em + o = no · em + a = na · em + os = nos · em + as = nas', 'em + um = num · em + uma = numa'],
    },
    {
      id: '6.2', title: 'Of the: do, da', adds: 'little', anchor: 's6-anchor',
      focus: ['na', 'mesa', 'da', 'cozinha'], swaps: ['s6-minha-casa'], build: ['s6-anchor'],
      points: ['de + o = do · de + a = da · de + os = dos · de + as = das', 'A mesa da cozinha is "the kitchen table", literally "the table of the kitchen".'],
    },
    {
      id: '6.3', title: 'To the: ao, à', adds: 'little', anchor: 's6-mercado',
      focus: ['ir', 'ao', 'mercado'], swaps: ['s6-praia'], build: ['s6-mercado'],
      points: ['a + o = ao · a + a = à', 'ir: vou · vais · vai · vamos · vão'],
    },
    {
      id: '6.4', title: 'For and from: para, de', adds: 'little', anchor: 's6-presente',
      focus: ['para', 'ti'], swaps: ['s6-copo'], build: ['s6-copo'],
      points: ['Para means "for" or "to". After para, tu becomes ti: para ti.', 'De joins two nouns: um copo de água, a glass of water.'],
    },
    {
      id: '6.5', title: 'My: o meu, a minha', adds: 'little', anchor: 's6-irmao',
      focus: ['meu', 'irmao', 'num'], swaps: ['s6-minha-casa'], build: ['s6-irmao'],
      points: [
        'In Portugal, "my" usually takes the article: o meu irmão, a minha casa.',
        'meu / minha (my) · teu / tua (your, to a friend)',
      ],
    },
    {
      id: '6.6', title: 'Put it all together', adds: 'sentence', anchor: 's6-anchor',
      focus: [], swaps: [], build: ['s6-anchor', 's6-praia', 's6-minha-casa'],
      points: ['Little function words join up with the article after them. Listen for no, na, do, da, ao and à.'],
    },
  ],
};
