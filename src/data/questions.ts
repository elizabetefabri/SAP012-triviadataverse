export interface Question {
  id: string;
  text: string;
  answer: string;
  /** Três alternativas erradas. A certa entra no sorteio junto com elas. */
  wrong: [string, string, string];
}

export const QUESTIONS: Question[] = [
  {
    id: 'iphone',
    text: 'Quem apresentou o primeiro iPhone, em 2007?',
    answer: 'Steve Jobs',
    wrong: ['Albert Einstein', 'Pato Donald', 'Bill Gates'],
  },
  {
    id: 'chatgpt',
    text: 'Qual empresa desenvolveu o ChatGPT?',
    answer: 'OpenAI',
    wrong: ['Google', 'Apple', 'Nokia'],
  },
  {
    id: 'email',
    text: 'Qual serviço de e-mail pertence à Microsoft?',
    answer: 'Outlook',
    wrong: ['Gmail', 'Yahoo Mail', 'iCloud Mail'],
  },
  {
    id: 'programadora',
    text: 'Quem é considerada a primeira programadora da história?',
    answer: 'Ada Lovelace',
    wrong: ['Marie Curie', 'Frida Kahlo', 'Amelia Earhart'],
  },
  {
    id: 'linux',
    text: 'Quem criou o núcleo do Linux?',
    answer: 'Linus Torvalds',
    wrong: ['Mark Zuckerberg', 'Tim Berners-Lee', 'Steve Wozniak'],
  },
  {
    id: 'angular',
    text: 'Qual empresa mantém o Angular?',
    answer: 'Google',
    wrong: ['Meta', 'Microsoft', 'Amazon'],
  },
  {
    id: 'byte',
    text: 'Quantos bits tem um byte?',
    answer: '8',
    wrong: ['2', '10', '100'],
  },
  {
    id: 'css',
    text: 'Qual propriedade do CSS muda a cor do texto?',
    answer: 'color',
    wrong: ['font-color', 'text-style', 'background'],
  },
  {
    id: 'git',
    text: 'Para que serve o Git?',
    answer: 'Controlar versões de arquivos',
    wrong: ['Editar fotos', 'Enviar e-mails', 'Criar bancos de dados'],
  },
  {
    id: 'html',
    text: 'O que o HTML define em uma página?',
    answer: 'A estrutura do conteúdo',
    wrong: ['A velocidade da internet', 'A senha da usuária', 'O tamanho do monitor'],
  },
];
