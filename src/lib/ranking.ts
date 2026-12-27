export interface RankingEntry {
  player: string;
  score: number;
  total: number;
}

const KEY = 'trivia-ranking';
const LIMIT = 5;

function isEntry(value: unknown): value is RankingEntry {
  const entry = value as RankingEntry | null;
  return (
    typeof entry?.player === 'string' &&
    typeof entry.score === 'number' &&
    typeof entry.total === 'number'
  );
}

/** Da maior para a menor pontuação; no empate, quem jogou antes fica na frente. */
export function addToRanking(ranking: RankingEntry[], entry: RankingEntry): RankingEntry[] {
  return [...ranking, entry].sort((a, b) => b.score - a.score).slice(0, LIMIT);
}

export function readRanking(): RankingEntry[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(saved) ? saved.filter(isEntry) : [];
  } catch {
    return [];
  }
}

/** Guarda o resultado e devolve o ranking atualizado, mesmo se o navegador recusar gravar. */
export function saveResult(entry: RankingEntry): RankingEntry[] {
  const ranking = addToRanking(readRanking(), entry);
  try {
    localStorage.setItem(KEY, JSON.stringify(ranking));
  } catch {
    // Navegação privada ou espaço cheio: o ranking vale só para esta partida
  }
  return ranking;
}
