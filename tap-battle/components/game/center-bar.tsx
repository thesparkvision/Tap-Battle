import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '@/constants/theme';

interface CenterBarProps {
  timeLeft: number;
}

export function CenterBar({ timeLeft }: CenterBarProps) {
  return (
    <View style={styles.container} pointerEvents="none">
      <Text style={[styles.timer, styles.rotated]}>{timeLeft}</Text>
      <Text style={styles.timer}>{timeLeft}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.centerBar,
    height: 56,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
  timer: {
    fontSize: 28,
    fontWeight: '900',
    color: Colors.timerText,
    fontVariant: ['tabular-nums'],
    letterSpacing: -1,
  },
  rotated: {
    transform: [{ rotate: '180deg' }],
  },
});
