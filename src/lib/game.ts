import type { Question } from '@/data/questions';
import { shuffle } from './shuffle';

export interface GameQuestion {
  id: string;
  text: string;
  answer: string;
  options: string[];
}

export type Phase = 'welcome' | 'question' | 'answered' | 'result';

export interface GameState {
  phase: Phase;
  player: string;
  questions: GameQuestion[];
  current: number;
  selected: string | null;
  score: number;
}

export type GameAction =
  | { type: 'start'; player: string; questions: GameQuestion[] }
  | { type: 'select'; option: string }
  | { type: 'check' }
  | { type: 'next' }
  | { type: 'restart' };

export const INITIAL_STATE: GameState = {
  phase: 'welcome',
  player: '',
  questions: [],
  current: 0,
  selected: null,
  score: 0,
};

/** Sorteia a ordem das perguntas e das alternativas de cada uma. */
export function prepareQuestions(questions: Question[], random?: () => number): GameQuestion[] {
  return shuffle(questions, random).map(({ id, text, answer, wrong }) => ({
    id,
    text,
    answer,
    options: shuffle([answer, ...wrong], random),
  }));
}

export function isCorrect(state: GameState): boolean {
  return state.selected === state.questions[state.current]?.answer;
}

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'start':
      return {
        ...INITIAL_STATE,
        phase: 'question',
        player: action.player,
        questions: action.questions,
      };
    case 'select':
      return state.phase === 'question' ? { ...state, selected: action.option } : state;
    case 'check':
      // Sem alternativa marcada, ou já conferida, não há o que pontuar
      if (state.phase !== 'question' || state.selected === null) return state;
      return { ...state, phase: 'answered', score: state.score + (isCorrect(state) ? 1 : 0) };
    case 'next': {
      if (state.phase !== 'answered') return state;
      const current = state.current + 1;
      return current < state.questions.length
        ? { ...state, phase: 'question', current, selected: null }
        : { ...state, phase: 'result' };
    }
    case 'restart':
      return { ...INITIAL_STATE, player: state.player };
  }
}
