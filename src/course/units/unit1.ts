// Unit 1 · Greetings and first phrases.
import type { Sentence, Unit } from '../types.ts';

export const sentences1: Sentence[] = [
  {
    id: 's1-anchor', pt: 'Bom dia, chamo-me Maxwell.', en: 'Good morning, my name is Maxwell.',
    tokens: [
      { w: 'bom', gloss: 'good' }, { w: 'dia', gloss: 'day' },
      { w: 'chamar-se', t: 'chamo', gloss: 'I call' }, { w: 'me', gloss: 'myself', hyphen: true },
      { w: 'maxwell', gloss: 'Maxwell' },
    ],
  },
  { id: 's1-ola', pt: 'Olá!', en: 'Hello!', tokens: [{ w: 'ola', gloss: 'hello' }] },
  {
    id: 's1-boa-tarde', pt: 'Boa tarde.', en: 'Good afternoon.',
    tokens: [{ w: 'bom', t: 'boa', gloss: 'good' }, { w: 'tarde', gloss: 'afternoon' }],
  },
  {
    id: 's1-boa-noite', pt: 'Boa noite.', en: 'Good evening. / Good night.',
    tokens: [{ w: 'bom', t: 'boa', gloss: 'good' }, { w: 'noite', gloss: 'night' }],
  },
  {
    id: 's1-obrigado-ate', pt: 'Obrigado, até logo.', en: 'Thank you, see you later.',
    tokens: [{ w: 'obrigado', gloss: 'thanks' }, { w: 'ate', gloss: 'until' }, { w: 'logo', gloss: 'later' }],
  },
  { id: 's1-obrigada', pt: 'Obrigada.', en: 'Thank you. (said by a woman)', tokens: [{ w: 'obrigado', t: 'obrigada', gloss: 'thanks' }] },
  {
    id: 's1-por-favor', pt: 'Por favor.', en: 'Please.',
    tokens: [{ w: 'por', gloss: 'for' }, { w: 'favor', gloss: 'favour' }],
  },
  { id: 's1-desculpe', pt: 'Desculpe.', en: 'Sorry. / Excuse me.', tokens: [{ w: 'desculpar', t: 'desculpe', gloss: 'excuse (me)' }] },
  {
    id: 's1-licenca', pt: 'Com licença.', en: 'Excuse me. (to get past)',
    tokens: [{ w: 'com', gloss: 'with' }, { w: 'licenca', gloss: 'permission' }],
  },
  {
    id: 's1-como', pt: 'Como te chamas?', en: "What's your name?",
    tokens: [{ w: 'como', gloss: 'how' }, { w: 'te', gloss: 'yourself' }, { w: 'chamar-se', t: 'chamas', gloss: 'you call' }],
  },
  {
    id: 's1-quero', pt: 'Quero um café, por favor.', en: "I'd like a coffee, please.",
    tokens: [
      { w: 'querer', t: 'quero', gloss: 'I want' }, { w: 'um', gloss: 'a' }, { w: 'cafe', gloss: 'coffee' },
      { w: 'por', gloss: 'for' }, { w: 'favor', gloss: 'favour' },
    ],
  },
  {
    id: 's1-queria', pt: 'Queria uma água, se faz favor.', en: "I'd like a water, please.",
    tokens: [
      { w: 'querer', t: 'queria', gloss: "I'd like" }, { w: 'um', t: 'uma', gloss: 'a' }, { w: 'agua', gloss: 'water' },
      { w: 'se-if', gloss: 'if' }, { w: 'fazer', t: 'faz', gloss: 'you do' }, { w: 'favor', gloss: 'favour' },
    ],
  },
  {
    id: 's1-dois-cafes', pt: 'Dois cafés, por favor.', en: 'Two coffees, please.',
    tokens: [{ w: 'dois', gloss: 'two' }, { w: 'cafe', t: 'cafés', gloss: 'coffees' }, { w: 'por', gloss: 'for' }, { w: 'favor', gloss: 'favour' }],
  },
  {
    id: 's1-tres-paes', pt: 'Três pães, por favor.', en: 'Three bread rolls, please.',
    tokens: [{ w: 'tres', gloss: 'three' }, { w: 'pao', t: 'pães', gloss: 'bread rolls' }, { w: 'por', gloss: 'for' }, { w: 'favor', gloss: 'favour' }],
  },
  {
    id: 's1-numeros-1', pt: 'Um, dois, três, quatro, cinco.', en: 'One, two, three, four, five.',
    tokens: [{ w: 'um', gloss: 'one' }, { w: 'dois', gloss: 'two' }, { w: 'tres', gloss: 'three' }, { w: 'quatro', gloss: 'four' }, { w: 'cinco', gloss: 'five' }],
  },
  {
    id: 's1-numeros-2', pt: 'Seis, sete, oito, nove, dez.', en: 'Six, seven, eight, nine, ten.',
    tokens: [{ w: 'seis', gloss: 'six' }, { w: 'sete', gloss: 'seven' }, { w: 'oito', gloss: 'eight' }, { w: 'nove', gloss: 'nine' }, { w: 'dez', gloss: 'ten' }],
  },
  {
    id: 's1-duas-aguas', pt: 'Duas águas, por favor.', en: 'Two waters, please.',
    tokens: [{ w: 'dois', t: 'duas', gloss: 'two' }, { w: 'agua', t: 'águas', gloss: 'waters' }, { w: 'por', gloss: 'for' }, { w: 'favor', gloss: 'favour' }],
  },
  {
    id: 's1-nao-obrigado', pt: 'Não, obrigado.', en: 'No, thank you.',
    tokens: [{ w: 'nao', gloss: 'no' }, { w: 'obrigado', gloss: 'thanks' }],
  },
  // Batch 3: question words and numbers 6-10.
  {
    id: 's1-onde', pt: 'Onde é o café?', en: 'Where is the café?',
    tokens: [{ w: 'onde', gloss: 'where' }, { w: 'ser', t: 'é', gloss: 'is' }, { w: 'o', gloss: 'the' }, { w: 'cafe', gloss: 'café' }],
  },
  { id: 's1-porque', pt: 'Porquê?', en: 'Why?', tokens: [{ w: 'porque', t: 'porquê', gloss: 'why' }] },
  {
    id: 's1-seis-paes', pt: 'Seis pães, por favor.', en: 'Six bread rolls, please.',
    tokens: [{ w: 'seis', gloss: 'six' }, { w: 'pao', t: 'pães', gloss: 'bread rolls' }, { w: 'por', gloss: 'for' }, { w: 'favor', gloss: 'favour' }],
  },
  {
    id: 's1-dez-euros', pt: 'São dez euros.', en: "That's ten euros.",
    tokens: [{ w: 'ser', t: 'são', gloss: 'are' }, { w: 'dez', gloss: 'ten' }, { w: 'euro', t: 'euros', gloss: 'euros' }],
  },
  {
    id: 's1-sete-oito', pt: 'Sete ou oito?', en: 'Seven or eight?',
    tokens: [{ w: 'sete', gloss: 'seven' }, { w: 'ou', gloss: 'or' }, { w: 'oito', gloss: 'eight' }],
  },
];

