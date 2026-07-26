import React, { useCallback, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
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

  const handleTouch = useCallback(() => {
    onTap();
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setFlash(true);
    setTimeout(() => setFlash(false), 80);
  }, [onTap]);

  const zoneBg = player === 'p1' ? Colors.p1Zone : Colors.p2Zone;
  const flashBg = player === 'p1' ? Colors.p1Dark : Colors.p2Dark;
  const accentColor = player === 'p1' ? Colors.p1 : Colors.p2;

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: flash ? flashBg : zoneBg },
        player === 'p1' && styles.rotated,
      ]}
      onStartShouldSetResponder={() => !disabled}
      onResponderGrant={handleTouch}
    >
      <View style={styles.content}>
        <Text style={[styles.tapCount, { color: accentColor, fontVariant: ['tabular-nums'] }]}>
          {tapCount}
        </Text>
        <Text style={styles.tapHint}>TAP</Text>
      </View>
      <Text style={styles.playerName}>{playerName.toUpperCase()}</Text>
    </View>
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
  },
  tapCount: {
    fontSize: 112,
    fontWeight: '900',
    lineHeight: 120,
  },
  tapHint: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.muted,
    letterSpacing: 6,
    marginTop: -8,
  },
  playerName: {
    position: 'absolute',
    bottom: 20,
    fontSize: 11,
    fontWeight: '700',
    color: Colors.muted,
    letterSpacing: 3,
  },
});
