# Fluxograma

```mermaid
flowchart TD
    A[Usuária abre a página] --> B[Digita o nome]
    B --> C{Nome preenchido?}
    C -->|Não| D[Aviso: Ops, digite seu nome]
    D --> B
    C -->|Sim| E[Sorteia perguntas e alternativas]
    E --> F[Mostra a pergunta]
    F --> G[Marca uma alternativa]
    G --> H[Mostre a resposta]
    H --> I{Acertou?}
    I -->|Sim| J[Soma 1 ponto e avisa]
    I -->|Não| K[Mostra a resposta certa]
    J --> L{Há mais perguntas?}
    K --> L
    L -->|Sim| F
    L -->|Não| M[Resultado e ranking]
    M --> N[Jogar novamente]
    N --> B
```

## Onde cada passo acontece

| Passo | Arquivo |
| --- | --- |
| Troca de telas | `src/components/Trivia.tsx` |
| Nome da jogadora | `src/components/Welcome.tsx` |
| Pergunta e resposta | `src/components/QuestionCard.tsx` |
| Resultado e ranking | `src/components/Result.tsx` |
| Regras da partida | `src/lib/game.ts` |
| Sorteio | `src/lib/shuffle.ts` |
| Ranking no navegador | `src/lib/ranking.ts` |
| Perguntas | `src/data/questions.ts` |
