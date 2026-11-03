import { createTheme } from '@mui/material/styles';
import type { Shadows } from '@mui/material/styles';
import { palette } from './colors';
import { typography } from './typography';

/**
 * Restrained, precise shadow ramp - nothing floaty or SaaS-like. MUI requires
 * exactly 25 entries (index 0 = "none"); typed as a tuple via `Shadows`.
 */
const shadows: Shadows = [
  'none',
  '0 1px 2px rgba(11, 18, 32, 0.06)',
  '0 2px 4px rgba(11, 18, 32, 0.06)',
  '0 2px 8px rgba(11, 18, 32, 0.08)',
  '0 4px 12px rgba(11, 18, 32, 0.08)',
  '0 6px 16px rgba(11, 18, 32, 0.10)',
  '0 8px 20px rgba(11, 18, 32, 0.10)',
  '0 10px 24px rgba(11, 18, 32, 0.12)',
  '0 12px 28px rgba(11, 18, 32, 0.12)',
  '0 14px 32px rgba(11, 18, 32, 0.14)',
  '0 16px 36px rgba(11, 18, 32, 0.14)',
  '0 18px 40px rgba(11, 18, 32, 0.16)',
  '0 20px 44px rgba(11, 18, 32, 0.16)',
  '0 22px 48px rgba(11, 18, 32, 0.18)',
  '0 24px 52px rgba(11, 18, 32, 0.18)',
  '0 26px 56px rgba(11, 18, 32, 0.20)',
  '0 28px 60px rgba(11, 18, 32, 0.20)',
  '0 30px 64px rgba(11, 18, 32, 0.22)',
  '0 32px 68px rgba(11, 18, 32, 0.22)',
  '0 34px 72px rgba(11, 18, 32, 0.24)',
  '0 36px 76px rgba(11, 18, 32, 0.24)',
  '0 38px 80px rgba(11, 18, 32, 0.26)',
  '0 40px 84px rgba(11, 18, 32, 0.26)',
  '0 42px 88px rgba(11, 18, 32, 0.28)',
  '0 44px 92px rgba(11, 18, 32, 0.28)',
];

/**
 * The central MUI theme - the single source of truth for the design system.
 *
 * All design decisions (colors, spacing, radius, shadows, component defaults
 * and overrides) live here so that components stay free of scattered design
 * values.
 */
export const theme = createTheme({
  cssVariables: true,
  palette: {
    mode: 'light',
    primary: {
      main: palette.ink[800],
      light: palette.ink[600],
      dark: palette.ink[900],
      contrastText: palette.white,
    },
    secondary: {
      main: palette.gold[500],
      light: palette.gold[400],
      dark: palette.gold[700],
      contrastText: palette.ink[900],
    },
    background: {
      default: palette.stone[50],
      paper: palette.white,
    },
    text: {
      primary: palette.ink[900],
      secondary: palette.stone[700],
    },
    divider: palette.stone[200],
    success: { main: palette.success },
    warning: { main: palette.warning },
    error: { main: palette.error },
    info: { main: palette.info },
    grey: {
      50: palette.stone[50],
      100: palette.stone[100],
      200: palette.stone[200],
      300: palette.stone[300],
      500: palette.stone[500],
      700: palette.stone[700],
      900: palette.stone[900],
    },
  },

  typography,

  shape: {
    borderRadius: 4,
  },

  spacing: 8,

  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
    },
  },

  shadows,

  components: {
    MuiCssBaseline: {
      styleOverrides: {
        'html, body': {
          scrollBehavior: 'smooth',
        },
        '@media (prefers-reduced-motion: reduce)': {
          'html, body': {
            scrollBehavior: 'auto',
          },
          '*, *::before, *::after': {
            animationDuration: '0.001ms !important',
            animationIterationCount: '1 !important',
            transitionDuration: '0.001ms !important',
          },
        },
      },
    },

    MuiContainer: {
      defaultProps: {
        maxWidth: 'lg',
      },
    },

    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 2,
          paddingInline: 24,
          paddingBlock: 10,
        },
      },
      // MUI v9 removed the `containedPrimary` / `outlinedPrimary` style-override
      // slots. Variant + color combinations are now targeted via `variants`.
      variants: [
        {
          props: { variant: 'contained', color: 'primary' },
          style: {
            '&:hover': {
              backgroundColor: palette.ink[900],
            },
          },
        },
        {
          props: { variant: 'contained', color: 'secondary' },
          style: {
            color: palette.ink[900],
            '&:hover': {
              backgroundColor: palette.gold[600],
            },
          },
        },
        {
          props: { variant: 'outlined', color: 'primary' },
          style: {
            borderColor: palette.stone[300],
            color: palette.ink[800],
            '&:hover': {
              borderColor: palette.ink[800],
              backgroundColor: 'transparent',
            },
          },
        },
      ],
    },

    MuiPaper: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
        outlined: {
          borderColor: palette.stone[200],
        },
      },
    },

    MuiCard: {
      defaultProps: {
        elevation: 0,
        variant: 'outlined',
      },
      styleOverrides: {
        root: {
          borderColor: palette.stone[200],
          borderRadius: 4,
        },
      },
    },

    MuiTextField: {
      defaultProps: {
        variant: 'outlined',
      },
    },

    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 2,
          backgroundColor: palette.white,
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: palette.stone[300],
          },
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: palette.stone[500],
          },
        },
      },
    },

    MuiAccordion: {
      defaultProps: {
        disableGutters: true,
        elevation: 0,
        square: true,
      },
      styleOverrides: {
        root: {
          border: `1px solid ${palette.stone[200]}`,
          borderBottom: 'none',
          '&:last-of-type': {
            borderBottom: `1px solid ${palette.stone[200]}`,
          },
          '&::before': {
            display: 'none',
          },
          '&.Mui-expanded': {
            backgroundColor: palette.stone[50],
          },
        },
      },
    },

    MuiAccordionSummary: {
      styleOverrides: {
        root: {
          paddingInline: 24,
          minHeight: 64,
        },
        content: {
          marginBlock: 16,
        },
      },
    },

    MuiAccordionDetails: {
      styleOverrides: {
        root: {
          paddingInline: 24,
          paddingBottom: 24,
          paddingTop: 0,
        },
      },
    },

    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 2,
          fontWeight: 600,
          letterSpacing: '0.04em',
        },
      },
    },

    MuiAppBar: {
      defaultProps: {
        elevation: 0,
        color: 'transparent',
      },
    },

    MuiLink: {
      defaultProps: {
        underline: 'none',
      },
    },
  },
});
