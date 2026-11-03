/**
 * Central color definitions for the application.
 *
 * This is the single source of truth for brand colors. Components should never
 * hardcode hex values directly; they should consume these tokens through the
 * MUI theme (e.g. `theme.palette.primary.main`) or, when unavoidable, by
 * importing from here.
 *
 * The palette is intentionally restrained: deep ink navy, warm gold, and
 * neutral stone tones to convey a premium, trustworthy, collectible feel.
 */

export const palette = {
  // Deep, authoritative navy - the primary brand color.
  ink: {
    900: '#0E1627',
    800: '#111B2E',
    700: '#1A273F',
    600: '#24344F',
    500: '#324765',
  },

  // Warm metallic gold - used sparingly as the accent for a luxurious feel.
  gold: {
    700: '#9A7B2E',
    600: '#B8942F',
    500: '#C9A227',
    400: '#D8B95C',
    300: '#E7D08A',
    100: '#F5ECCB',
  },

  // Neutral stone/paper tones for backgrounds and surfaces.
  stone: {
    900: '#1C1B19',
    700: '#4A4842',
    500: '#78756C',
    300: '#CFCBC0',
    200: '#E6E2D8',
    100: '#F4F1EA',
    50: '#FAF8F3',
  },

  white: '#FFFFFF',
  black: '#000000',

  success: '#2E7D4F',
  warning: '#B8842F',
  error: '#9B2C2C',
  info: '#2A5C8A',
} as const;

export type AppPalette = typeof palette;