export const unit1: Unit = {
  id: 1,
  section: 'Foundations',
  title: 'Greetings and first phrases',
  anchor: 's1-anchor',
  stops: [
    {
      id: '1.1', title: 'Saying hello', adds: 'sentence', anchor: 's1-anchor',
      focus: ['bom', 'dia', 'chamar-se', 'me'], swaps: ['s1-boa-tarde', 's1-boa-noite', 's1-ola'], build: ['s1-anchor'],
      points: [
        'Bom dia until lunch, boa tarde until dark, boa noite in the evening.',
        'Why boa, not bom? Tarde and noite are feminine words, so bom (good) changes to boa to match. Dia is masculine, so it stays bom dia.',
        'Chamo-me means "I call myself". The little word me hangs after the verb with a hyphen.',
      ],
      peeks: [{ text: 'Chamar-se is a verb that comes with its own little word. Me and te are explained properly in stop 2.4.', stop: '2.4' }],
    },
    {
      id: '1.2', title: 'Thanks and please', adds: 'little', anchor: 's1-obrigado-ate',
      focus: ['obrigado', 'ate', 'logo'], swaps: ['s1-obrigada', 's1-por-favor', 's1-desculpe', 's1-licenca'], build: ['s1-obrigado-ate'],
      points: [
        'A man says obrigado, a woman says obrigada.',
        'Até logo is "see you later". Até amanhã is "see you tomorrow".',
        'Desculpe is "sorry". Com licença is "excuse me" when you need to get past.',
      ],
      peeks: [{ text: 'Obrigado and obrigada show that words can be masculine or feminine. That is in stop 2.5.', stop: '2.5' }],
    },
    {
      id: '1.3', title: 'Question words', adds: 'little', anchor: 's1-onde',
      focus: ['onde', 'quem', 'quando', 'quanto'], swaps: ['s7-quem', 's7-o-que', 's7-quando', 's1-porque', 's7-quanto'], build: ['s1-onde'],
      ideas: [
        {
          title: 'Who, what, where, when, why, how',
          text: [
            'Six little words open almost every question. Learn them early and you can ask for anything.',
            'Tap each one to hear it in a short question:',
          ],
          visual: 'questionWords',
          after: [
            'The question word goes first, just like in English: onde é…? (where is…?).',
            'Porquê (why) has an accent when it stands alone at the end. Porque without it means "because".',
          ],
        },
      ],
      points: ['quem (who) · o que (what) · onde (where) · quando (when) · porquê (why) · como (how) · quanto (how much)'],
      peeks: [{ text: 'É means "is". It comes from ser (to be), which is stop 2.1.', stop: '2.1' }],
    },
    {
      id: '1.4', title: 'Asking a name', adds: 'pronoun', anchor: 's1-como',
      focus: ['como', 'te', 'chamar-se'], swaps: ['s1-anchor'], build: ['s1-como'],
      points: [
        'Te is "yourself", to a friend. After a question word it moves in front of the verb: como te chamas?',
        'To someone you would call o senhor or a senhora, say: como se chama?',
      ],
      peeks: [
        { text: 'Tu is the friendly "you". All the who-words come in stop 2.3.', stop: '2.3' },
        { text: 'Chamas ends in -as: that ending means "you". See stop 0.2.', stop: '0.2' },
      ],
    },
    {
      id: '1.5', title: 'Ordering a coffee', adds: 'verb', anchor: 's1-quero',
      focus: ['querer', 'um', 'cafe'], swaps: ['s1-queria', 's1-dois-cafes'], build: ['s1-quero', 's1-queria'],
      points: [
        'Quero is "I want". Queria ("I\'d like") is softer and very common in cafés.',
        'Se faz favor is an everyday Portuguese "please". Por favor works too.',
        'Um café in Portugal is an espresso. In Lisbon it is also called uma bica.',
      ],
      peeks: [
        { text: 'Um means "a". Feminine words use uma: uma água. More in stop 2.5.', stop: '2.5' },
        { text: 'Quero ends in -o, so it means "I want", no eu needed. See stop 0.2.', stop: '0.2' },
      ],
    },
    {
      id: '1.6', title: 'Numbers 1 to 5', adds: 'little', anchor: 's1-numeros-1',
      focus: ['um', 'dois', 'tres', 'quatro', 'cinco'], swaps: ['s1-dois-cafes', 's1-tres-paes', 's1-duas-aguas'], build: ['s1-dois-cafes'],
      points: ['Um and dois change for feminine words: uma água, duas águas.', 'Zero is zero.'],
    },
    {
      id: '1.7', title: 'Numbers 6 to 10', adds: 'little', anchor: 's1-numeros-2',
      focus: ['seis', 'sete', 'oito', 'nove', 'dez'], swaps: ['s1-seis-paes', 's1-sete-oito', 's1-dez-euros'], build: ['s1-seis-paes'],
      review: ['um', 'dois', 'tres', 'quatro', 'cinco'],
      points: ['Seis sounds like "saysh": the final s is a soft sh.', 'São dez euros: "that\'s ten euros". You\'ll hear it at every till.'],
      peeks: [{ text: 'São means "(they) are", from ser. That is stop 2.2.', stop: '2.2' }],
    },
    {
      id: '1.8', title: 'Sounds of Portuguese', adds: 'sounds', anchor: 's1-nao-obrigado',
      focus: ['nao', 'obrigado'], swaps: ['s1-dois-cafes', 's1-tres-paes', 's1-licenca', 's1-boa-noite'], build: ['s1-nao-obrigado'],
      ideas: [
        {
          title: 'The sounds that make Portuguese sound Portuguese',
          text: [
            'European Portuguese swallows many of its vowels and has a few sounds English doesn\'t. Tap each word to hear it:',
          ],
          visual: 'sounds',
          after: [
            'The big one: unstressed vowels nearly disappear, so words sound shorter than they look.',
            'Listen for it in every sentence from now on, and copy the voice with the Slow button.',
          ],
        },
      ],
      points: [
        'Ão is a nasal "ow", as in não and pão.',
        'An s at the end of a syllable sounds like "sh": dois, cafés, três.',
        'A final -e is barely said: noite sounds like "noyt".',
      ],
    },
  ],
};
