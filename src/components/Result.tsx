'use client';

import { useEffect, useRef } from 'react';
import type { RankingEntry } from '@/lib/ranking';
import shared from './Trivia.module.css';
import styles from './Result.module.css';

interface ResultProps extends RankingEntry {
  ranking: RankingEntry[];
  onRestart: () => void;
}

export function Result({ player, score, total, ranking, onRestart }: Readonly<ResultProps>) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => headingRef.current?.focus(), []);

  return (
    <>
      <section className={shared.card}>
        <h2 ref={headingRef} tabIndex={-1} className={styles.score}>
          {player}, você acertou {score} de {total} perguntas.
        </h2>

        <h3 id="ranking" className={styles.heading}>
          Ranking neste navegador
        </h3>
        <ol aria-labelledby="ranking" className={styles.ranking}>
          {ranking.map((entry, index) => (
            <li key={index}>
              {entry.player}: {entry.score} de {entry.total}
            </li>
          ))}
        </ol>
      </section>

      <button type="button" onClick={onRestart} className={`${shared.button} ${shared.blue}`}>
        Jogar novamente
      </button>
    </>
  );
}
