import { Platform } from 'react-native';

export const Colors = {
  p1: '#FF6B6B',
  p2: '#4ECDC4',
  p1Dark: '#E85555',
  p2Dark: '#3AB5AC',
  background: '#FFFFFF',
  centerBar: '#F5F5F5',
  timerText: '#1A1A1A',
  scoreText: '#1A1A1A',
  white: '#FFFFFF',
  modalOverlay: 'rgba(0,0,0,0.5)',
  progressTrack: '#E0E0E0',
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
