// Unit 9 · The past (pretérito perfeito).
import type { Sentence, Unit } from '../types.ts';

export const sentences9: Sentence[] = [
  {
    id: 's9-anchor', pt: 'Ontem comi peixe grelhado no restaurante.', en: 'Yesterday I had grilled fish at the restaurant.',
    tokens: [
      { w: 'ontem', gloss: 'yesterday' }, { w: 'comer', t: 'comi', gloss: 'I ate' }, { w: 'peixe', gloss: 'fish' },
      { w: 'grelhado', gloss: 'grilled' }, { w: 'no', gloss: 'at the' }, { w: 'restaurante', gloss: 'restaurant' },
    ],
  },
  {
    id: 's9-falei', pt: 'Falei com a minha mãe.', en: 'I spoke to my mother.',
    tokens: [{ w: 'falar', t: 'falei', gloss: 'I spoke' }, { w: 'com', gloss: 'with' }, { w: 'o', t: 'a', gloss: '(the)' }, { w: 'meu', t: 'minha', gloss: 'my' }, { w: 'mae', gloss: 'mother' }],
  },
  {
    id: 's9-gostei', pt: 'Gostei muito do jantar.', en: 'I really enjoyed dinner.',
    tokens: [{ w: 'gostar', t: 'gostei', gloss: 'I liked' }, { w: 'muito', gloss: 'a lot' }, { w: 'do', gloss: 'of the' }, { w: 'jantar', gloss: 'dinner' }],
  },
  {
    id: 's9-fui', pt: 'Ontem fui ao mercado.', en: 'Yesterday I went to the market.',
    tokens: [{ w: 'ontem', gloss: 'yesterday' }, { w: 'ir', t: 'fui', gloss: 'I went' }, { w: 'ao', gloss: 'to the' }, { w: 'mercado', gloss: 'market' }],
  },
  {
    id: 's9-estive', pt: 'Estive em Lisboa no verão.', en: 'I was in Lisbon in the summer.',
    tokens: [{ w: 'estar', t: 'estive', gloss: 'I was' }, { w: 'em', gloss: 'in' }, { w: 'lisboa', gloss: 'Lisbon' }, { w: 'no', gloss: 'in the' }, { w: 'verao', gloss: 'summer' }],
  },
  {
    id: 's9-semana', pt: 'Na semana passada fiz um bolo.', en: 'Last week I made a cake.',
    tokens: [
      { w: 'na', gloss: 'in the' }, { w: 'semana', gloss: 'week' }, { w: 'passado', t: 'passada', gloss: 'last' },
      { w: 'fazer', t: 'fiz', gloss: 'I made' }, { w: 'um', gloss: 'a' }, { w: 'bolo', gloss: 'cake' },
    ],
  },
  {
    id: 's9-tive', pt: 'Tive muita fome.', en: 'I was really hungry.',
    tokens: [{ w: 'ter', t: 'tive', gloss: 'I had' }, { w: 'muito', t: 'muita', gloss: 'a lot of' }, { w: 'fome', gloss: 'hunger' }],
  },
  {
    id: 's9-ja-comeste', pt: 'Já comeste?', en: 'Have you eaten yet?',
    tokens: [{ w: 'ja', gloss: 'already' }, { w: 'comer', t: 'comeste', gloss: 'you ate' }],
  },
  {
    id: 's9-ainda-nao', pt: 'Ainda não.', en: 'Not yet.',
    tokens: [{ w: 'ainda', gloss: 'still' }, { w: 'nao', gloss: 'not' }],
  },
];

export const unit9: Unit = {
  id: 9,
  section: 'Moving in time',
  title: 'What you did',
  anchor: 's9-anchor',
  stops: [
    {
      id: '9.1', title: '-ar verbs in the past', adds: 'verb', anchor: 's9-falei',
      focus: ['falar', 'mae'], swaps: ['s9-gostei'], build: ['s9-falei'],
      points: ['falar: falei · falaste · falou · falámos · falaram', 'Gostei muito means "I really liked it".'],
    },
    {
      id: '9.2', title: '-er and -ir verbs in the past', adds: 'verb', anchor: 's9-anchor',
      focus: ['ontem', 'comer', 'grelhado'], swaps: ['s9-ja-comeste'], build: ['s9-anchor'],
      points: ['comer: comi · comeste · comeu · comemos · comeram', 'abrir: abri · abriste · abriu · abrimos · abriram'],
    },
    {
      id: '9.3', title: 'I went, I had, I did, I was', adds: 'verb', anchor: 's9-fui',
      focus: ['ir'], swaps: ['s9-estive', 's9-semana', 's9-tive'], build: ['s9-fui'],
      points: ['ir and ser share the same past: fui · foste · foi · fomos · foram.', 'ter → tive · fazer → fiz · estar → estive'],
    },
    {
      id: '9.4', title: 'Already and not yet', adds: 'little', anchor: 's9-ja-comeste',
      focus: ['ja', 'comer'], swaps: ['s9-ainda-nao'], build: ['s9-ainda-nao'],
      points: [
        'Portuguese uses this simple past where English says "have done": Já comeste? = Have you eaten yet?',
        'Ainda não = not yet.',
      ],
    },
    {
      id: '9.5', title: 'Put it all together', adds: 'sentence', anchor: 's9-semana',
      focus: [], swaps: [], build: ['s9-semana', 's9-estive', 's9-gostei'],
      points: ['Time word, past verb, the rest: na semana passada fiz um bolo.'],
    },
  ],
};
