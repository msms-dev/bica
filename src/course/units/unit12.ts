// Unit 12 · Out and about in Portugal: real conversations and a short reading text, using everything so far.
import type { Sentence, Unit } from '../types.ts';

export const sentences12: Sentence[] = [
  // At the café
  {
    id: 's12-cafe-1', pt: 'Bom dia! O que deseja?', en: 'Good morning! What would you like?',
    tokens: [{ w: 'bom', gloss: 'good' }, { w: 'dia', gloss: 'day' }, { w: 'o', gloss: '(the)' }, { w: 'que', gloss: 'what' }, { w: 'desejar', t: 'deseja', gloss: 'you wish' }],
  },
  {
    id: 's12-cafe-2', pt: 'Queria uma bica e um pastel de nata, se faz favor.', en: "I'd like an espresso and a custard tart, please.",
    tokens: [
      { w: 'querer', t: 'queria', gloss: "I'd like" }, { w: 'um', t: 'uma', gloss: 'a' }, { w: 'bica', gloss: 'espresso' }, { w: 'e', gloss: 'and' },
      { w: 'um', gloss: 'a' }, { w: 'pastel', gloss: 'pastry' }, { w: 'de', gloss: 'of' }, { w: 'nata', gloss: 'cream' },
      { w: 'se-if', gloss: 'if' }, { w: 'fazer', t: 'faz', gloss: 'you do' }, { w: 'favor', gloss: 'favour' },
    ],
  },
  {
    id: 's12-cafe-3', pt: 'Mais alguma coisa?', en: 'Anything else?',
    tokens: [{ w: 'mais', gloss: 'more' }, { w: 'algum', t: 'alguma', gloss: 'some' }, { w: 'coisa', gloss: 'thing' }],
  },
  {
    id: 's12-cafe-4', pt: 'Não, obrigado. Quanto é?', en: 'No, thanks. How much is it?',
    tokens: [{ w: 'nao', gloss: 'no' }, { w: 'obrigado', gloss: 'thanks' }, { w: 'quanto', gloss: 'how much' }, { w: 'ser', t: 'é', gloss: 'is' }],
  },
  {
    id: 's12-cafe-5', pt: 'São dois euros e cinquenta.', en: "That's two euros fifty.",
    tokens: [{ w: 'ser', t: 'são', gloss: 'they are' }, { w: 'dois', gloss: 'two' }, { w: 'euro', t: 'euros', gloss: 'euros' }, { w: 'e', gloss: 'and' }, { w: 'cinquenta', gloss: 'fifty' }],
  },

  // At the market
  {
    id: 's12-mercado-1', pt: 'Bom dia, quanto custam os tomates?', en: 'Good morning, how much are the tomatoes?',
    tokens: [
      { w: 'bom', gloss: 'good' }, { w: 'dia', gloss: 'day' }, { w: 'quanto', gloss: 'how much' },
      { w: 'custar', t: 'custam', gloss: 'cost' }, { w: 'o', t: 'os', gloss: 'the' }, { w: 'tomate', t: 'tomates', gloss: 'tomatoes' },
    ],
  },
  {
    id: 's12-mercado-2', pt: 'Custam três euros o quilo.', en: 'They cost three euros a kilo.',
    tokens: [{ w: 'custar', t: 'custam', gloss: 'they cost' }, { w: 'tres', gloss: 'three' }, { w: 'euro', t: 'euros', gloss: 'euros' }, { w: 'o', gloss: 'the' }, { w: 'quilo', gloss: 'kilo' }],
  },
  {
    id: 's12-mercado-3', pt: 'Queria meio quilo, por favor.', en: "I'd like half a kilo, please.",
    tokens: [{ w: 'querer', t: 'queria', gloss: "I'd like" }, { w: 'meio', gloss: 'half' }, { w: 'quilo', gloss: 'kilo' }, { w: 'por', gloss: 'for' }, { w: 'favor', gloss: 'favour' }],
  },
  {
    id: 's12-mercado-4', pt: 'Aqui tem.', en: 'Here you are.',
    tokens: [{ w: 'aqui', gloss: 'here' }, { w: 'ter', t: 'tem', gloss: 'you have' }],
  },

  // At the station
  {
    id: 's12-estacao-1', pt: 'Um bilhete para o Porto, por favor.', en: 'A ticket to Porto, please.',
    tokens: [
      { w: 'um', gloss: 'a' }, { w: 'bilhete', gloss: 'ticket' }, { w: 'para', gloss: 'to' }, { w: 'o', gloss: '(the)' },
      { w: 'porto', gloss: 'Porto' }, { w: 'por', gloss: 'for' }, { w: 'favor', gloss: 'favour' },
    ],
  },
  {
    id: 's12-estacao-2', pt: 'Ida e volta?', en: 'Return?',
    tokens: [{ w: 'ida', gloss: 'going' }, { w: 'e', gloss: 'and' }, { w: 'volta', gloss: 'return' }],
  },
  {
    id: 's12-estacao-3', pt: 'Só ida.', en: 'Just one way.',
    tokens: [{ w: 'so', gloss: 'only' }, { w: 'ida', gloss: 'going' }],
  },
  {
    id: 's12-estacao-4', pt: 'O comboio sai às dez.', en: 'The train leaves at ten.',
    tokens: [{ w: 'o', gloss: 'the' }, { w: 'comboio', gloss: 'train' }, { w: 'sair', t: 'sai', gloss: 'leaves' }, { w: 'aas', gloss: 'at' }, { w: 'dez', gloss: 'ten' }],
  },

  // My day (reading)
  {
    id: 's12-dia-2', pt: 'Bebo um café e como uma torrada.', en: 'I have a coffee and eat some toast.',
    tokens: [
      { w: 'beber', t: 'bebo', gloss: 'I drink' }, { w: 'um', gloss: 'a' }, { w: 'cafe', gloss: 'coffee' }, { w: 'e', gloss: 'and' },
      { w: 'comer', t: 'como', gloss: 'I eat' }, { w: 'um', t: 'uma', gloss: 'a' }, { w: 'torrada', gloss: 'toast' },
    ],
  },
  {
    id: 's12-dia-3', pt: 'Depois vou para o trabalho de autocarro.', en: 'Then I go to work by bus.',
    tokens: [
      { w: 'depois', gloss: 'then' }, { w: 'ir', t: 'vou', gloss: 'I go' }, { w: 'para', gloss: 'to' }, { w: 'o', gloss: 'the' },
      { w: 'trabalho', gloss: 'work' }, { w: 'de', gloss: 'by' }, { w: 'autocarro', gloss: 'bus' },
    ],
  },
  {
    id: 's12-dia-4', pt: 'À noite janto em casa com a minha família.', en: 'In the evening I have dinner at home with my family.',
    tokens: [
      { w: 'aa', gloss: 'in the' }, { w: 'noite', gloss: 'evening' }, { w: 'jantar-v', t: 'janto', gloss: 'I have dinner' }, { w: 'em', gloss: 'at' },
      { w: 'casa', gloss: 'home' }, { w: 'com', gloss: 'with' }, { w: 'o', t: 'a', gloss: '(the)' }, { w: 'meu', t: 'minha', gloss: 'my' }, { w: 'familia', gloss: 'family' },
    ],
  },

  // Para + personal infinitive
  {
    id: 's12-para', pt: 'Vamos ao mercado para comprarmos fruta.', en: "Let's go to the market to buy fruit.",
    tokens: [
      { w: 'ir', t: 'vamos', gloss: "let's go" }, { w: 'ao', gloss: 'to the' }, { w: 'mercado', gloss: 'market' },
      { w: 'para', gloss: 'to' }, { w: 'comprar', t: 'comprarmos', gloss: 'us to buy' }, { w: 'fruta', gloss: 'fruit' },
    ],
  },
];

