import { useCallback } from 'react';
import { Audio } from 'expo-av';
import * as FileSystem from 'expo-file-system';

function generateWav(frequency: number, durationMs: number, amplitude = 0.6): string {
  const sampleRate = 22050;
  const numSamples = Math.floor(sampleRate * durationMs / 1000);
  const dataSize = numSamples * 2;
  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);

  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
  };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, dataSize, true);

  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate;
    const attack = Math.min(1, i / (sampleRate * 0.01));
    const decay = Math.min(1, (numSamples - i) / (sampleRate * 0.05));
    const envelope = Math.min(attack, decay);
    const sample = Math.sin(2 * Math.PI * frequency * t) * amplitude * envelope;
    view.setInt16(44 + i * 2, Math.round(sample * 32767), true);
  }

  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

async function playTone(frequency: number, durationMs: number): Promise<void> {
  try {
    await Audio.setAudioModeAsync({ playsInSilentModeIOS: true });
    const base64 = generateWav(frequency, durationMs);
    const uri = `${FileSystem.cacheDirectory}tone_${frequency}_${durationMs}.wav`;
    await FileSystem.writeAsStringAsync(uri, base64, {
      encoding: FileSystem.EncodingType.Base64,
    });
    const { sound } = await Audio.Sound.createAsync({ uri });
    await sound.playAsync();
    sound.setOnPlaybackStatusUpdate((status) => {
      if (status.isLoaded && status.didJustFinish) {
        sound.unloadAsync();
      }
    });
  } catch {
    // Sound is non-critical — fail silently
  }
}

export function useSounds() {
  const playCountdownBeep = useCallback((n: number) => {
    const freq = n === 1 ? 880 : 660;
    playTone(freq, 120);
  }, []);

  const playGo = useCallback(() => {
    playTone(1047, 280);
  }, []);

  const playRoundEnd = useCallback((winner: 'p1' | 'p2' | 'draw') => {
    if (winner === 'draw') {
      playTone(440, 350);
    } else {
      playTone(523, 200);
      setTimeout(() => playTone(659, 350), 220);
    }
  }, []);

  const playVictory = useCallback(() => {
    playTone(523, 120);
    setTimeout(() => playTone(659, 120), 130);
    setTimeout(() => playTone(784, 120), 260);
    setTimeout(() => playTone(1047, 400), 390);
  }, []);

  return { playCountdownBeep, playGo, playRoundEnd, playVictory };
}
