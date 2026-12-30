// The grammar names behind Bica's plain ones, shown alongside them so the terms become familiar:
// "little function word" with "function word: article, preposition and friends".
import type { Part } from './types.ts';

export const GRAMMAR_NAME: Record<Part, string> = {
  noun: 'noun',
  verb: 'verb',
  adjective: 'adjective',
  pronoun: 'pronoun',
  little: 'function word: article, preposition and friends',
};

const LITTLE: Record<string, string> = {
  o: 'article', um: 'article',
  de: 'preposition', por: 'preposition', com: 'preposition', em: 'preposition', para: 'preposition', ate: 'preposition', 'a-prep': 'preposition',
  ao: 'preposition + article', no: 'preposition + article', na: 'preposition + article', do: 'preposition + article', da: 'preposition + article',
  aa: 'preposition + article', aas: 'preposition + article', num: 'preposition + article',
  e: 'conjunction', ou: 'conjunction', mas: 'conjunction', 'se-if': 'conjunction', porque: 'conjunction', que: 'conjunction',
  como: 'question word', onde: 'question word', quem: 'question word', quando: 'question word', quanto: 'question word',
  nao: 'adverb', logo: 'adverb', hoje: 'adverb', bem: 'adverb', muito: 'adverb', perto: 'adverb', nunca: 'adverb', amanha: 'adverb',
  agora: 'adverb', fora: 'adverb', ontem: 'adverb', ja: 'adverb', ainda: 'adverb', antigamente: 'adverb', cedo: 'adverb', talvez: 'adverb',
  mais: 'adverb', aqui: 'adverb', so: 'adverb', depois: 'adverb',
  ola: 'greeting',
  dois: 'number', tres: 'number', quatro: 'number', cinco: 'number', seis: 'number', sete: 'number', oito: 'number', nove: 'number', dez: 'number', cinquenta: 'number',
  este: 'demonstrative', aquele: 'demonstrative', isto: 'demonstrative', meu: 'possessive', teu: 'possessive', seu: 'possessive', cada: 'determiner', sem: 'preposition', sim: 'adverb', longe: 'adverb', devagar: 'adverb', cima: 'adverb',
  tudo: 'pronoun', nada: 'pronoun', ninguem: 'pronoun', todo: 'determiner', algum: 'determiner',
};

/** The grammar name for one word, if it adds something to its plain label. */
export function grammarOf(wordId: string, part: Part): string | null {
  if (part === 'little') return LITTLE[wordId] ?? null;
  if (part === 'adjective') return 'adjective';
  return null;
}