export const unit12: Unit = {
  id: 12,
  section: 'Fluency',
  title: 'Out and about in Portugal',
  anchor: 's12-para',
  stops: [
    {
      id: '12.1', title: 'At the café', adds: 'sentence', anchor: 's12-cafe-2',
      focus: ['bica', 'pastel', 'nata'],
      lines: [
        { speaker: 'Staff', sentence: 's12-cafe-1' },
        { speaker: 'You', sentence: 's12-cafe-2' },
        { speaker: 'Staff', sentence: 's12-cafe-3' },
        { speaker: 'You', sentence: 's12-cafe-4' },
        { speaker: 'Staff', sentence: 's12-cafe-5' },
      ],
      swaps: ['s12-cafe-3', 's12-cafe-5'], build: ['s12-cafe-2', 's12-cafe-4'],
      points: ['O que deseja? is what staff say: "What would you like?"', 'Mais alguma coisa? means "Anything else?"'],
    },
    {
      id: '12.2', title: 'At the market', adds: 'sentence', anchor: 's12-mercado-1',
      focus: ['quanto', 'custar', 'tomate'],
      lines: [
        { speaker: 'You', sentence: 's12-mercado-1' },
        { speaker: 'Seller', sentence: 's12-mercado-2' },
        { speaker: 'You', sentence: 's12-mercado-3' },
        { speaker: 'Seller', sentence: 's12-mercado-4' },
      ],
      swaps: ['s12-mercado-3'], build: ['s12-mercado-1', 's12-mercado-3'],
      points: ['Quanto custa? for one thing, quanto custam? for more than one.', 'Aqui tem is "here you are", said when handing something over.'],
    },
    {
      id: '12.3', title: 'At the station', adds: 'sentence', anchor: 's12-estacao-1',
      focus: ['bilhete', 'para', 'porto'],
      lines: [
        { speaker: 'You', sentence: 's12-estacao-1' },
        { speaker: 'Clerk', sentence: 's12-estacao-2' },
        { speaker: 'You', sentence: 's12-estacao-3' },
        { speaker: 'Clerk', sentence: 's12-estacao-4' },
      ],
      swaps: ['s12-estacao-4'], build: ['s12-estacao-1', 's12-estacao-4'],
      points: ['Ida e volta is a return ticket, só ida is one way.', 'Comboio is the Portugal word for train.'],
    },
    {
      id: '12.4', title: 'Reading: o meu dia', adds: 'sentence', anchor: 's12-dia-3',
      focus: ['depois', 'trabalho', 'autocarro'],
      lines: [
        { speaker: '', sentence: 's10-levanto' },
        { speaker: '', sentence: 's12-dia-2' },
        { speaker: '', sentence: 's12-dia-3' },
        { speaker: '', sentence: 's12-dia-4' },
      ],
      swaps: ['s12-dia-2'], build: ['s12-dia-3', 's12-dia-4'],
      points: ['Read it through, then tap each line to hear it.', 'De autocarro = by bus. À noite = in the evening.'],
    },
    {
      id: '12.5', title: 'For us to buy: para comprarmos', adds: 'verb', anchor: 's12-para',
      focus: ['para', 'comprar'], swaps: ['s6-presente'], build: ['s12-para'],
      points: [
        'After para, the dictionary form can take a person ending: para comprarmos (for us to buy).',
        'You mostly need to recognise it. Para comprar on its own is always fine too.',
      ],
    },
  ],
};
