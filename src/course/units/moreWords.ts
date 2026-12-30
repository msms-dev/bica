// Section · More words (Units 17-24): everyday vocabulary by topic, three short stops and a build
// in each. Then Section · Sayings (Unit 25): Portuguese sayings and expressions, with what they
// literally say and what they mean. Not yet checked by the tutor.
import type { Sentence, Stop, Unit } from '../types.ts';
import { auto } from '../auto.ts';

export const sentencesMoreWords: Sentence[] = [
  // 17 · Food and drink
  auto('s17-arroz', 'Quero arroz com frango.', 'I want rice with chicken.'),
  auto('s17-salada', 'A salada é fresca.', 'The salad is fresh.'),
  auto('s17-queijo', 'Tens queijo?', 'Do you have cheese?'),
  auto('s17-cerveja', 'Uma cerveja e um sumo de laranja.', 'A beer and an orange juice.', { de: 'de:(of)' }),
  auto('s17-cha', 'Bebo chá com leite.', 'I drink tea with milk.'),
  auto('s17-agua-fresca', 'A água está fresca.', 'The water is cool.'),
  auto('s17-pequeno-almoco', 'Ao pequeno-almoço como torradas.', 'For breakfast I eat toast.', { como: 'comer', ao: 'ao:at the', torradas: 'torrada:toast' }),
  auto('s17-ovos', 'Gosto de ovos e fruta.', 'I like eggs and fruit.'),
  auto('s17-manteiga', 'Queria manteiga, por favor.', "I'd like some butter, please.", { queria: "querer:I'd like" }),
  // 18 · Home
  auto('s18-cozinha', 'A cozinha é pequena.', 'The kitchen is small.'),
  auto('s18-janela', 'O quarto tem uma janela grande.', 'The bedroom has a big window.'),
  auto('s18-sala', 'A sala é bonita.', 'The living room is lovely.'),
  auto('s18-livro', 'O livro está em cima da mesa.', 'The book is on the table.'),
  auto('s18-gato', 'O gato dorme no sofá.', 'The cat sleeps on the sofa.'),
  auto('s18-cama', 'A cama é confortável.', 'The bed is comfortable.'),
  auto('s18-abre', 'Abre a janela, por favor.', 'Open the window, please.', { abre: 'abrir:open' }),
  auto('s18-fecho', 'Fecho a porta.', 'I close the door.'),
  auto('s18-luz', 'Ligo a luz.', 'I switch on the light.', { ligo: 'ligar:I switch on' }),
  // 19 · Travel
  auto('s19-comboio', 'O comboio para o Porto sai às dez.', 'The train to Porto leaves at ten.'),
  auto('s19-bilhete', 'Quanto custa o bilhete?', 'How much is the ticket?'),
  auto('s19-viagem', 'A viagem é longa.', 'The journey is long.'),
  auto('s19-reserva', 'Tenho uma reserva.', 'I have a booking.'),
  auto('s19-banho', 'O quarto tem casa de banho?', 'Does the room have a bathroom?', { casa: 'casa:(house)', de: 'de:(of)', banho: 'banho:bath' }),
  auto('s19-chave', 'A chave do quarto, por favor.', 'The room key, please.'),
  auto('s19-perto', 'A praia fica perto.', 'The beach is close by.', { fica: 'ficar:is' }),
  auto('s19-longe', 'O museu fica longe?', 'Is the museum far?', { fica: 'ficar:is' }),
  auto('s19-direita', 'É à direita.', "It's on the right."),
  // 20 · Work and study
  auto('s20-medico', 'Sou médico.', "I'm a doctor."),
  auto('s20-engenheira', 'Ela é engenheira.', "She's an engineer."),
  auto('s20-escritorio', 'Trabalho num escritório.', 'I work in an office.', { trabalho: 'trabalhar' }),
  auto('s20-reuniao', 'Tenho uma reunião às três.', 'I have a meeting at three.'),
  auto('s20-chefe', 'O meu chefe é simpático.', 'My boss is nice.'),
  auto('s20-relatorio', 'Envio o relatório amanhã.', "I'll send the report tomorrow."),
  auto('s20-estudo', 'Estudo português todos os dias.', 'I study Portuguese every day.', { todos: 'todo' }),
  auto('s20-aula', 'A aula começa às dez.', 'The class starts at ten.'),
  auto('s20-exame', 'Tenho um exame amanhã.', 'I have an exam tomorrow.'),
  // 21 · Body and health
  auto('s21-dor', 'Tenho dor de cabeça.', 'I have a headache.', { de: 'de:(of)' }),
  auto('s21-maos', 'Lavo as mãos.', 'I wash my hands.'),
  auto('s21-olhos', 'Tenho os olhos azuis.', 'I have blue eyes.'),
  auto('s21-doente', 'Estou doente.', "I'm ill."),
  auto('s21-preciso', 'Preciso de um médico.', 'I need a doctor.', { de: 'de:(of)' }),
  auto('s21-febre', 'Tenho febre.', 'I have a temperature.'),
  auto('s21-tosse', 'Tem alguma coisa para a tosse?', 'Do you have anything for a cough?', { tem: 'ter:do you have (polite)' }),
  auto('s21-comprimido', 'Tomo um comprimido de manhã.', 'I take a tablet in the morning.', { tomo: 'tomar:I take' }),
  auto('s21-aberta', 'A farmácia está aberta?', 'Is the pharmacy open?'),
  // 22 · Weather and seasons
  auto('s22-calor', 'Está calor hoje.', "It's hot today.", { 'está': 'estar:it is' }),
  auto('s22-sol', 'Faz sol.', "It's sunny.", { faz: 'fazer:it makes' }),
  auto('s22-frio', 'Hoje faz frio.', "It's cold today.", { faz: 'fazer:it is' }),
  auto('s22-verao', 'No verão vamos à praia.', 'In summer we go to the beach.'),
  auto('s22-inverno', 'O inverno é frio.', 'Winter is cold.'),
  auto('s22-primavera', 'Gosto da primavera.', 'I like spring.'),
  auto('s22-maio', 'O meu aniversário é em maio.', 'My birthday is in May.'),
  auto('s22-agosto', 'Em agosto está muito calor.', "In August it's very hot.", { 'está': 'estar:it is' }),
  auto('s22-janeiro', 'Janeiro é o primeiro mês.', 'January is the first month.'),
  // 23 · Shopping and clothes
  auto('s23-camisa', 'Quanto custa esta camisa?', 'How much is this shirt?'),
  auto('s23-cara', 'É muito cara.', "It's very expensive.", { cara: 'caro' }),
  auto('s23-tamanho', 'Tem um tamanho maior?', 'Do you have a bigger size?', { tem: 'ter:do you have (polite)' }),
  auto('s23-casaco', 'Preciso de um casaco novo.', 'I need a new coat.', { de: 'de:(of)' }),
  auto('s23-sapatos', 'Os sapatos são novos.', 'The shoes are new.'),
  auto('s23-saia', 'A saia é azul.', 'The skirt is blue.'),
  auto('s23-experimentar', 'Posso experimentar?', 'Can I try it on?'),
  auto('s23-cartao', 'Aceitam cartão?', 'Do you take cards?', { aceitam: 'aceitar:do you accept' }),
  auto('s23-fica-bem', 'Fica bem.', 'It suits you.', { fica: 'ficar:it looks' }),
  // 24 · Feelings and people
  auto('s24-contente', 'Estou contente.', "I'm happy."),
  auto('s24-nervoso', 'Ele está nervoso.', "He's nervous."),
  auto('s24-saudades', 'Tenho saudades tuas.', 'I miss you.', { tuas: 'teu:your', saudades: 'saudade:longing' }),
  auto('s24-irma', 'A minha irmã é mais velha.', 'My sister is older.', { 'irmã': 'irmao:sister' }),
  auto('s24-filhos', 'Tenho dois filhos.', 'I have two children.', { filhos: 'filho:children' }),
  auto('s24-pai', 'O meu pai é de Coimbra.', 'My father is from Coimbra.'),
  auto('s24-amiga', 'Ela é a minha melhor amiga.', "She's my best friend."),
  auto('s24-amigos', 'Vamos jantar com amigos.', "We're having dinner with friends.", { jantar: 'jantar-v', vamos: 'ir:we are going' }),
  auto('s24-namorado', 'Conheces o meu namorado?', 'Do you know my boyfriend?'),
  // 25 · Sayings
  auto('s25-devagar', 'Devagar se vai ao longe.', 'Slow and steady wins the race.', { se: 'se:(one)', vai: 'ir:goes', ao: 'ao:to the', longe: 'longe:far' }),
  auto('s25-tarde', 'Mais vale tarde do que nunca.', 'Better late than never.', { tarde: 'tarde:late', vale: 'valer:is worth', do: 'do:than', que: 'que:(that)' }),
  auto('s25-grao', 'Grão a grão enche a galinha o papo.', 'Every little helps.', { 'a@1': 'a-prep:by', 'a@2': 'o:the', enche: 'encher:fills' }),
  auto('s25-arrisca', 'Quem não arrisca não petisca.', 'Nothing ventured, nothing gained.'),
  auto('s25-duas', 'Não há duas sem três.', 'Things come in threes.', { 'há': 'haver:there are', duas: 'dois:two' }),
  auto('s25-roma', 'Quem tem boca vai a Roma.', "If you don't know, ask.", { a: 'a-prep:to', vai: 'ir:goes' }),
  auto('s25-caras', 'Quem vê caras não vê corações.', "Don't judge a book by its cover.", { caras: 'cara-n:faces' }),
  auto('s25-macaco', 'Cada macaco no seu galho.', 'Mind your own business.', { no: 'no:on the', seu: 'seu:its' }),
  auto('s25-ferreiro', 'Em casa de ferreiro, espeto de pau.', "The shoemaker's children go barefoot.", { de: 'de:of' }),
  auto('s25-aguas', 'Águas passadas não movem moinhos.', "Let bygones be bygones.", { 'águas': 'agua:waters', passadas: 'passado:past' }),
  auto('s25-pressa', 'A pressa é inimiga da perfeição.', 'Haste makes waste.'),
  auto('s25-passaro', 'Mais vale um pássaro na mão do que dois a voar.', 'A bird in the hand is worth two in the bush.', { vale: 'valer:is worth', do: 'do:than', que: 'que:(that)', a: 'a-prep:(-ing)', na: 'na:in the' }),
  auto('s25-navios', 'Ficar a ver navios.', 'To be left empty-handed.', { a: 'a-prep:(-ing)', ficar: 'ficar:to be left' }),
  auto('s25-azeites', 'Estar com os azeites.', 'To be in a bad mood.'),
  auto('s25-cavalo', 'Tirar o cavalo da chuva.', 'To give up on something.'),
];

