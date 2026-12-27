'use client';

import Image from 'next/image';
import { useState, type FormEvent } from 'react';
import { asset } from '@/lib/asset';
import shared from './Trivia.module.css';
import styles from './Welcome.module.css';

interface WelcomeProps {
  initialName: string;
  onStart: (name: string) => void;
}

export function Welcome({ initialName, onStart }: Readonly<WelcomeProps>) {
  const [name, setName] = useState(initialName);
  const [saved, setSaved] = useState(initialName);
  const [error, setError] = useState('');

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const clean = name.trim();
    setSaved(clean);
    setError(clean ? '' : 'Ops, digite seu nome.');
  }

  function handlePlay() {
    // Quem digitou o nome e foi direto para o jogo não precisa clicar em Salvar
    const player = name.trim();
    if (player) onStart(player);
    else setError('Ops, digite seu nome.');
  }

  return (
    <div className={shared.card}>
      <Image src={asset('/img/logo.png')} alt="" width={100} height={109} priority className={shared.logo} />
      <h1 className={shared.title}>Quiz</h1>

      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="name" className={styles.label}>
          Informe seu nome:
        </label>
        <input
          id="name"
          name="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          maxLength={40}
          autoComplete="given-name"
          aria-invalid={!!error}
          aria-describedby="name-message"
          className={styles.input}
        />
        <button type="submit" className={shared.button}>
          Salvar
        </button>
      </form>

      <p id="name-message" role="status" className={styles.message}>
        {error || (saved && `Olá, ${saved}!`)}
      </p>

      <button type="button" onClick={handlePlay} className={`${shared.button} ${shared.blue}`}>
        Vamos jogar?
      </button>
    </div>
  );
}
