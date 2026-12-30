// Unit 8 · Plans and right now.
import type { Sentence, Unit } from '../types.ts';

export const sentences8: Sentence[] = [
  {
    id: 's8-anchor', pt: 'Amanhã vou cozinhar bacalhau.', en: "Tomorrow I'm going to cook salt cod.",
    tokens: [{ w: 'amanha', gloss: 'tomorrow' }, { w: 'ir', t: 'vou', gloss: "I'm going" }, { w: 'cozinhar', gloss: 'to cook' }, { w: 'bacalhau', gloss: 'salt cod' }],
  },
  {
    id: 's8-vais', pt: 'Vais ao mercado amanhã?', en: 'Are you going to the market tomorrow?',
    tokens: [{ w: 'ir', t: 'vais', gloss: 'you go' }, { w: 'ao', gloss: 'to the' }, { w: 'mercado', gloss: 'market' }, { w: 'amanha', gloss: 'tomorrow' }],
  },
  {
    id: 's8-estou-a', pt: 'Estou a cozinhar o jantar.', en: "I'm cooking dinner.",
    tokens: [{ w: 'estar', t: 'estou', gloss: 'I am' }, { w: 'a-prep', gloss: '(-ing)' }, { w: 'cozinhar', gloss: 'cooking' }, { w: 'o', gloss: 'the' }, { w: 'jantar', gloss: 'dinner' }],
  },
  {
    id: 's8-o-que-fazer', pt: 'O que estás a fazer?', en: 'What are you doing?',
    tokens: [{ w: 'o', gloss: '(the)' }, { w: 'que', gloss: 'what' }, { w: 'estar', t: 'estás', gloss: 'you are' }, { w: 'a-prep', gloss: '(-ing)' }, { w: 'fazer', gloss: 'doing' }],
  },
  {
    id: 's8-agora', pt: 'Agora estou a trabalhar.', en: "I'm working right now.",
    tokens: [{ w: 'agora', gloss: 'now' }, { w: 'estar', t: 'estou', gloss: 'I am' }, { w: 'a-prep', gloss: '(-ing)' }, { w: 'trabalhar', gloss: 'working' }],
  },
  {
    id: 's8-sabado', pt: 'Vamos jantar fora no sábado.', en: "We're going out for dinner on Saturday.",
    tokens: [{ w: 'ir', t: 'vamos', gloss: "we're going" }, { w: 'jantar-v', gloss: 'to dine' }, { w: 'fora', gloss: 'out' }, { w: 'no', gloss: 'on the' }, { w: 'sabado', gloss: 'Saturday' }],
  },
  {
    id: 's8-domingo', pt: 'No domingo vou à praia.', en: "On Sunday I'm going to the beach.",
    tokens: [{ w: 'no', gloss: 'on the' }, { w: 'domingo', gloss: 'Sunday' }, { w: 'ir', t: 'vou', gloss: 'I go' }, { w: 'aa', gloss: 'to the' }, { w: 'praia', gloss: 'beach' }],
  },
  {
    id: 's8-que-horas', pt: 'Que horas são?', en: 'What time is it?',
    tokens: [{ w: 'que', gloss: 'what' }, { w: 'hora', t: 'horas', gloss: 'hours' }, { w: 'ser', t: 'são', gloss: 'are' }],
  },
  {
    id: 's8-tres-e-meia', pt: 'São três e meia.', en: "It's half past three.",
    tokens: [{ w: 'ser', t: 'são', gloss: 'it is' }, { w: 'tres', gloss: 'three' }, { w: 'e', gloss: 'and' }, { w: 'meio', t: 'meia', gloss: 'half' }],
  },
];

export const unit8: Unit = {
  id: 8,
  section: 'Moving in time',
  title: 'Plans and right now',
  anchor: 's8-anchor',
  stops: [
    {
      id: '8.1', title: 'Going to', adds: 'verb', anchor: 's8-anchor',
      focus: ['amanha', 'ir', 'cozinhar', 'bacalhau'], swaps: ['s8-vais'], build: ['s8-anchor'],
      points: ['ir + a verb in its dictionary form = "going to": vou cozinhar.', 'It is the everyday way to talk about the future.'],
    },
    {
      id: '8.2', title: 'Right now: estar a', adds: 'verb', anchor: 's8-estou-a',
      focus: ['estar', 'a-prep', 'cozinhar'], swaps: ['s8-o-que-fazer', 's8-agora'], build: ['s8-estou-a'],
      points: ['estar a + a verb in its dictionary form = doing it right now: estou a cozinhar.', 'This is the Portugal form. In Brazil you would hear estou cozinhando.'],
    },
    {
      id: '8.3', title: 'Days of the week', adds: 'noun', anchor: 's8-sabado',
      focus: ['jantar-v', 'fora', 'sabado'], swaps: ['s8-domingo'], build: ['s8-domingo'],
      points: [
        'segunda-feira · terça-feira · quarta-feira · quinta-feira · sexta-feira · sábado · domingo',
        'On Saturday = no sábado. On Monday = na segunda-feira.',
      ],
    },
    {
      id: '8.4', title: 'Telling the time', adds: 'noun', anchor: 's8-que-horas',
      focus: ['que', 'hora'], swaps: ['s8-tres-e-meia'], build: ['s8-tres-e-meia'],
      points: ['Que horas são? São três horas. For one o\'clock: é uma hora.', 'e meia = half past · e um quarto = quarter past'],
    },
    {
      id: '8.5', title: 'Put it all together', adds: 'sentence', anchor: 's8-anchor',
      focus: [], swaps: [], build: ['s8-anchor', 's8-estou-a', 's8-sabado'],
      points: ['Vou + verb for plans, estou a + verb for right now.'],
    },
  ],
};