/** Three topic stops and a build, the same shape for every More words unit. */
function topic(
  id: number,
  title: string,
  stops: { title: string; anchor: string; focus: string[]; swaps: string[]; points: string[] }[],
): Unit {
  const s: Stop[] = stops.map((x, n) => ({ id: `${id}.${n + 1}`, adds: 'noun', build: [x.anchor], ...x }));
  s.push({
    id: `${id}.${stops.length + 1}`, title: 'Put it all together', adds: 'sentence', anchor: stops[0].anchor,
    focus: [], swaps: [], build: stops.map((x) => x.anchor), points: ['Put the new words to work.'],
  });
  return { id, section: 'More words', title, anchor: stops[0].anchor, stops: s };
}

export const unit17 = topic(17, 'Food and drink', [
  { title: 'At the table', anchor: 's17-arroz', focus: ['arroz', 'frango', 'salada', 'queijo'], swaps: ['s17-salada', 's17-queijo'], points: ['Fresco means fresh, and also cool: água fresca.'] },
  { title: 'Drinks', anchor: 's17-cerveja', focus: ['cerveja', 'sumo', 'laranja', 'cha'], swaps: ['s17-cha', 's17-agua-fresca'], points: ['Sumo is juice (not soda). Sumo de laranja: orange juice.'] },
  { title: 'Breakfast', anchor: 's17-pequeno-almoco', focus: ['pequeno', 'almoco', 'ovo', 'manteiga'], swaps: ['s17-ovos', 's17-manteiga'], points: ['Breakfast is pequeno-almoço, literally "small lunch".', 'Almoço is lunch, jantar is dinner.'] },
]);

