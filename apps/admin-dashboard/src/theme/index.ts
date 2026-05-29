import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    primary: {
      main: '#006d34', // Deep emerald green
      light: '#00cc66', // Bright emerald green
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#a33800', // Cinnabar orange
      dark: '#cd4800',
      contrastText: '#ffffff',
    },
    error: {
      main: '#ba1a1a', // Crimson red
      light: '#ffdad6',
    },
    background: {
      default: '#f9f9fc',
      paper: '#ffffff',
    },
    text: {
      primary: '#1a1c1e', // Deep charcoal
      secondary: '#3c4a3d', // Muted charcoal-olive
    },
    divider: '#bbcbba', // Outline-variant divider
  },
  typography: {
    fontFamily: 'Inter, sans-serif',
    h1: {
      fontSize: '40px',
      lineHeight: '48px',
      fontWeight: 700,
      letterSpacing: '-0.02em',
    },
    h2: {
      fontSize: '32px',
      lineHeight: '40px',
      fontWeight: 700,
      letterSpacing: '-0.02em',
    },
    h3: {
      fontSize: '24px',
      lineHeight: '32px',
      fontWeight: 600,
    },
    h4: {
      fontSize: '20px',
      lineHeight: '28px',
      fontWeight: 600,
    },
    body1: {
      fontSize: '16px',
      lineHeight: '24px',
    },
    body2: {
      fontSize: '14px',
      lineHeight: '20px',
    },
    button: {
      fontSize: '16px',
      lineHeight: '24px',
      fontWeight: 600,
      textTransform: 'none',
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '8px 16px',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          border: '1px solid #bbcbba',
          boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.05)',
        },
      },
    },
  },
});
