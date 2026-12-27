'use client';

import { useEffect, useRef } from 'react';
import type { GameQuestion } from '@/lib/game';
import shared from './Trivia.module.css';
import styles from './QuestionCard.module.css';

const LETTERS = ['a', 'b', 'c', 'd'];

interface QuestionCardProps {
  question: GameQuestion;
  position: number;
  total: number;
  selected: string | null;
  /** Nulo enquanto a resposta não foi conferida */
  feedback: boolean | null;
  isLast: boolean;
  onSelect: (option: string) => void;
  onCheck: () => void;
  onNext: () => void;
}

export function QuestionCard({
  question,
  position,
  total,
  selected,
  feedback,
  isLast,
  onSelect,
  onCheck,
  onNext,
}: Readonly<QuestionCardProps>) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const answered = feedback !== null;

  // Pergunta nova: o leitor de tela e o teclado começam por ela
  useEffect(() => headingRef.current?.focus(), []);

  return (
    <>
      <div className={shared.card}>
        <p className={styles.progress}>
          Pergunta {position} de {total}
        </p>
        <h2 id="question" ref={headingRef} tabIndex={-1} className={styles.question}>
          {question.text}
        </h2>

        <div role="radiogroup" aria-labelledby="question">
          {question.options.map((option, index) => (
            <label key={option} className={styles.option}>
              <input
                type="radio"
                name="option"
                value={option}
                checked={selected === option}
                disabled={answered}
                onChange={() => onSelect(option)}
              />
              <span>
                {LETTERS[index]}) {option}
              </span>
            </label>
          ))}
        </div>

        <div role="status" className={styles.status}>
          {answered && (
            <p className={styles.feedback}>
              {feedback ? 'Acertou!' : `Errou. A resposta é: ${question.answer}`}
            </p>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={answered ? onNext : onCheck}
        disabled={!selected}
        className={shared.button}
      >
        {!answered ? 'Mostre a resposta' : isLast ? 'Ver resultado' : 'Próxima pergunta'}
      </button>
    </>
  );
}