export const unit18 = topic(18, 'Home', [
  { title: 'Rooms', anchor: 's18-cozinha', focus: ['cozinha', 'quarto', 'janela', 'sala'], swaps: ['s18-janela', 's18-sala'], points: ['O quarto is a bedroom. A sala is the living room.'] },
  { title: 'Around the house', anchor: 's18-livro', focus: ['livro', 'cima', 'gato', 'sofa', 'cama'], swaps: ['s18-gato', 's18-cama'], points: ['Em cima de: on top of. Em cima da mesa: on the table.'] },
  { title: 'Opening and closing', anchor: 's18-abre', focus: ['abrir', 'fechar', 'luz'], swaps: ['s18-fecho', 's18-luz'], points: ['Ligar a luz: to switch on the light. Desligar: to switch it off.'] },
]);

export const unit19 = topic(19, 'Travel', [
  { title: 'Trains and tickets', anchor: 's19-comboio', focus: ['comboio', 'bilhete', 'viagem'], swaps: ['s19-bilhete', 's19-viagem'], points: ['A train is o comboio in Portugal (o trem in Brazil).'] },
  { title: 'At the hotel', anchor: 's19-reserva', focus: ['reserva', 'banho', 'chave'], swaps: ['s19-banho', 's19-chave'], points: ['A casa de banho is the bathroom: literally "the house of bath".'] },
  { title: 'Near, far, left, right', anchor: 's19-perto', focus: ['perto', 'longe', 'museu', 'direita'], swaps: ['s19-longe', 's19-direita'], points: ['À direita: on the right. À esquerda: on the left.'] },
]);

