// Every word in the course, once. Sentences point at these ids.
import type { Word } from './types.ts';

export const LEXICON: Word[] = [
  // Pronouns
  { id: 'eu', pt: 'eu', en: 'I', part: 'pronoun' },
  { id: 'me', pt: 'me', en: 'me, myself', part: 'pronoun', note: 'Hangs after the verb with a hyphen: chamo-me.' },
  { id: 'te', pt: 'te', en: 'you (to a friend)', part: 'pronoun' },
  { id: 'se', pt: 'se', en: 'yourself (formal), himself, herself', part: 'pronoun' },

  // Verbs (dictionary form)
  { id: 'gostar', pt: 'gostar', en: 'to like', part: 'verb', note: 'Always followed by de: gosto de café.' },
  { id: 'comer', pt: 'comer', en: 'to eat', part: 'verb' },
  { id: 'chamar-se', pt: 'chamar-se', en: 'to be called', part: 'verb', note: 'Literally "to call oneself".' },
  { id: 'querer', pt: 'querer', en: 'to want', part: 'verb' },
  { id: 'fazer', pt: 'fazer', en: 'to do, to make', part: 'verb' },
  { id: 'desculpar', pt: 'desculpar', en: 'to excuse', part: 'verb' },

  // Nouns
  { id: 'sopa', pt: 'sopa', en: 'soup', part: 'noun', gender: 'f', packs: ['food'] },
  { id: 'carne', pt: 'carne', en: 'meat', part: 'noun', gender: 'f', packs: ['food'] },
  { id: 'cafe', pt: 'café', en: 'coffee (an espresso)', part: 'noun', gender: 'm', plural: 'cafés', packs: ['food'], note: 'In Lisbon an espresso is also called uma bica.' },
  { id: 'agua', pt: 'água', en: 'water', part: 'noun', gender: 'f', packs: ['food'] },
  { id: 'pao', pt: 'pão', en: 'bread, a bread roll', part: 'noun', gender: 'm', plural: 'pães', packs: ['food'] },
  { id: 'dia', pt: 'dia', en: 'day', part: 'noun', gender: 'm', note: 'Ends in -a but is masculine: o dia.' },
  { id: 'tarde', pt: 'tarde', en: 'afternoon', part: 'noun', gender: 'f' },
  { id: 'noite', pt: 'noite', en: 'evening, night', part: 'noun', gender: 'f' },
  { id: 'favor', pt: 'favor', en: 'favour', part: 'noun', gender: 'm' },
  { id: 'licenca', pt: 'licença', en: 'permission', part: 'noun', gender: 'f' },
  { id: 'maxwell', pt: 'Maxwell', en: '(your name)', part: 'noun' },

  // Adjectives (masculine singular)
  { id: 'frio', pt: 'frio', en: 'cold', part: 'adjective', feminine: 'fria' },
  { id: 'quente', pt: 'quente', en: 'hot, warm', part: 'adjective', note: 'Ends in -e, so it is the same for o and a words.' },
  { id: 'bom', pt: 'bom', en: 'good', part: 'adjective', feminine: 'boa', plural: 'bons' },
  { id: 'obrigado', pt: 'obrigado', en: 'thank you (literally "obliged")', part: 'adjective', feminine: 'obrigada', note: 'A man says obrigado, a woman says obrigada.' },

  // Little words
  { id: 'nao', pt: 'não', en: 'not, no', part: 'little' },
  { id: 'de', pt: 'de', en: 'of, from', part: 'little' },
  { id: 'por', pt: 'por', en: 'for, by', part: 'little' },
  { id: 'com', pt: 'com', en: 'with', part: 'little' },
  { id: 'como', pt: 'como', en: 'how', part: 'little' },
  { id: 'se-if', pt: 'se', en: 'if', part: 'little' },
  { id: 'ola', pt: 'olá', en: 'hello', part: 'little' },
  { id: 'ate', pt: 'até', en: 'until', part: 'little' },
  { id: 'logo', pt: 'logo', en: 'later, soon', part: 'little' },
  { id: 'um', pt: 'um', en: 'a, one', part: 'little', feminine: 'uma' },
  { id: 'dois', pt: 'dois', en: 'two', part: 'little', feminine: 'duas' },
  { id: 'tres', pt: 'três', en: 'three', part: 'little' },
  { id: 'quatro', pt: 'quatro', en: 'four', part: 'little' },
  { id: 'cinco', pt: 'cinco', en: 'five', part: 'little' },
  { id: 'seis', pt: 'seis', en: 'six', part: 'little' },
  { id: 'sete', pt: 'sete', en: 'seven', part: 'little' },
  { id: 'oito', pt: 'oito', en: 'eight', part: 'little' },
  { id: 'nove', pt: 'nove', en: 'nine', part: 'little' },
  { id: 'dez', pt: 'dez', en: 'ten', part: 'little' },

  // Unit 2
  { id: 'tu', pt: 'tu', en: 'you (to a friend)', part: 'pronoun' },
  { id: 'ele', pt: 'ele', en: 'he', part: 'pronoun', feminine: 'ela' },
  { id: 'nos', pt: 'nós', en: 'we', part: 'pronoun' },
  { id: 'ser', pt: 'ser', en: 'to be (what something is)', part: 'verb', note: 'eu sou, tu és, ele/ela é, nós somos, eles/elas são' },
  { id: 'o', pt: 'o', en: 'the', part: 'little', feminine: 'a', plural: 'os', note: 'o for masculine words, a for feminine. Plural: os, as.' },
  { id: 'e', pt: 'e', en: 'and', part: 'little' },
  { id: 'casa', pt: 'casa', en: 'house, home', part: 'noun', gender: 'f', packs: ['family'] },
  { id: 'professor', pt: 'professor', en: 'teacher', part: 'noun', gender: 'm', feminine: 'professora', packs: ['work'] },
  { id: 'senhor', pt: 'senhor', en: 'sir; you (polite)', part: 'noun', gender: 'm', feminine: 'senhora', note: 'O senhor / a senhora is the polite "you", used with the ele/ela form of the verb.' },
  { id: 'londres', pt: 'Londres', en: 'London', part: 'noun' },
  { id: 'lisboa', pt: 'Lisboa', en: 'Lisbon', part: 'noun' },
  { id: 'ana', pt: 'Ana', en: '(a name)', part: 'noun' },
  { id: 'grande', pt: 'grande', en: 'big', part: 'adjective' },
  { id: 'simpatico', pt: 'simpático', en: 'nice, friendly', part: 'adjective', feminine: 'simpática' },
  { id: 'ingles', pt: 'inglês', en: 'English', part: 'adjective', feminine: 'inglesa', plural: 'ingleses' },

  // Unit 3
  { id: 'estar', pt: 'estar', en: 'to be (how or where something is now)', part: 'verb', note: 'eu estou, tu estás, ele/ela está, nós estamos, eles/elas estão' },
  { id: 'em', pt: 'em', en: 'in, at', part: 'little' },
  { id: 'mas', pt: 'mas', en: 'but', part: 'little' },
  { id: 'hoje', pt: 'hoje', en: 'today', part: 'little' },
  { id: 'tudo', pt: 'tudo', en: 'everything', part: 'little' },
  { id: 'bem', pt: 'bem', en: 'well, fine', part: 'little' },
  { id: 'onde', pt: 'onde', en: 'where', part: 'little' },
  { id: 'pedro', pt: 'Pedro', en: '(a name)', part: 'noun' },
  { id: 'cansado', pt: 'cansado', en: 'tired', part: 'adjective', feminine: 'cansada' },
  { id: 'triste', pt: 'triste', en: 'sad', part: 'adjective' },

  // Unit 4
  { id: 'morar', pt: 'morar', en: 'to live (somewhere)', part: 'verb', note: 'moro, moras, mora, moramos, moram' },
  { id: 'trabalhar', pt: 'trabalhar', en: 'to work', part: 'verb' },
  { id: 'cozinhar', pt: 'cozinhar', en: 'to cook', part: 'verb', packs: ['food'] },
  { id: 'beber', pt: 'beber', en: 'to drink', part: 'verb', note: 'bebo, bebes, bebe, bebemos, bebem' },
  { id: 'ter', pt: 'ter', en: 'to have', part: 'verb', note: 'tenho, tens, tem, temos, têm' },
  { id: 'dar', pt: 'dar', en: 'to give', part: 'verb' },
  { id: 'peixe', pt: 'peixe', en: 'fish', part: 'noun', gender: 'm', packs: ['food'] },
  { id: 'vinho', pt: 'vinho', en: 'wine', part: 'noun', gender: 'm', packs: ['food'] },
  { id: 'jantar', pt: 'jantar', en: 'dinner', part: 'noun', gender: 'm', packs: ['food'] },
  { id: 'fome', pt: 'fome', en: 'hunger', part: 'noun', gender: 'f' },
  { id: 'ao', pt: 'ao', en: 'to the, at the (a + o)', part: 'little' },
];

export const wordById: Record<string, Word> = Object.fromEntries(LEXICON.map((w) => [w.id, w]));
