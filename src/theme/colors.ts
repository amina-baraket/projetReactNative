export type ThemeMode = 'light' | 'dark';

export const colors = {
  light: {
    bg: '#FFFFFF',
    card: '#FFFFFF',
    text: '#1B1B1B',
    subText: '#7A7A7A',
    border: '#EDEDED',
    muted: '#F6F6F6',
    primary: '#0C3B2E',
    shadow: '#000000',
    danger: '#E53935',
  },
  dark: {
    bg: '#0B0F0E',
    card: '#121A18',
    text: '#F2F4F4',
    subText: '#A6ADAB',
    border: '#1E2A27',
    muted: '#0F1513',
    primary: '#2FE2B2',
    shadow: '#000000',
    danger: '#FF6B6B',
  },
} as const;


export type ThemeColors = typeof colors.light | typeof colors.dark;
