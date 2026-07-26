import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useGameEngine } from '@/hooks/use-game-engine';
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
    timeLimit: (Number(params.timeLimit) as GameConfig['timeLimit']) ?? 30,
    tournamentLength: (Number(params.tournamentLength) as GameConfig['tournamentLength']) ?? 3,
  };

  const engine = useGameEngine(config);

  // Tournament end screen
  if (engine.phase === 'tournament-end') {
    const winner = engine.tournamentWinner;
    const winnerName = winner === 'p1' ? config.p1Name : config.p2Name;
    const winnerColor = winner === 'p1' ? Colors.p1 : Colors.p2;

    return (
      <SafeAreaView style={styles.victoryContainer}>
        <StatusBar hidden />
        <Text style={styles.trophyText}>🏆</Text>
        <Text style={styles.championLabel}>TOURNAMENT{'\n'}CHAMPION</Text>
        <Text style={[styles.championName, { color: winnerColor }]}>{winnerName}</Text>
        <Text style={styles.seriesResult}>
          Final Series: {engine.roundWins.p1} — {engine.roundWins.p2}
        </Text>

        <TouchableOpacity style={styles.playAgainBtn} onPress={engine.resetGame}>
          <Text style={styles.playAgainText}>PLAY AGAIN</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.newGameBtn} onPress={() => router.replace('/')}>
          <Text style={styles.newGameText}>NEW GAME</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const isPlaying = engine.phase === 'playing';
  const showModal = engine.phase === 'round-end';
  const showCountdown = engine.phase === 'countdown';

  return (
    <View style={styles.gameContainer}>
      <StatusBar hidden />

      <TapZone
        player="p1"
        tapCount={engine.taps.p1}
        onTap={() => engine.handleTap('p1')}
        disabled={!isPlaying}
        playerName={config.p1Name}
      />

      <CenterBar
        timeLeft={engine.timeLeft}
        taps={engine.taps}
        roundWins={engine.roundWins}
        currentRound={engine.currentRound}
        p1Name={config.p1Name}
        p2Name={config.p2Name}
      />

      <TapZone
        player="p2"
        tapCount={engine.taps.p2}
        onTap={() => engine.handleTap('p2')}
        disabled={!isPlaying}
        playerName={config.p2Name}
      />

      <CountdownOverlay countdown={engine.countdown} visible={showCountdown} />

      <RoundResultModal
        visible={showModal}
        roundWinner={engine.roundWinner}
        taps={engine.taps}
        roundWins={engine.roundWins}
        currentRound={engine.currentRound}
        p1Name={config.p1Name}
        p2Name={config.p2Name}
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
  // Tournament end styles
  victoryContainer: {
    flex: 1,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  trophyText: {
    fontSize: 72,
    marginBottom: 16,
  },
  championLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#AAA',
    letterSpacing: 4,
    textAlign: 'center',
    marginBottom: 16,
  },
  championName: {
    fontSize: 48,
    fontWeight: '900',
    textAlign: 'center',
    marginBottom: 16,
    letterSpacing: -1,
  },
  seriesResult: {
    fontSize: 16,
    color: '#999',
    fontWeight: '600',
    marginBottom: 56,
  },
  playAgainBtn: {
    backgroundColor: Colors.timerText,
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 48,
    marginBottom: 14,
    width: '100%',
    alignItems: 'center',
  },
  playAgainText: {
    fontSize: 17,
    fontWeight: '900',
    color: Colors.white,
    letterSpacing: 2,
  },
  newGameBtn: {
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 48,
    width: '100%',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E0E0E0',
  },
  newGameText: {
    fontSize: 17,
    fontWeight: '700',
    color: '#AAA',
    letterSpacing: 2,
  },
});
