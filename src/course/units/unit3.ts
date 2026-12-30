// Unit 3 · Ser e estar.
import type { Sentence, Unit } from '../types.ts';

export const sentences3: Sentence[] = [
  {
    id: 's3-anchor', pt: 'A sopa está quente.', en: 'The soup is hot.',
    tokens: [{ w: 'o', t: 'a', gloss: 'the' }, { w: 'sopa', gloss: 'soup' }, { w: 'estar', t: 'está', gloss: 'is (now)' }, { w: 'quente', gloss: 'hot' }],
  },
  {
    id: 's3-cafe-frio', pt: 'O café está frio.', en: 'The coffee is cold.',
    tokens: [{ w: 'o', gloss: 'the' }, { w: 'cafe', gloss: 'coffee' }, { w: 'estar', t: 'está', gloss: 'is (now)' }, { w: 'frio', gloss: 'cold' }],
  },
  {
    id: 's3-cansado', pt: 'Estou cansado.', en: "I'm tired.",
    tokens: [{ w: 'estar', t: 'estou', gloss: 'I am' }, { w: 'cansado', gloss: 'tired' }],
  },
  {
    id: 's3-estou-bem', pt: 'Estou bem, obrigado.', en: "I'm fine, thanks.",
    tokens: [{ w: 'estar', t: 'estou', gloss: 'I am' }, { w: 'bem', gloss: 'well' }, { w: 'obrigado', gloss: 'thanks' }],
  },
  {
    id: 's3-tudo-bem', pt: 'Está tudo bem?', en: 'Is everything OK?',
    tokens: [{ w: 'estar', t: 'está', gloss: 'is' }, { w: 'tudo', gloss: 'everything' }, { w: 'bem', gloss: 'well' }],
  },
  {
    id: 's3-ana-triste', pt: 'A Ana é simpática, mas hoje está triste.', en: "Ana is nice, but today she's sad.",
    tokens: [
      { w: 'o', t: 'a', gloss: '(the)' }, { w: 'ana', gloss: 'Ana' }, { w: 'ser', t: 'é', gloss: 'is' },
      { w: 'simpatico', t: 'simpática', gloss: 'nice' }, { w: 'mas', gloss: 'but' }, { w: 'hoje', gloss: 'today' },
      { w: 'estar', t: 'está', gloss: 'is (now)' }, { w: 'triste', gloss: 'sad' },
    ],
  },
  {
    id: 's3-pao-bom', pt: 'O pão é bom.', en: 'The bread is good.',
    tokens: [{ w: 'o', gloss: 'the' }, { w: 'pao', gloss: 'bread' }, { w: 'ser', t: 'é', gloss: 'is' }, { w: 'bom', gloss: 'good' }],
  },
  {
    id: 's3-pao-quente', pt: 'O pão está quente.', en: 'The bread is hot. (right now)',
    tokens: [{ w: 'o', gloss: 'the' }, { w: 'pao', gloss: 'bread' }, { w: 'estar', t: 'está', gloss: 'is (now)' }, { w: 'quente', gloss: 'hot' }],
  },
  {
    id: 's3-pedro-casa', pt: 'O Pedro está em casa.', en: 'Pedro is at home.',
    tokens: [{ w: 'o', gloss: '(the)' }, { w: 'pedro', gloss: 'Pedro' }, { w: 'estar', t: 'está', gloss: 'is' }, { w: 'em', gloss: 'at' }, { w: 'casa', gloss: 'home' }],
  },
  {
    id: 's3-onde-pao', pt: 'Onde está o pão?', en: 'Where is the bread?',
    tokens: [{ w: 'onde', gloss: 'where' }, { w: 'estar', t: 'está', gloss: 'is' }, { w: 'o', gloss: 'the' }, { w: 'pao', gloss: 'bread' }],
  },
  {
    id: 's3-estamos-lisboa', pt: 'Nós estamos em Lisboa.', en: "We're in Lisbon.",
    tokens: [{ w: 'nos', gloss: 'we' }, { w: 'estar', t: 'estamos', gloss: 'are' }, { w: 'em', gloss: 'in' }, { w: 'lisboa', gloss: 'Lisbon' }],
  },
];

export const unit3: Unit = {
  id: 3,
  section: 'Foundations',
  title: 'Two ways to say "is"',
  anchor: 's3-anchor',
  stops: [
    {
      id: '3.1', title: 'Estar: how it is now', adds: 'verb', anchor: 's3-anchor',
      focus: ['sopa', 'estar', 'quente'], swaps: ['s3-cafe-frio', 's3-cansado'], build: ['s3-anchor'],
      points: ['eu estou · tu estás · ele / ela está · nós estamos · eles / elas estão', 'Estar says how something is right now.'],
    },
    {
      id: '3.2', title: 'Ser or estar?', adds: 'verb', anchor: 's3-ana-triste',
      focus: ['ser', 'estar'], swaps: ['s3-pao-bom', 's3-pao-quente'], build: ['s3-pao-bom', 's3-pao-quente'],
      points: [
        'Ser is what something is: its nature, who someone is, where they are from.',
        'Estar is how or where it is right now, and it can change.',
      ],
    },
    {
      id: '3.3', title: 'Where things are', adds: 'little', anchor: 's3-pedro-casa',
      focus: ['estar', 'em', 'casa'], swaps: ['s3-onde-pao', 's3-estamos-lisboa'], build: ['s3-onde-pao'],
      points: ['Where something or someone is uses estar: o Pedro está em casa.', 'Em means "in" or "at".'],
    },
    {
      id: '3.4', title: 'How are you?', adds: 'little', anchor: 's3-tudo-bem',
      focus: ['tudo', 'bem'], swaps: ['s3-estou-bem', 's3-cansado'], build: ['s3-estou-bem'],
      ideas: [
        {
          title: 'Bom or bem?',
          text: [
            'Both translate as "good", but they do different jobs.',
            'Bom (boa for feminine words) describes a thing or a person: o café é bom, boa tarde. It is an adjective.',
            'Bem describes how something is going or done: estou bem (I am fine), está tudo bem (all good), falas bem (you speak well). It never changes its ending.',
          ],
          visual: 'bomBem',
          after: ['Quick test: if you could say "well" in English, it is bem. If it is "a good something", it is bom or boa.'],
        },
      ],
      points: [
        'Está tudo bem? is the everyday "How are things?".',
        'Reply: (Está) tudo bem, or estou bem, obrigado / obrigada.',
        'Bem (well, fine) is for how things are. Bom / boa (good) is for a thing.',
      ],
    },
    {
      id: '3.5', title: 'Put it all together', adds: 'sentence', anchor: 's3-anchor',
      focus: [], swaps: [], build: ['s3-anchor', 's3-pedro-casa', 's3-cansado'],
      points: ['Thing + está + how it is. You can now describe things around you.'],
    },
  ],
};
