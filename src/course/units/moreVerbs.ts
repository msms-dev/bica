// Section · More verbs (Units 13-16). Forty common verbs the course hadn't covered,
// a few at a time, each with its forms shown and practised in the lesson.
// Sentences are written as plain text; auto() finds their words. Not yet checked by the tutor.
import type { Sentence, Unit } from '../types.ts';
import { auto } from '../auto.ts';

export const sentencesMoreVerbs: Sentence[] = [
  // Unit 13 · Everyday life
  auto('s13-acordo', 'Acordo às sete.', 'I wake up at seven.'),
  auto('s13-tomo-cafe', 'Tomo um café de manhã.', 'I have a coffee in the morning.'),
  auto('s13-comeca', 'O trabalho começa às nove.', 'Work starts at nine.'),
  auto('s13-almocamos', 'Almoçamos ao meio-dia.', 'We have lunch at midday.'),
  auto('s13-acabo', 'Acabo o trabalho às seis.', 'I finish work at six.'),
  auto('s13-volto', 'Volto para casa à noite.', 'I come back home in the evening.'),
  auto('s13-lavo', 'Lavo a loiça depois do jantar.', 'I wash the dishes after dinner.'),
  auto('s13-limpamos', 'Limpamos a casa ao sábado.', 'We clean the house on Saturdays.'),
  auto('s13-arrumas', 'Arrumas o quarto?', 'Do you tidy your room?'),
  auto('s13-fico', 'Fico em casa hoje.', "I'm staying at home today."),
  auto('s13-onde-fica', 'Onde fica a estação?', 'Where is the station?', { fica: 'ficar:is' }),
  auto('s13-ficamos', 'Ficamos em Lisboa uma semana.', "We're staying in Lisbon for a week."),
  // Unit 14 · Out and about
  auto('s14-apanho', 'Apanho o autocarro para o trabalho.', 'I catch the bus to work.'),
  auto('s14-ando', 'Ando a pé.', 'I walk. (I go on foot.)', { a: 'a-prep' }),
  auto('s14-corre', 'Ela corre no parque.', 'She runs in the park.'),
  auto('s14-procuro', 'Procuro a farmácia.', "I'm looking for the pharmacy."),
  auto('s14-pagar', 'Posso pagar com cartão?', 'Can I pay by card?'),
  auto('s14-encontrei', 'Encontrei as chaves!', 'I found the keys!'),
  auto('s14-perguntar', 'Vou perguntar ao empregado.', "I'm going to ask the waiter.", { vou: 'ir:I am going' }),
  auto('s14-responde', 'Ela não responde.', "She isn't answering."),
  auto('s14-respondes', 'Respondes ao email?', 'Are you answering the email?'),
  auto('s14-visitar', 'Vamos visitar o Porto.', "We're going to visit Porto.", { vamos: 'ir:we are going', o: 'o:(the)' }),
  auto('s14-mudei', 'Mudei de casa.', 'I moved house.', { mudei: 'mudar:I moved', de: 'de:(of)' }),
  auto('s14-visitamos', 'Visitamos a avó ao domingo.', 'We visit grandma on Sundays.'),
  // Unit 15 · Thinking and talking
  auto('s15-acho', 'Acho que sim.', 'I think so.', { que: 'que:that' }),
  auto('s15-penso', 'Penso em ti.', "I'm thinking of you."),
  auto('s15-achas', 'O que achas?', 'What do you think?'),
  auto('s15-nao-sei', 'Não sei.', "I don't know."),
  auto('s15-sabes', 'Sabes onde fica?', 'Do you know where it is?', { fica: 'ficar:it is' }),
  auto('s15-conheco', 'Conheço o Pedro, mas não sei onde mora.', "I know Pedro, but I don't know where he lives."),
  auto('s15-diz', 'Ela diz que sim.', 'She says yes.', { que: 'que:that' }),
  auto('s15-conta', 'Conta-me tudo!', 'Tell me everything!', { conta: 'contar:tell' }),
  auto('s15-explicar', 'Podes explicar outra vez?', 'Can you explain again?'),
  auto('s15-leio', 'Leio o jornal todos os dias.', 'I read the newspaper every day.', { todos: 'todo' }),
  auto('s15-escrevo', 'Escrevo um email à minha mãe.', "I'm writing an email to my mother."),
  auto('s15-percebo', 'Não percebo.', "I don't understand."),
  auto('s15-mostro', 'Mostro-te a cidade.', "I'll show you the city."),
  // Unit 16 · Irregular everyday verbs
  auto('s16-durmo', 'Durmo oito horas.', 'I sleep eight hours.'),
  auto('s16-dormiste', 'Dormiste bem?', 'Did you sleep well?'),
  auto('s16-sinto', 'Sinto-me cansado.', 'I feel tired.'),
  auto('s16-peco', 'Peço a conta, por favor.', "I'll ask for the bill, please."),
  auto('s16-prefiro', 'Prefiro chá.', 'I prefer tea.'),
  auto('s16-pedes', 'O que pedes?', 'What are you ordering?'),
  auto('s16-ouco', 'Ouço música no carro.', 'I listen to music in the car.'),
  auto('s16-perdi', 'Perdi o comboio.', 'I missed the train.', { perdi: 'perder:I missed' }),
  auto('s16-ouves', 'Não ouves?', "Can't you hear?"),
  auto('s16-trago', 'Trago o vinho.', "I'll bring the wine."),
  auto('s16-segue', 'Segue em frente.', 'Go straight on.', { segue: 'seguir:go on', em: 'em:(in)', frente: 'frente:front' }),
  auto('s16-subimos', 'Subimos a rua.', 'We go up the street.'),
  auto('s16-visto', 'Visto um casaco quando faz frio.', "I wear a coat when it's cold.", { faz: 'fazer:it is' }),
];

