import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '@/constants/theme';

interface CenterBarProps {
  timeLeft: number;
  timeLimit: number;
}

export function CenterBar({ timeLeft, timeLimit }: CenterBarProps) {
  const progress = timeLimit > 0 ? timeLeft / timeLimit : 0;

  const barColor = progress > 0.4
    ? Colors.p2
    : progress > 0.2
    ? '#F5A623'
    : '#FF3B30';

  return (
    <View style={styles.container} pointerEvents="none">
      <Text style={[styles.timer, styles.rotated]}>{timeLeft}</Text>

      <View style={styles.trackWrapper}>
        <View style={styles.track}>
          <View style={[styles.fill, { flex: progress, backgroundColor: barColor }]} />
          <View style={[styles.empty, { flex: 1 - progress }]} />
        </View>
      </View>

      <Text style={styles.timer}>{timeLeft}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.centerBar,
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    gap: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
  timer: {
    fontSize: 26,
    fontWeight: '900',
    color: Colors.timerText,
    fontVariant: ['tabular-nums'],
    width: 32,
    textAlign: 'center',
  },
  rotated: {
    transform: [{ rotate: '180deg' }],
  },
  trackWrapper: {
    flex: 1,
  },
  track: {
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.progressTrack,
    flexDirection: 'row',
    overflow: 'hidden',
  },
  fill: {
    borderRadius: 4,
  },
  empty: {},
});
