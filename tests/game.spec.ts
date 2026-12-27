import { QUESTIONS } from '@/data/questions';
import {
  gameReducer,
  INITIAL_STATE,
  prepareQuestions,
  type GameAction,
  type GameState,
} from '@/lib/game';
import { addToRanking, readRanking, saveResult } from '@/lib/ranking';
import { shuffle } from '@/lib/shuffle';

const play = (state: GameState, ...actions: GameAction[]) => actions.reduce(gameReducer, state);
const questions = prepareQuestions(QUESTIONS.slice(0, 2));
const started = play(INITIAL_STATE, { type: 'start', player: 'Ana', questions });

describe('shuffle', () => {
  it('mantém os itens e não altera a lista original', () => {
    const list = [1, 2, 3, 4, 5];
    expect(shuffle(list).sort()).toEqual([1, 2, 3, 4, 5]);
    expect(list).toEqual([1, 2, 3, 4, 5]);
    expect(shuffle(list, () => 0)).toEqual([2, 3, 4, 5, 1]);
  });
});

describe('perguntas', () => {
  it('têm id único e quatro alternativas diferentes, com a certa entre elas', () => {
    expect(new Set(QUESTIONS.map((q) => q.id)).size).toBe(QUESTIONS.length);
    for (const { answer, options } of prepareQuestions(QUESTIONS)) {
      expect(new Set(options).size).toBe(4);
      expect(options).toContain(answer);
    }
  });
});

describe('partida', () => {
  it('soma ponto só na resposta certa', () => {
    const right = play(started, { type: 'select', option: questions[0].answer }, { type: 'check' });
    expect(right).toMatchObject({ phase: 'answered', score: 1 });

    const wrong = play(started, { type: 'select', option: 'outra' }, { type: 'check' });
    expect(wrong).toMatchObject({ phase: 'answered', score: 0 });
  });

  it('não confere sem alternativa, nem pontua ou troca depois de conferida', () => {
    expect(play(started, { type: 'check' })).toBe(started);
    expect(play(started, { type: 'next' })).toBe(started);

    const checked = play(started, { type: 'select', option: questions[0].answer }, { type: 'check' });
    expect(play(checked, { type: 'check' })).toBe(checked);
    expect(play(checked, { type: 'select', option: 'outra' })).toBe(checked);
  });

  it('avança, termina na última e recomeça lembrando o nome', () => {
    const answer = (option: string): GameAction[] => [
      { type: 'select', option },
      { type: 'check' },
      { type: 'next' },
    ];
    const second = play(started, ...answer(questions[0].answer));
    expect(second).toMatchObject({ phase: 'question', current: 1, selected: null });

    const end = play(second, ...answer(questions[1].answer));
    expect(end).toMatchObject({ phase: 'result', score: 2 });
    expect(play(end, { type: 'restart' })).toEqual({ ...INITIAL_STATE, player: 'Ana' });
  });
});

describe('ranking', () => {
  const entry = (player: string, score: number) => ({ player, score, total: 10 });
  beforeEach(() => localStorage.clear());

  it('ordena, respeita quem chegou antes e guarda cinco', () => {
    const list = [3, 9, 5, 7, 1].reduce(
      (ranking, score) => addToRanking(ranking, entry(`p${score}`, score)),
      [] as ReturnType<typeof readRanking>,
    );
    expect(addToRanking(list, entry('nova', 9)).map((e) => e.player)).toEqual([
      'p9',
      'nova',
      'p7',
      'p5',
      'p3',
    ]);
  });

  it('grava e lê do navegador', () => {
    saveResult(entry('Ana', 8));
    expect(readRanking()).toEqual([entry('Ana', 8)]);
  });

  it.each(['{quebrado', '{"a":1}', '[1,null]'])('ignora conteúdo inválido: %s', (saved) => {
    localStorage.setItem('trivia-ranking', saved);
    expect(readRanking()).toEqual([]);
  });

  it('funciona mesmo se o navegador recusar gravar', () => {
    const spy = jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('cheio');
    });
    expect(saveResult(entry('Ana', 8))).toEqual([entry('Ana', 8)]);
    spy.mockRestore();
  });
});