export const unit20 = topic(20, 'Work and study', [
  { title: 'Jobs', anchor: 's20-medico', focus: ['medico', 'engenheiro', 'escritorio'], swaps: ['s20-engenheira', 's20-escritorio'], points: ['No "a" before a job: sou médico, not "sou um médico".', 'Most jobs have a feminine: médica, engenheira.'] },
  { title: 'At work', anchor: 's20-reuniao', focus: ['reuniao', 'chefe', 'relatorio', 'enviar'], swaps: ['s20-chefe', 's20-relatorio'], points: ['Às três: at three o\'clock.'] },
  { title: 'Studying', anchor: 's20-estudo', focus: ['estudar', 'aula', 'exame'], swaps: ['s20-aula', 's20-exame'], points: ['Uma aula is a class or lesson.'] },
]);

export const unit21 = topic(21, 'Body and health', [
  { title: 'The body', anchor: 's21-dor', focus: ['dor', 'cabeca', 'mao', 'olho'], swaps: ['s21-maos', 's21-olhos'], points: ['Tenho dor de cabeça: I have a headache (literally "pain of head").', 'Mão is feminine and its plural is mãos.'] },
  { title: 'Feeling ill', anchor: 's21-doente', focus: ['doente', 'precisar', 'febre'], swaps: ['s21-preciso', 's21-febre'], points: ['Precisar always takes de: preciso de um médico.'] },
  { title: 'At the pharmacy', anchor: 's21-tosse', focus: ['tosse', 'comprimido', 'aberto'], swaps: ['s21-comprimido', 's21-aberta'], points: ['In Portugal, the pharmacist (o farmacêutico) can often help before you need a doctor.'] },
]);

export const unit22 = topic(22, 'Weather and seasons', [
  { title: 'The weather', anchor: 's22-calor', focus: ['calor', 'sol'], swaps: ['s22-sol', 's22-frio'], points: ['Está calor / faz calor: it\'s hot. Faz frio: it\'s cold. Faz sol: it\'s sunny.'] },
  { title: 'Seasons', anchor: 's22-verao', focus: ['verao', 'inverno', 'primavera'], swaps: ['s22-inverno', 's22-primavera'], points: ['Seasons and months take no capital letter in Portuguese.', 'O outono is autumn.'] },
  { title: 'Months', anchor: 's22-maio', focus: ['aniversario', 'maio', 'agosto', 'janeiro', 'mes'], swaps: ['s22-agosto', 's22-janeiro'], points: ['Em maio: in May.'] },
]);

