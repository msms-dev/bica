// Theme words. The course's own examples lean towards food. Picking another theme adds
// sentences in that theme to the matching stops, using only that stop's grammar.
import type { PackId, Sentence } from './types.ts';

export const PACK_NAMES: Record<PackId, string> = { food: 'Food', travel: 'Travel', work: 'Work', family: 'Family' };

export const packSentences: Sentence[] = [
  // Travel
  {
    id: 'tr-praias-quentes', pt: 'Gosto de praias quentes.', en: 'I like warm beaches.',
    tokens: [{ w: 'gostar', t: 'gosto', gloss: 'I like' }, { w: 'de', gloss: '(of)' }, { w: 'praia', t: 'praias', gloss: 'beaches' }, { w: 'quente', t: 'quentes', gloss: 'warm' }],
  },
  {
    id: 'tr-bilhete', pt: 'Queria um bilhete, por favor.', en: "I'd like a ticket, please.",
    tokens: [{ w: 'querer', t: 'queria', gloss: "I'd like" }, { w: 'um', gloss: 'a' }, { w: 'bilhete', gloss: 'ticket' }, { w: 'por', gloss: 'for' }, { w: 'favor', gloss: 'favour' }],
  },
  {
    id: 'tr-cidade', pt: 'A cidade é bonita.', en: 'The city is beautiful.',
    tokens: [{ w: 'o', t: 'a', gloss: 'the' }, { w: 'cidade', gloss: 'city' }, { w: 'ser', t: 'é', gloss: 'is' }, { w: 'bonito', t: 'bonita', gloss: 'beautiful' }],
  },
  {
    id: 'tr-hotel', pt: 'O hotel está em Lisboa.', en: 'The hotel is in Lisbon.',
    tokens: [{ w: 'o', gloss: 'the' }, { w: 'hotel', gloss: 'hotel' }, { w: 'estar', t: 'está', gloss: 'is' }, { w: 'em', gloss: 'in' }, { w: 'lisboa', gloss: 'Lisbon' }],
  },
  {
    id: 'tr-viajo', pt: 'Viajo muito.', en: 'I travel a lot.',
    tokens: [{ w: 'viajar', t: 'viajo', gloss: 'I travel' }, { w: 'muito', gloss: 'a lot' }],
  },
  {
    id: 'tr-praias-bonitas', pt: 'As praias são muito bonitas.', en: 'The beaches are very beautiful.',
    tokens: [{ w: 'o', t: 'as', gloss: 'the' }, { w: 'praia', t: 'praias', gloss: 'beaches' }, { w: 'ser', t: 'são', gloss: 'are' }, { w: 'muito', gloss: 'very' }, { w: 'bonito', t: 'bonitas', gloss: 'beautiful' }],
  },
  {
    id: 'tr-aeroporto', pt: 'Vou ao aeroporto.', en: "I'm going to the airport.",
    tokens: [{ w: 'ir', t: 'vou', gloss: 'I go' }, { w: 'ao', gloss: 'to the' }, { w: 'aeroporto', gloss: 'airport' }],
  },
  {
    id: 'tr-estacao', pt: 'Onde é a estação?', en: 'Where is the station?',
    tokens: [{ w: 'onde', gloss: 'where' }, { w: 'ser', t: 'é', gloss: 'is' }, { w: 'o', t: 'a', gloss: 'the' }, { w: 'estacao', gloss: 'station' }],
  },
  {
    id: 'tr-lisboa', pt: 'Amanhã vou a Lisboa.', en: "Tomorrow I'm going to Lisbon.",
    tokens: [{ w: 'amanha', gloss: 'tomorrow' }, { w: 'ir', t: 'vou', gloss: "I'm going" }, { w: 'a-prep', gloss: 'to' }, { w: 'lisboa', gloss: 'Lisbon' }],
  },
  {
    id: 'tr-porto', pt: 'No verão fui ao Porto.', en: 'In the summer I went to Porto.',
    tokens: [{ w: 'no', gloss: 'in the' }, { w: 'verao', gloss: 'summer' }, { w: 'ir', t: 'fui', gloss: 'I went' }, { w: 'ao', gloss: 'to the' }, { w: 'porto', gloss: 'Porto' }],
  },

  // Work
  {
    id: 'wk-reunioes', pt: 'Não gosto de reuniões longas.', en: "I don't like long meetings.",
    tokens: [{ w: 'nao', gloss: 'not' }, { w: 'gostar', t: 'gosto', gloss: 'I like' }, { w: 'de', gloss: '(of)' }, { w: 'reuniao', t: 'reuniões', gloss: 'meetings' }, { w: 'longo', t: 'longas', gloss: 'long' }],
  },
  {
    id: 'wk-professor', pt: 'Sou professor.', en: "I'm a teacher.",
    tokens: [{ w: 'ser', t: 'sou', gloss: 'I am' }, { w: 'professor', gloss: 'teacher' }],
  },
  {
    id: 'wk-escritorio', pt: 'O escritório é grande.', en: 'The office is big.',
    tokens: [{ w: 'o', gloss: 'the' }, { w: 'escritorio', gloss: 'office' }, { w: 'ser', t: 'é', gloss: 'is' }, { w: 'grande', gloss: 'big' }],
  },
  {
    id: 'wk-ocupado', pt: 'Estou ocupado.', en: "I'm busy.",
    tokens: [{ w: 'estar', t: 'estou', gloss: 'I am' }, { w: 'ocupado', gloss: 'busy' }],
  },
  {
    id: 'wk-trabalho-londres', pt: 'Trabalho em Londres.', en: 'I work in London.',
    tokens: [{ w: 'trabalhar', t: 'trabalho', gloss: 'I work' }, { w: 'em', gloss: 'in' }, { w: 'londres', gloss: 'London' }],
  },
  {
    id: 'wk-reuniao-dez', pt: 'Tenho uma reunião às dez.', en: 'I have a meeting at ten.',
    tokens: [{ w: 'ter', t: 'tenho', gloss: 'I have' }, { w: 'um', t: 'uma', gloss: 'a' }, { w: 'reuniao', gloss: 'meeting' }, { w: 'aas', gloss: 'at' }, { w: 'dez', gloss: 'ten' }],
  },
  {
    id: 'wk-email', pt: 'Este email é para ti.', en: 'This email is for you.',
    tokens: [{ w: 'este', gloss: 'this' }, { w: 'email', gloss: 'email' }, { w: 'ser', t: 'é', gloss: 'is' }, { w: 'para', gloss: 'for' }, { w: 'ti', gloss: 'you' }],
  },
  {
    id: 'wk-quando-reuniao', pt: 'Quando é a reunião?', en: 'When is the meeting?',
    tokens: [{ w: 'quando', gloss: 'when' }, { w: 'ser', t: 'é', gloss: 'is' }, { w: 'o', t: 'a', gloss: 'the' }, { w: 'reuniao', gloss: 'meeting' }],
  },
  {
    id: 'wk-colega', pt: 'Falei com o meu colega.', en: 'I spoke to my colleague.',
    tokens: [{ w: 'falar', t: 'falei', gloss: 'I spoke' }, { w: 'com', gloss: 'with' }, { w: 'o', gloss: '(the)' }, { w: 'meu', gloss: 'my' }, { w: 'colega', gloss: 'colleague' }],
  },

  // Family
  {
    id: 'fm-mae-cafe', pt: 'A minha mãe não gosta de café.', en: "My mother doesn't like coffee.",
    tokens: [
      { w: 'o', t: 'a', gloss: '(the)' }, { w: 'meu', t: 'minha', gloss: 'my' }, { w: 'mae', gloss: 'mother' }, { w: 'nao', gloss: 'not' },
      { w: 'gostar', t: 'gosta', gloss: 'likes' }, { w: 'de', gloss: '(of)' }, { w: 'cafe', gloss: 'coffee' },
    ],
  },
  {
    id: 'fm-irma', pt: 'Esta é a minha irmã.', en: 'This is my sister.',
    tokens: [{ w: 'este', t: 'esta', gloss: 'this' }, { w: 'ser', t: 'é', gloss: 'is' }, { w: 'o', t: 'a', gloss: '(the)' }, { w: 'meu', t: 'minha', gloss: 'my' }, { w: 'irmao', t: 'irmã', gloss: 'sister' }],
  },
  {
    id: 'fm-irmao-casa', pt: 'O meu irmão está em casa.', en: 'My brother is at home.',
    tokens: [{ w: 'o', gloss: '(the)' }, { w: 'meu', gloss: 'my' }, { w: 'irmao', gloss: 'brother' }, { w: 'estar', t: 'está', gloss: 'is' }, { w: 'em', gloss: 'at' }, { w: 'casa', gloss: 'home' }],
  },
  {
    id: 'fm-moramos', pt: 'Moramos em Londres.', en: 'We live in London.',
    tokens: [{ w: 'morar', t: 'moramos', gloss: 'we live' }, { w: 'em', gloss: 'in' }, { w: 'londres', gloss: 'London' }],
  },
  {
    id: 'fm-casa-antiga', pt: 'Esta casa é antiga.', en: 'This house is old.',
    tokens: [{ w: 'este', t: 'esta', gloss: 'this' }, { w: 'casa', gloss: 'house' }, { w: 'ser', t: 'é', gloss: 'is' }, { w: 'antigo', t: 'antiga', gloss: 'old' }],
  },
  {
    id: 'fm-familia', pt: 'A minha família é grande.', en: 'My family is big.',
    tokens: [{ w: 'o', t: 'a', gloss: '(the)' }, { w: 'meu', t: 'minha', gloss: 'my' }, { w: 'familia', gloss: 'family' }, { w: 'ser', t: 'é', gloss: 'is' }, { w: 'grande', gloss: 'big' }],
  },
  {
    id: 'fm-domingo', pt: 'No domingo vamos jantar com a família.', en: "On Sunday we're having dinner with the family.",
    tokens: [
      { w: 'no', gloss: 'on the' }, { w: 'domingo', gloss: 'Sunday' }, { w: 'ir', t: 'vamos', gloss: "we're going" },
      { w: 'jantar-v', gloss: 'to have dinner' }, { w: 'com', gloss: 'with' }, { w: 'o', t: 'a', gloss: 'the' }, { w: 'familia', gloss: 'family' },
    ],
  },
];