const verbsNote = 'Each verb’s forms are shown and practised in the lesson, and all of them are on the cheat sheets.';

export const unit13: Unit = {
  id: 13,
  section: 'More verbs',
  title: 'Everyday life',
  anchor: 's13-acordo',
  stops: [
    {
      id: '13.1', title: 'Waking up and starting', adds: 'verb', anchor: 's13-acordo',
      focus: ['acordar', 'tomar', 'comecar'], swaps: ['s13-tomo-cafe', 's13-comeca'], build: ['s13-acordo'],
      points: ['Three regular -ar verbs: acordar (to wake up), tomar (to take, to have a drink), começar (to start).', 'Tomar um café is how you "have" a coffee.', verbsNote],
    },
    {
      id: '13.2', title: 'Lunch, finishing, coming home', adds: 'verb', anchor: 's13-almocamos',
      focus: ['almocar', 'acabar', 'voltar'], swaps: ['s13-acabo', 's13-volto'], build: ['s13-almocamos'],
      points: ['Almoçar is its own verb: "to have lunch". Jantar works the same for dinner.', 'Voltar para casa: to come back home.'],
    },
    {
      id: '13.3', title: 'Jobs at home', adds: 'verb', anchor: 's13-lavo',
      focus: ['lavar', 'limpar', 'arrumar'], swaps: ['s13-limpamos', 's13-arrumas'], build: ['s13-lavo'],
      points: ['Lavar a loiça: to do the dishes.', 'Ao sábado means "on Saturdays", every week.'],
    },
    {
      id: '13.4', title: 'Ficar: to stay, to be', adds: 'verb', anchor: 's13-fico',
      focus: ['ficar', 'estacao'], swaps: ['s13-onde-fica', 's13-ficamos'], build: ['s13-onde-fica'],
      points: [
        'Ficar means "to stay": fico em casa.',
        'It is also how you say where a place is: onde fica a estação? (where is the station?).',
        'Its past changes spelling to keep the sound: fiquei.',
      ],
    },
    {
      id: '13.5', title: 'Put it all together', adds: 'sentence', anchor: 's13-acordo',
      focus: [], swaps: [], build: ['s13-acordo', 's13-almocamos', 's13-lavo'],
      points: ['Your day, from waking up to the dishes.'],
    },
  ],
};

export const unit14: Unit = {
  id: 14,
  section: 'More verbs',
  title: 'Getting around town',
  anchor: 's14-apanho',
  stops: [
    {
      id: '14.1', title: 'Getting around', adds: 'verb', anchor: 's14-apanho',
      focus: ['apanhar', 'andar', 'correr'], swaps: ['s14-ando', 's14-corre'], build: ['s14-apanho'],
      points: ['Apanhar o autocarro: to catch the bus.', 'Andar a pé: to walk (go on foot).'],
    },
    {
      id: '14.2', title: 'Looking, finding, paying', adds: 'verb', anchor: 's14-procuro',
      focus: ['procurar', 'pagar', 'encontrar'], swaps: ['s14-pagar', 's14-encontrei'], build: ['s14-procuro'],
      points: ['Procurar is "to look for": no extra word for "for".', 'Pagar changes spelling in the past: paguei.'],
    },
    {
      id: '14.3', title: 'Asking and answering', adds: 'verb', anchor: 's14-perguntar',
      focus: ['perguntar', 'responder', 'empregado'], swaps: ['s14-responde', 's14-respondes'], build: ['s14-perguntar'],
      points: ['Perguntar is to ask a question. To ask for something is pedir (Unit 16).'],
    },
    {
      id: '14.4', title: 'Visiting and moving', adds: 'verb', anchor: 's14-visitar',
      focus: ['visitar', 'mudar'], swaps: ['s14-mudei', 's14-visitamos'], build: ['s14-visitar'],
      points: ['Mudar de casa: to move house.', 'Visitar: to visit a place or a person.'],
    },
    {
      id: '14.5', title: 'Put it all together', adds: 'sentence', anchor: 's14-apanho',
      focus: [], swaps: [], build: ['s14-apanho', 's14-procuro', 's14-visitar'],
      points: ['Getting about a Portuguese city.'],
    },
  ],
};

