import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useGameEngine } from '@/hooks/use-game-engine';
import { useSounds } from '@/hooks/use-sounds';
import { TapZone } from '@/components/game/tap-zone';
import { CenterBar } from '@/components/game/center-bar';
import { CountdownOverlay } from '@/components/game/countdown-overlay';
import { RoundResultModal } from '@/components/game/round-result-modal';
import { Colors } from '@/constants/theme';
import { GameConfig } from '@/types/game';

export default function GameScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    p1Name: string;
    p2Name: string;
    timeLimit: string;
    tournamentLength: string;
  }>();

  const config: GameConfig = {
    p1Name: params.p1Name ?? 'Player 1',
    p2Name: params.p2Name ?? 'Player 2',
    timeLimit: (Number(params.timeLimit) as GameConfig['timeLimit']) ?? 5,
    tournamentLength: (Number(params.tournamentLength) as GameConfig['tournamentLength']) ?? 1,
  };

  const engine = useGameEngine(config);
  const sounds = useSounds();
  const containerHeightRef = useRef(0);
  const [p1Flash, setP1Flash] = useState(false);
  const [p2Flash, setP2Flash] = useState(false);

  const triggerFlash = useCallback((player: 'p1' | 'p2') => {
    if (player === 'p1') {
      setP1Flash(true);
      setTimeout(() => setP1Flash(false), 80);
    } else {
      setP2Flash(true);
      setTimeout(() => setP2Flash(false), 80);
    }
  }, []);

  const handleTouch = useCallback((e: any) => {
    if (engine.phase !== 'playing') return;
    const h = containerHeightRef.current;
    const { changedTouches } = e.nativeEvent;
    for (let i = 0; i < changedTouches.length; i++) {
      const touch = changedTouches[i];
      const player: 'p1' | 'p2' = touch.locationY < h / 2 ? 'p1' : 'p2';
      engine.handleTap(player);
      triggerFlash(player);
    }
  }, [engine.phase, engine.handleTap, triggerFlash]);

  useEffect(() => {
    if (engine.phase !== 'countdown') return;
    if (typeof engine.countdown === 'number') {
      sounds.playCountdownBeep(engine.countdown);
    } else {
      sounds.playGo();
    }
  }, [engine.countdown, engine.phase]);

  useEffect(() => {
    if (engine.phase === 'playing') {
      sounds.startMusic();
    } else {
      sounds.pauseMusic();
    }
  }, [engine.phase]);

  useEffect(() => {
    if (engine.phase === 'round-end' && engine.roundWinner) {
      sounds.playRoundEnd(engine.roundWinner);
    }
  }, [engine.phase, engine.roundWinner]);

  useEffect(() => {
    if (engine.phase === 'tournament-end') {
      sounds.stopMusic();
      sounds.playVictory();
    }
  }, [engine.phase]);

  if (engine.phase === 'tournament-end') {
    const winner = engine.tournamentWinner;
    const winnerName = winner === 'p1' ? config.p1Name : config.p2Name;
    const winnerBg = winner === 'p1' ? Colors.p1 : Colors.p2;

    return (
      <SafeAreaView style={[styles.victoryContainer, { backgroundColor: winnerBg }]}>
        <StatusBar hidden />
        <View style={styles.victoryContent}>
          <Text style={styles.trophy}>🏆</Text>
          <Text style={styles.championLabel}>WINNER</Text>
          <Text style={styles.championName}>{winnerName}</Text>
        </View>

        <View style={styles.victoryActions}>
          <TouchableOpacity style={styles.playAgainBtn} onPress={engine.resetGame}>
            <Text style={styles.playAgainText}>PLAY AGAIN</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.newGameBtn} onPress={() => router.replace('/')}>
            <Text style={styles.newGameText}>NEW GAME</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <View
      style={styles.gameContainer}
      onLayout={(e) => { containerHeightRef.current = e.nativeEvent.layout.height; }}
      onTouchStart={handleTouch}
    >
      <StatusBar hidden />

      <TapZone
        player="p1"
        tapCount={engine.taps.p1}
        flash={p1Flash}
        playerName={config.p1Name}
      />

      <CenterBar timeLeft={engine.timeLeft} timeLimit={config.timeLimit} />

      <TapZone
        player="p2"
        tapCount={engine.taps.p2}
        flash={p2Flash}
        playerName={config.p2Name}
      />

      <CountdownOverlay
        countdown={engine.countdown}
        visible={engine.phase === 'countdown'}
      />

      <RoundResultModal
        visible={engine.phase === 'round-end'}
        roundWinner={engine.roundWinner}
        taps={engine.taps}
        currentRound={engine.currentRound}
        p1Name={config.p1Name}
        p2Name={config.p2Name}
        isFinalRound={engine.tournamentWinner !== null}
        onContinue={engine.startNextRound}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  gameContainer: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  victoryContainer: {
    flex: 1,
    justifyContent: 'space-between',
    padding: 32,
  },
  victoryContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  trophy: {
    fontSize: 72,
    marginBottom: 8,
  },
  championLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(255,255,255,0.65)',
    letterSpacing: 4,
    textAlign: 'center',
  },
  championName: {
    fontSize: 52,
    fontWeight: '900',
    color: Colors.white,
    textAlign: 'center',
    letterSpacing: -2,
  },
  victoryActions: {
    gap: 12,
  },
  playAgainBtn: {
    backgroundColor: Colors.white,
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: 'center',
  },
  playAgainText: {
    fontSize: 16,
    fontWeight: '900',
    color: Colors.background,
    letterSpacing: 3,
  },
  newGameBtn: {
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  newGameText: {
    fontSize: 16,
    fontWeight: '700',
    color: 'rgba(255,255,255,0.7)',
    letterSpacing: 3,
  },
});