/** Stop id → extra sentences for each theme. */
export const PACK_STOPS: Record<Exclude<PackId, 'food'>, Record<string, string[]>> = {
  travel: {
    '0.8': ['tr-praias-quentes'], '1.4': ['tr-bilhete'], '2.2': ['tr-cidade'], '3.3': ['tr-hotel'], '4.1': ['tr-viajo'],
    '5.1': ['tr-praias-bonitas'], '6.3': ['tr-aeroporto'], '7.2': ['tr-estacao'], '8.1': ['tr-lisboa'], '9.3': ['tr-porto'],
  },
  work: {
    '0.7': ['wk-reunioes'], '2.1': ['wk-professor'], '2.2': ['wk-escritorio'], '3.1': ['wk-ocupado'], '4.1': ['wk-trabalho-londres'],
    '4.3': ['wk-reuniao-dez'], '6.4': ['wk-email'], '7.2': ['wk-quando-reuniao'], '9.1': ['wk-colega'],
  },
  family: {
    '0.7': ['fm-mae-cafe'], '2.1': ['fm-irma'], '3.3': ['fm-irmao-casa'], '4.1': ['fm-moramos'], '5.4': ['fm-casa-antiga'],
    '6.5': ['fm-familia'], '8.3': ['fm-domingo'],
  },
};

/** The theme sentences to add to a stop for the learner's chosen theme. */
export function packSwaps(stopId: string, pack: PackId | 'none'): string[] {
  if (pack === 'food' || pack === 'none') return [];
  return PACK_STOPS[pack][stopId] ?? [];
}
