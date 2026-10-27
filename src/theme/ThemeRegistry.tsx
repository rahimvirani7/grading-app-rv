'use client';

import * as React from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import EmotionCacheProvider from './EmotionCacheProvider';
import { theme } from './theme';

/**
 * Application-level theme registry.
 *
 * Wraps the app in the Emotion cache (for App Router SSR/static export),
 * the MUI ThemeProvider (single theme instance), and CssBaseline for a
 * consistent cross-browser baseline. Mounted once in the root layout so the
 * theme is never duplicated between pages.
 */
export default function ThemeRegistry({ children }: { children: React.ReactNode }) {
  return (
    <EmotionCacheProvider options={{ key: 'mui', prepend: true }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </EmotionCacheProvider>
  );
}
