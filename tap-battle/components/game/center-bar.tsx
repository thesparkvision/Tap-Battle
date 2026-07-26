import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '@/constants/theme';

interface CenterBarProps {
  timeLeft: number;
}

export function CenterBar({ timeLeft }: CenterBarProps) {
  return (
    <View style={styles.container} pointerEvents="none">
      <Text style={styles.timer}>{timeLeft}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.centerBar,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
  timer: {
    fontSize: 32,
    fontWeight: '900',
    color: Colors.timerText,
    fontVariant: ['tabular-nums'],
    letterSpacing: -1,
  },
});
