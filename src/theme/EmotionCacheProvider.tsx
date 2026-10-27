'use client';

import * as React from 'react';
import createCache from '@emotion/cache';
import type { EmotionCache, Options as EmotionCacheOptions } from '@emotion/cache';
import { CacheProvider } from '@emotion/react';
import { useServerInsertedHTML } from 'next/navigation';

/**
 * Emotion cache registry for the Next.js App Router.
 *
 * MUI styles with Emotion. To avoid a flash of unstyled content during
 * server rendering / static export, we flush the Emotion style rules into the
 * server-inserted HTML so they are present in the generated markup.
 *
 * This replaces the need for an extra `@mui/material-nextjs` dependency while
 * remaining fully compatible with `output: 'export'`.
 */

export type EmotionCacheProviderProps = {
  options: EmotionCacheOptions;
  children: React.ReactNode;
};

export default function EmotionCacheProvider({
  options,
  children,
}: EmotionCacheProviderProps) {
  const [registry] = React.useState(() => {
    const cache = createCache(options);
    cache.compat = true;

    const prevInsert = cache.insert;
    let inserted: string[] = [];

    cache.insert = (...args) => {
      const serialized = args[1];
      if (cache.inserted[serialized.name] === undefined) {
        inserted.push(serialized.name);
      }
      return prevInsert(...args);
    };

    const flush = () => {
      const prevInserted = inserted;
      inserted = [];
      return prevInserted;
    };

    return { cache, flush };
  });

  useServerInsertedHTML(() => {
    const names = registry.flush();
    if (names.length === 0) {
      return null;
    }

    let styles = '';
    for (const name of names) {
      styles += registry.cache.inserted[name];
    }

    return (
      <style
        data-emotion={`${registry.cache.key} ${names.join(' ')}`}
        // Emotion-serialized CSS is trusted, locally generated style output.
        dangerouslySetInnerHTML={{ __html: styles }}
      />
    );
  });

  return <CacheProvider value={registry.cache as EmotionCache}>{children}</CacheProvider>;
}
