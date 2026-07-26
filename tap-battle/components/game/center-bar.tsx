import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '@/constants/theme';

interface CenterBarProps {
  timeLeft: number;
  taps: { p1: number; p2: number };
  roundWins: { p1: number; p2: number };
  currentRound: number;
  p1Name: string;
  p2Name: string;
}

export function CenterBar({ timeLeft, taps, roundWins, currentRound, p1Name, p2Name }: CenterBarProps) {
  const totalTaps = taps.p1 + taps.p2;
  const p1Progress = totalTaps === 0 ? 0.5 : taps.p1 / totalTaps;

  return (
    <View style={styles.container} pointerEvents="box-none">
      {/* Progress bar */}
      <View style={styles.progressTrack} pointerEvents="none">
        <View style={[styles.progressFill, { flex: p1Progress }]} />
        <View style={[styles.progressFillP2, { flex: 1 - p1Progress }]} />
      </View>

      {/* Score row */}
      <View style={styles.scoreRow} pointerEvents="none">
        <Text style={styles.scoreText}>{taps.p1}</Text>
        <View style={styles.centerInfo}>
          <Text style={styles.timerText}>{timeLeft}s</Text>
          <Text style={styles.roundText}>R{currentRound} · {roundWins.p1}-{roundWins.p2}</Text>
        </View>
        <Text style={styles.scoreText}>{taps.p2}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.centerBar,
    height: 60,
    justifyContent: 'center',
    paddingHorizontal: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: '#E0E0E0',
  },
  progressTrack: {
    flexDirection: 'row',
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: 6,
  },
  progressFill: {
    backgroundColor: Colors.p1,
  },
  progressFillP2: {
    backgroundColor: Colors.p2,
  },
  scoreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  scoreText: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.scoreText,
    width: 48,
    textAlign: 'center',
  },
  centerInfo: {
    alignItems: 'center',
    flex: 1,
  },
  timerText: {
    fontSize: 18,
    fontWeight: '900',
    color: Colors.timerText,
    lineHeight: 20,
  },
  roundText: {
    fontSize: 11,
    fontWeight: '500',
    color: '#888',
    letterSpacing: 0.5,
  },
});
