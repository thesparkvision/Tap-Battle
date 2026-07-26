import React, { useCallback, useState } from 'react';
import { Pressable, Text, StyleSheet, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { Colors } from '@/constants/theme';

interface TapZoneProps {
  player: 'p1' | 'p2';
  tapCount: number;
  onTap: () => void;
  disabled: boolean;
  playerName: string;
}

export function TapZone({ player, tapCount, onTap, disabled, playerName }: TapZoneProps) {
  const [flash, setFlash] = useState(false);

  const handlePress = useCallback(() => {
    if (disabled) return;
    onTap();
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setFlash(true);
    setTimeout(() => setFlash(false), 80);
  }, [disabled, onTap]);

  const bgColor = player === 'p1' ? Colors.p1 : Colors.p2;
  const flashColor = player === 'p1' ? Colors.p1Dark : Colors.p2Dark;

  return (
    <Pressable
      style={[
        styles.container,
        { backgroundColor: flash ? flashColor : bgColor },
        player === 'p1' && styles.rotated,
      ]}
      onPress={handlePress}
    >
      <View style={styles.content}>
        <Text style={styles.playerName}>{playerName}</Text>
        <Text style={styles.tapCount}>{tapCount}</Text>
        <Text style={styles.tapHint}>TAP!</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rotated: {
    transform: [{ rotate: '180deg' }],
  },
  content: {
    alignItems: 'center',
    gap: 8,
  },
  playerName: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.white,
    opacity: 0.85,
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  tapCount: {
    fontSize: 72,
    fontWeight: '900',
    color: Colors.white,
    lineHeight: 80,
  },
  tapHint: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.white,
    opacity: 0.6,
    letterSpacing: 4,
  },
});