export const unit23 = topic(23, 'Shopping and clothes', [
  { title: 'How much?', anchor: 's23-camisa', focus: ['camisa', 'caro', 'tamanho', 'maior'], swaps: ['s23-cara', 's23-tamanho'], points: ['É muito caro / cara: it\'s very expensive.'] },
  { title: 'Clothes', anchor: 's23-casaco', focus: ['casaco', 'sapato', 'saia', 'azul'], swaps: ['s23-sapatos', 's23-saia'], points: ['Azul stays the same for o and a words, and becomes azuis for more than one.'] },
  { title: 'Trying and paying', anchor: 's23-experimentar', focus: ['experimentar', 'aceitar', 'cartao'], swaps: ['s23-cartao', 's23-fica-bem'], points: ['Fica bem: it suits you (literally "it stays well").'] },
]);

export const unit24 = topic(24, 'Feelings and people', [
  { title: 'Feelings', anchor: 's24-contente', focus: ['contente', 'nervoso', 'saudade'], swaps: ['s24-nervoso', 's24-saudades'], points: ['Saudade is the famous Portuguese word for missing someone or something you love.', 'Tenho saudades tuas: I miss you.'] },
  { title: 'Family', anchor: 's24-irma', focus: ['irmao', 'velho', 'filho', 'pai'], swaps: ['s24-filhos', 's24-pai'], points: ['Mais velho / velha: older. Filhos can mean sons or children.'] },
  { title: 'Friends', anchor: 's24-amiga', focus: ['melhor', 'amigo', 'namorado'], swaps: ['s24-amigos', 's24-namorado'], points: ['Melhor amigo / amiga: best friend.'] },
]);

const saying = (title: string, anchor: string, swaps: string[], points: string[]): Omit<Stop, 'id'> => ({
  title, adds: 'sentence', anchor, focus: [], swaps, build: [anchor], points,
});

export const unit25: Unit = {
  id: 25,
  section: 'Sayings',
  title: 'Portuguese sayings',
  anchor: 's25-devagar',
  stops: [
    { id: '25.1', ...saying('Patience', 's25-devagar', ['s25-tarde', 's25-grao'], [
      'Devagar se vai ao longe: "slowly one goes far". Slow and steady wins the race.',
      'Mais vale tarde do que nunca: "it\'s worth more late than never".',
      'Grão a grão enche a galinha o papo: "grain by grain the hen fills her crop". Every little helps.',
    ]) },
    { id: '25.2', ...saying('Risk and luck', 's25-arrisca', ['s25-duas', 's25-roma'], [
      'Quem não arrisca não petisca: "who doesn\'t risk doesn\'t get a snack".',
      'Não há duas sem três: "there\'s no two without three". Said when something happens twice.',
      'Quem tem boca vai a Roma: "who has a mouth gets to Rome". Just ask.',
    ]) },
    { id: '25.3', ...saying('People', 's25-caras', ['s25-macaco', 's25-ferreiro'], [
      'Quem vê caras não vê corações: "who sees faces doesn\'t see hearts".',
      'Cada macaco no seu galho: "each monkey on its own branch".',
      'Em casa de ferreiro, espeto de pau: "in the blacksmith\'s house, a wooden skewer".',
    ]) },
    { id: '25.4', ...saying('Letting go', 's25-aguas', ['s25-pressa', 's25-passaro'], [
      'Águas passadas não movem moinhos: "water that has passed doesn\'t turn mills".',
      'A pressa é inimiga da perfeição: "haste is the enemy of perfection".',
      'Mais vale um pássaro na mão do que dois a voar: "a bird in the hand is worth more than two flying".',
    ]) },
    { id: '25.5', ...saying('Everyday expressions', 's25-navios', ['s25-azeites', 's25-cavalo'], [
      'Ficar a ver navios: "to be left watching ships". To be left with nothing.',
      'Estar com os azeites: "to be with the olive oils". To be grumpy.',
      'Tirar o cavalo da chuva: "to take the horse out of the rain". To give up on an idea.',
    ]) },
  ],
};
