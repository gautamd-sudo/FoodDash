import React, { createContext, useContext, useState, useEffect } from 'react';
import { Colors, Spacing, Typography, Shapes } from '../tokens';

export type ThemeMode = 'light' | 'dark';

export interface ThemeContextProps {
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
  colors: typeof Colors.light;
  spacing: typeof Spacing;
  shapes: typeof Shapes;
  typography: typeof Typography;
}

const ThemeContext = createContext<ThemeContextProps | undefined>(undefined);

export const ThemeProvider: React.FC<{
  initialMode?: ThemeMode;
  children: React.ReactNode;
}> = ({ initialMode = 'light', children }) => {
  const [themeMode, setThemeMode] = useState<ThemeMode>(initialMode);

  useEffect(() => {
    // Inject custom CSS variables based on active theme colors
    const root = document.documentElement;
    const activeColors = Colors[themeMode];

    Object.entries(activeColors).forEach(([key, value]) => {
      // Convert camelCase to css-variable name (e.g. primaryContainer -> --color-primary-container)
      const cssKey = `--color-${key.replace(/([A-Z])/g, '-$1').toLowerCase()}`;
      root.style.setProperty(cssKey, value as string);
    });

    // Also handle light/dark mode utility classes in Tailwind
    if (themeMode === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
  }, [themeMode]);

  const value: ThemeContextProps = {
    themeMode,
    setThemeMode,
    colors: Colors[themeMode],
    spacing: Spacing,
    shapes: Shapes,
    typography: Typography,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = (): ThemeContextProps => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
