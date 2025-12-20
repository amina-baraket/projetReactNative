import React, { createContext, useContext, useMemo, useState } from 'react';
import { Appearance, ColorSchemeName } from 'react-native';
import { colors, ThemeColors, ThemeMode } from './colors';

type Theme = {
  mode: ThemeMode;
  c: ThemeColors;
  toggle: () => void;
  setMode: (m: ThemeMode) => void;
};

const ThemeContext = createContext<Theme | null>(null);

const schemeToMode = (scheme: ColorSchemeName | null | undefined): ThemeMode =>
  scheme === 'dark' ? 'dark' : 'light';

export const ThemeProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const systemMode = schemeToMode(Appearance.getColorScheme()); // ✅ ما عادش error
  const [mode, setMode] = useState<ThemeMode>(systemMode);

  const value = useMemo<Theme>(() => {
    return {
      mode,
      c: colors[mode], 
      toggle: () => setMode((p) => (p === 'dark' ? 'light' : 'dark')),
      setMode,
    };
  }, [mode]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
};
