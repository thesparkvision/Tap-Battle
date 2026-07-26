import { useCallback, useEffect, useRef } from 'react';
import { Audio, AVPlaybackSource } from 'expo-av';

const SOURCES = {
  beep: require('@/assets/sounds/beep.ogg') as AVPlaybackSource,
  beepHigh: require('@/assets/sounds/beep_high.ogg') as AVPlaybackSource,
  go: require('@/assets/sounds/go.ogg') as AVPlaybackSource,
  win: require('@/assets/sounds/win.ogg') as AVPlaybackSource,
  draw: require('@/assets/sounds/draw.ogg') as AVPlaybackSource,
  victory: require('@/assets/sounds/victory.ogg') as AVPlaybackSource,
  music: require('@/assets/sounds/music.ogg') as AVPlaybackSource,
};

async function setAudioMode() {
  await Audio.setAudioModeAsync({ playsInSilentModeIOS: true });
}

async function playSound(source: AVPlaybackSource): Promise<void> {
  try {
    await setAudioMode();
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
  const musicRef = useRef<Audio.Sound | null>(null);

  useEffect(() => {
    return () => {
      musicRef.current?.unloadAsync().catch(() => {});
    };
  }, []);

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

  const startMusic = useCallback(async () => {
    try {
      await setAudioMode();
      if (musicRef.current) {
        await musicRef.current.playAsync();
        return;
      }
      const { sound } = await Audio.Sound.createAsync(SOURCES.music, {
        isLooping: true,
        volume: 0.35,
      });
      musicRef.current = sound;
      await sound.playAsync();
    } catch {}
  }, []);

  const pauseMusic = useCallback(async () => {
    try {
      await musicRef.current?.pauseAsync();
    } catch {}
  }, []);

  const stopMusic = useCallback(async () => {
    try {
      if (musicRef.current) {
        await musicRef.current.stopAsync();
        await musicRef.current.unloadAsync();
        musicRef.current = null;
      }
    } catch {}
  }, []);

  return { playCountdownBeep, playGo, playRoundEnd, playVictory, startMusic, pauseMusic, stopMusic };
}
