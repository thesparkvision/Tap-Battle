export type GamePhase = 'idle' | 'countdown' | 'playing' | 'round-end' | 'tournament-end';

export interface GameConfig {
  p1Name: string;
  p2Name: string;
  timeLimit: 20 | 30 | 60;
  tournamentLength: 1 | 3 | 5;
}

export interface GameEngine {
  phase: GamePhase;
  countdown: number | 'GO';
  timeLeft: number;
  taps: { p1: number; p2: number };
  roundWins: { p1: number; p2: number };
  currentRound: number;
  roundWinner: 'p1' | 'p2' | 'draw' | null;
  tournamentWinner: 'p1' | 'p2' | null;
  handleTap: (player: 'p1' | 'p2') => void;
  startNextRound: () => void;
  resetGame: () => void;
}