export const unit15: Unit = {
  id: 15,
  section: 'More verbs',
  title: 'Thinking and talking',
  anchor: 's15-acho',
  stops: [
    {
      id: '15.1', title: 'Thinking', adds: 'verb', anchor: 's15-acho',
      focus: ['achar', 'pensar', 'sim'], swaps: ['s15-penso', 's15-achas'], build: ['s15-acho'],
      points: ['Achar is for opinions: acho que sim (I think so), o que achas? (what do you think?).', 'Pensar em: to think about someone or something.'],
    },
    {
      id: '15.2', title: 'Saber or conhecer?', adds: 'verb', anchor: 's15-nao-sei',
      focus: ['saber', 'conhecer'], swaps: ['s15-sabes', 's15-conheco'], build: ['s15-nao-sei'],
      ideas: [
        {
          title: 'Two ways to know',
          text: [
            'Saber is knowing a fact, or how to do something: não sei (I don\'t know), sei nadar (I can swim).',
            'Conhecer is knowing a person or a place: conheço o Pedro, conheces Lisboa?',
            'Saber is irregular: sei, sabes, sabe, sabemos, sabem.',
          ],
        },
      ],
      points: ['Saber: facts and skills. Conhecer: people and places.'],
    },
    {
      id: '15.3', title: 'Saying and telling', adds: 'verb', anchor: 's15-diz',
      focus: ['dizer', 'contar', 'explicar'], swaps: ['s15-conta', 's15-explicar'], build: ['s15-diz'],
      points: ['Dizer is irregular: digo, dizes, diz, dizemos, dizem.', 'Contar is to tell a story (and to count).', 'Outra vez: again.'],
    },
    {
      id: '15.4', title: 'Reading, writing, understanding', adds: 'verb', anchor: 's15-leio',
      focus: ['ler', 'escrever', 'perceber', 'mostrar'], swaps: ['s15-escrevo', 's15-percebo', 's15-mostro'], build: ['s15-leio'],
      points: ['Ler: leio, lês, lê, lemos, leem.', 'Não percebo: the everyday "I don\'t understand".'],
    },
    {
      id: '15.5', title: 'Put it all together', adds: 'sentence', anchor: 's15-acho',
      focus: [], swaps: [], build: ['s15-acho', 's15-nao-sei', 's15-leio'],
      points: ['Saying what you think and what you know.'],
    },
  ],
};

export const unit16: Unit = {
  id: 16,
  section: 'More verbs',
  title: 'Irregular everyday verbs',
  anchor: 's16-durmo',
  stops: [
    {
      id: '16.1', title: 'Sleeping and feeling', adds: 'verb', anchor: 's16-durmo',
      focus: ['dormir', 'sentir'], swaps: ['s16-dormiste', 's16-sinto'], build: ['s16-durmo'],
      ideas: [
        {
          title: 'Rule-breakers in the eu form only',
          text: [
            'Some verbs are regular except for "I": dormir → durmo, sentir → sinto, pedir → peço, preferir → prefiro, ouvir → ouço, perder → perco, seguir → sigo, vestir → visto.',
            'Learn the eu form by heart and the rest follow the pattern: dormes, dorme, dormimos, dormem.',
          ],
        },
      ],
      points: ['Durmo (I sleep), but dormes, dorme…', 'Sinto-me cansado: I feel tired.'],
    },
    {
      id: '16.2', title: 'Ordering and preferring', adds: 'verb', anchor: 's16-peco',
      focus: ['pedir', 'preferir', 'conta'], swaps: ['s16-prefiro', 's16-pedes'], build: ['s16-peco'],
      points: ['Pedir is to ask for something (or order it). Perguntar is to ask a question.', 'A conta: the bill.'],
    },
    {
      id: '16.3', title: 'Hearing and losing', adds: 'verb', anchor: 's16-ouco',
      focus: ['ouvir', 'perder', 'musica'], swaps: ['s16-perdi', 's16-ouves'], build: ['s16-ouco'],
      points: ['Ouvir: ouço, ouves, ouve, ouvimos, ouvem.', 'Perder o comboio: to miss the train.'],
    },
    {
      id: '16.4', title: 'Bringing, going on, going up', adds: 'verb', anchor: 's16-trago',
      focus: ['trazer', 'seguir', 'subir', 'vestir'], swaps: ['s16-segue', 's16-subimos', 's16-visto'], build: ['s16-trago'],
      points: ['Trazer is very irregular: trago, trazes, traz… past trouxe.', 'Segue em frente: go straight on.', 'Subir: subo, sobes, sobe, subimos, sobem.'],
    },
    {
      id: '16.5', title: 'Put it all together', adds: 'sentence', anchor: 's16-durmo',
      focus: [], swaps: [], build: ['s16-durmo', 's16-peco', 's16-ouco'],
      points: ['The rule-breakers in everyday sentences.'],
    },
  ],
};
