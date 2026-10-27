import type { ThemeOptions } from '@mui/material/styles';

/**
 * Typography system.
 *
 * We pair a classic serif display face for headings (authority, heritage)
 * with a clean sans-serif for body copy (clarity, modernity). The actual font
 * family CSS variables are provided by `next/font` in the root layout, so here
 * we only reference the variable names.
 */

const serif =
  'var(--font-serif), "Playfair Display", Georgia, "Times New Roman", serif';
const serifAlt =
  'var(--font-serif-alt), "Source Serif 4", Georgia, "Times New Roman", serif';
const sans =
  'var(--font-sans), "Inter", system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';

export const fontFamilies = { serif, serifAlt, sans } as const;

export const typography: ThemeOptions['typography'] = {
  fontFamily: sans,
  htmlFontSize: 16,
  fontWeightLight: 300,
  fontWeightRegular: 400,
  fontWeightMedium: 500,
  fontWeightBold: 700,

  h1: {
    fontFamily: serif,
    fontWeight: 600,
    fontSize: 'clamp(2.5rem, 5vw, 4rem)',
    lineHeight: 1.08,
    letterSpacing: '-0.015em',
  },
  h2: {
    fontFamily: serif,
    fontWeight: 600,
    fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
    lineHeight: 1.15,
    letterSpacing: '-0.01em',
  },
  h3: {
    fontFamily: serif,
    fontWeight: 600,
    fontSize: 'clamp(1.5rem, 2.5vw, 2rem)',
    lineHeight: 1.2,
  },
  h4: {
    fontFamily: serifAlt,
    fontWeight: 600,
    fontSize: '1.5rem',
    lineHeight: 1.25,
  },
  h5: {
    fontFamily: sans,
    fontWeight: 600,
    fontSize: '1.25rem',
    lineHeight: 1.3,
  },
  h6: {
    fontFamily: sans,
    fontWeight: 600,
    fontSize: '1.0625rem',
    lineHeight: 1.4,
    letterSpacing: '0.01em',
  },
  subtitle1: {
    fontFamily: sans,
    fontWeight: 500,
    fontSize: '1.125rem',
    lineHeight: 1.6,
  },
  subtitle2: {
    fontFamily: sans,
    fontWeight: 600,
    fontSize: '0.9375rem',
    lineHeight: 1.5,
    letterSpacing: '0.02em',
  },
  body1: {
    fontFamily: sans,
    fontWeight: 400,
    fontSize: '1rem',
    lineHeight: 1.7,
  },
  body2: {
    fontFamily: sans,
    fontWeight: 400,
    fontSize: '0.9375rem',
    lineHeight: 1.65,
  },
  button: {
    fontFamily: sans,
    fontWeight: 600,
    fontSize: '0.875rem',
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
  },
  caption: {
    fontFamily: sans,
    fontWeight: 400,
    fontSize: '0.8125rem',
    lineHeight: 1.5,
    letterSpacing: '0.02em',
  },
  overline: {
    fontFamily: sans,
    fontWeight: 600,
    fontSize: '0.75rem',
    lineHeight: 1.5,
    letterSpacing: '0.18em',
    textTransform: 'uppercase',
  },
};
