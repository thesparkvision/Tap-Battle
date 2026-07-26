import { useState, useEffect, useRef, useCallback } from 'react';
import { GameConfig, GameEngine, GamePhase } from '@/types/game';

export function useGameEngine(config: GameConfig): GameEngine {
  const [phase, setPhase] = useState<GamePhase>('idle');
  const [countdown, setCountdown] = useState<number | 'GO'>(3);
  const [timeLeft, setTimeLeft] = useState<number>(config.timeLimit);
  const [taps, setTaps] = useState({ p1: 0, p2: 0 });
  const [roundWins, setRoundWins] = useState({ p1: 0, p2: 0 });
  const [currentRound, setCurrentRound] = useState(1);
  const [roundWinner, setRoundWinner] = useState<'p1' | 'p2' | 'draw' | null>(null);
  const [tournamentWinner, setTournamentWinner] = useState<'p1' | 'p2' | null>(null);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const endTimeRef = useRef<number>(0);

  const clearTimer = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const startCountdown = useCallback(() => {
    setPhase('countdown');
    setCountdown(3);
    setTaps({ p1: 0, p2: 0 });
    setTimeLeft(config.timeLimit);
    setRoundWinner(null);

    let count = 3;
    const countInterval = setInterval(() => {
      count -= 1;
      if (count > 0) {
        setCountdown(count);
      } else if (count === 0) {
        setCountdown('GO');
      } else {
        clearInterval(countInterval);
        endTimeRef.current = Date.now() + config.timeLimit * 1000;
        setPhase('playing');

        intervalRef.current = setInterval(() => {
          const remaining = Math.ceil((endTimeRef.current - Date.now()) / 1000);
          if (remaining <= 0) {
            setTimeLeft(0);
            clearTimer();
            setPhase('round-end');
          } else {
            setTimeLeft(remaining);
          }
        }, 100);
      }
    }, 1000);
  }, [config.timeLimit]);

  // Determine round winner and check tournament — but do NOT auto-advance phase to tournament-end.
  // Phase stays 'round-end' so the modal shows. startNextRound() handles the transition.
  useEffect(() => {
    if (phase !== 'round-end') return;

    setTaps(currentTaps => {
      let winner: 'p1' | 'p2' | 'draw';
      if (currentTaps.p1 > currentTaps.p2) winner = 'p1';
      else if (currentTaps.p2 > currentTaps.p1) winner = 'p2';
      else winner = 'draw';

      setRoundWinner(winner);

      if (winner !== 'draw') {
        setRoundWins(prev => {
          const updated = { ...prev, [winner as 'p1' | 'p2']: prev[winner as 'p1' | 'p2'] + 1 };
          const winsNeeded = Math.ceil(config.tournamentLength / 2);
          if (updated[winner as 'p1' | 'p2'] >= winsNeeded) {
            setTournamentWinner(winner as 'p1' | 'p2');
          }
          return updated;
        });
      }

      return currentTaps;
    });
  }, [phase, config.tournamentLength]);

  useEffect(() => {
    startCountdown();
    return clearTimer;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleTap = useCallback((player: 'p1' | 'p2') => {
    if (phase !== 'playing') return;
    setTaps(prev => ({ ...prev, [player]: prev[player] + 1 }));
  }, [phase]);

  // On tap: if tournament is over → go to tournament-end, else → start next round
  const startNextRound = useCallback(() => {
    if (phase !== 'round-end') return;
    if (tournamentWinner !== null) {
      setPhase('tournament-end');
      return;
    }
    setCurrentRound(r => r + 1);
    startCountdown();
  }, [phase, tournamentWinner, startCountdown]);

  const resetGame = useCallback(() => {
    clearTimer();
    setCountdown(3);
    setTimeLeft(config.timeLimit);
    setTaps({ p1: 0, p2: 0 });
    setRoundWins({ p1: 0, p2: 0 });
    setCurrentRound(1);
    setRoundWinner(null);
    setTournamentWinner(null);
    setTimeout(startCountdown, 100);
  }, [config.timeLimit, startCountdown]);

  return {
    phase,
    countdown,
    timeLeft,
    taps,
    roundWins,
    currentRound,
    roundWinner,
    tournamentWinner,
    handleTap,
    startNextRound,
    resetGame,
  };
}
