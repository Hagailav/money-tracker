import {
  createContext, ReactNode, useContext, useEffect, useMemo, useState
} from 'react';
import { ThemeProvider } from '@mui/material';
import createAppTheme from './createAppTheme';

interface IColorModeContext {
  isDarkMode: boolean;
  toggleColorMode: () => void;
}

interface ThemeProviderProps {
  children: ReactNode;
}

const STORAGE_KEY = 'colorMode';

const ColorModeContext = createContext<IColorModeContext>(
  {} as IColorModeContext
);

const getInitialMode = () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) return saved === 'dark';
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
};

export const AppThemeProvider = ({ children }: ThemeProviderProps) => {
  const [isDarkMode, setIsDarkMode] = useState(getInitialMode);

  const toggleColorMode = () => {
    setIsDarkMode((prev) => {
      localStorage.setItem(STORAGE_KEY, prev ? 'light' : 'dark');
      return !prev;
    });
  };

  const theme = useMemo(() => createAppTheme(isDarkMode ? 'dark' : 'light'), [isDarkMode]);

  // Keep the mobile browser / installed PWA status bar in sync with the theme.
  useEffect(() => {
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme.palette.background.paper);
  }, [theme]);

  return (
    <ColorModeContext.Provider value={{ isDarkMode, toggleColorMode }}>
      <ThemeProvider theme={theme}>{children}</ThemeProvider>
    </ColorModeContext.Provider>
  );
};

export const useColorMode = () => useContext(ColorModeContext);
