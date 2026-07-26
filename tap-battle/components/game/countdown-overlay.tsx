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
      <Text style={[styles.number, isGo && styles.go]}>
        {countdown}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.88)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  number: {
    fontSize: 128,
    fontWeight: '900',
    color: Colors.white,
    lineHeight: 136,
  },
  go: {
    fontSize: 72,
    color: Colors.p2,
    letterSpacing: 8,
  },
});
