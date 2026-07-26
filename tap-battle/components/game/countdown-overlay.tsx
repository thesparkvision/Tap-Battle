import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '@/constants/theme';

interface CountdownOverlayProps {
  countdown: number | 'GO';
  visible: boolean;
}

export function CountdownOverlay({ countdown, visible }: CountdownOverlayProps) {
  if (!visible) return null;

  const isGo = countdown === 'GO';

  return (
    <View style={styles.overlay} pointerEvents="box-only">
      <Text style={[styles.countdownText, isGo && styles.goText]}>
        {countdown}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255,255,255,0.92)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  countdownText: {
    fontSize: 120,
    fontWeight: '900',
    color: Colors.timerText,
    lineHeight: 130,
  },
  goText: {
    fontSize: 80,
    color: Colors.p2,
    letterSpacing: 4,
  },
});
