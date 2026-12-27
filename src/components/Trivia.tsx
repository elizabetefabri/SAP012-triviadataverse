'use client';

import Image from 'next/image';
import { useReducer, useState } from 'react';
import { QUESTIONS } from '@/data/questions';
import { gameReducer, INITIAL_STATE, isCorrect, prepareQuestions } from '@/lib/game';
import { saveResult, type RankingEntry } from '@/lib/ranking';
import { asset } from '@/lib/asset';
import { QuestionCard } from './QuestionCard';
import { Result } from './Result';
import { Welcome } from './Welcome';
import styles from './Trivia.module.css';

export function Trivia() {
  const [game, dispatch] = useReducer(gameReducer, INITIAL_STATE);
  const [ranking, setRanking] = useState<RankingEntry[]>([]);
  const question = game.questions[game.current];
  const isLast = game.current === game.questions.length - 1;

  function handleStart(player: string) {
    dispatch({ type: 'start', player, questions: prepareQuestions(QUESTIONS) });
  }

  function handleNext() {
    if (isLast) {
      const { player, score, questions } = game;
      setRanking(saveResult({ player, score, total: questions.length }));
    }
    dispatch({ type: 'next' });
  }

  if (game.phase === 'welcome') {
    return <Welcome initialName={game.player} onStart={handleStart} />;
  }

  return (
    <>
      <Image src={asset('/img/logo.png')} alt="" width={140} height={153} priority className={styles.logo} />
      <h1 className={styles.title}>Adivinha aí?</h1>

      {game.phase === 'result' ? (
        <Result
          player={game.player}
          score={game.score}
          total={game.questions.length}
          ranking={ranking}
          onRestart={() => dispatch({ type: 'restart' })}
        />
      ) : (
        <QuestionCard
          key={question.id}
          question={question}
          position={game.current + 1}
          total={game.questions.length}
          selected={game.selected}
          feedback={game.phase === 'answered' ? isCorrect(game) : null}
          isLast={isLast}
          onSelect={(option) => dispatch({ type: 'select', option })}
          onCheck={() => dispatch({ type: 'check' })}
          onNext={handleNext}
        />
      )}
    </>
  );
}
