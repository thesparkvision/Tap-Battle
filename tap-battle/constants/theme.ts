import { Platform } from 'react-native';

export const Colors = {
  p1: '#FF6B6B',
  p2: '#4ECDC4',
  p1Dark: '#E85555',
  p2Dark: '#3AB5AC',
  p1Zone: '#1F0A0A',
  p2Zone: '#091A19',
  background: '#0F0F0F',
  surface: '#1A1A1A',
  centerBar: '#141414',
  timerText: '#FFFFFF',
  scoreText: '#FFFFFF',
  white: '#FFFFFF',
  modalOverlay: 'rgba(0,0,0,0.85)',
  progressTrack: '#2A2A2A',
  muted: '#555555',
  border: '#2A2A2A',
};

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
