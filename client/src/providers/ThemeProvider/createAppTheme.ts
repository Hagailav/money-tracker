import { alpha, createTheme } from '@mui/material/styles';

type PaletteMode = 'light' | 'dark';

export const brand = {
  coral: '#F87373',
  coralDark: '#E05A5A',
  teal: '#14A39A',
  income: '#1E9E6A',
  expense: '#E5484D',
};

const createAppTheme = (mode: PaletteMode) => {
  const isDark = mode === 'dark';

  return createTheme({
    direction: 'rtl',
    palette: {
      mode,
      primary: { main: brand.coral, dark: brand.coralDark, contrastText: '#ffffff' },
      secondary: { main: brand.teal, contrastText: '#ffffff' },
      success: { main: brand.income },
      error: { main: brand.expense },
      background: isDark
        ? { default: '#0F1115', paper: '#181B21' }
        : { default: '#F5F6FA', paper: '#FFFFFF' },
      divider: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(17,24,39,0.08)',
    },
    shape: { borderRadius: 14 },
    typography: {
      fontFamily: '"Rubik Variable", "Segoe UI", system-ui, sans-serif',
      h1: { fontWeight: 700 },
      h4: { fontWeight: 700 },
      h5: { fontWeight: 700 },
      h6: { fontWeight: 600 },
      button: { fontWeight: 600, textTransform: 'none' },
    },
    components: {
      MuiCard: {
        defaultProps: { elevation: 0 },
        styleOverrides: {
          root: ({ theme }) => ({
            borderRadius: 20,
            border: `1px solid ${theme.palette.divider}`,
            boxShadow: isDark ? 'none' : '0 8px 24px rgba(17, 24, 39, 0.06)',
          }),
        },
      },
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: { root: { borderRadius: 12, paddingInline: 18 } },
      },
      MuiTextField: { defaultProps: { fullWidth: true } },
      MuiOutlinedInput: { styleOverrides: { root: { borderRadius: 12 } } },
      MuiDialog: { styleOverrides: { paper: { borderRadius: 20 } } },
      MuiAppBar: {
        defaultProps: { elevation: 0, color: 'inherit' },
        styleOverrides: {
          root: ({ theme }) => ({
            backgroundColor: alpha(theme.palette.background.paper, 0.85),
            backdropFilter: 'blur(12px)',
            borderBottom: `1px solid ${theme.palette.divider}`,
          }),
        },
      },
      MuiBottomNavigationAction: {
        styleOverrides: { root: { minWidth: 0 } },
      },
    },
  });
};

export default createAppTheme;
