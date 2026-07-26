import { useCallback, useEffect, useRef } from 'react';
import { Audio, AVPlaybackSource } from 'expo-av';

const SOURCES: Record<string, AVPlaybackSource> = {
  beep: require('@/assets/sounds/beep.ogg'),
  beepHigh: require('@/assets/sounds/beep_high.ogg'),
  go: require('@/assets/sounds/go.ogg'),
  win: require('@/assets/sounds/win.ogg'),
  draw: require('@/assets/sounds/draw.ogg'),
  victory: require('@/assets/sounds/victory.ogg'),
};

async function playSound(source: AVPlaybackSource): Promise<void> {
  try {
    await Audio.setAudioModeAsync({ playsInSilentModeIOS: true });
    const { sound } = await Audio.Sound.createAsync(source);
    await sound.playAsync();
    sound.setOnPlaybackStatusUpdate((status) => {
      if (status.isLoaded && status.didJustFinish) {
        sound.unloadAsync();
      }
    });
  } catch {
    // Non-critical — fail silently
  }
}

export function useSounds() {
  const playCountdownBeep = useCallback((n: number) => {
    playSound(n === 1 ? SOURCES.beepHigh : SOURCES.beep);
  }, []);

  const playGo = useCallback(() => {
    playSound(SOURCES.go);
  }, []);

  const playRoundEnd = useCallback((winner: 'p1' | 'p2' | 'draw') => {
    playSound(winner === 'draw' ? SOURCES.draw : SOURCES.win);
  }, []);

  const playVictory = useCallback(() => {
    playSound(SOURCES.victory);
  }, []);

  return { playCountdownBeep, playGo, playRoundEnd, playVictory };
}
