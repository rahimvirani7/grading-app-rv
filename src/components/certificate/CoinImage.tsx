'use client';

import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import MonetizationOnOutlinedIcon from '@mui/icons-material/MonetizationOnOutlined';
import { assetPath } from '@/lib/assetPath';

/**
 * Presents a single coin face elegantly inside a framed, square panel.
 *
 * Falls back to a neutral placeholder if the image is missing or fails to
 * load, so the result layout never breaks. Uses a plain <img> (not next/image)
 * because the app is a static export with image optimization disabled; src is
 * resolved through `assetPath` to respect any GitHub Pages base path.
 */
export default function CoinImage({
  src,
  label,
}: {
  src?: string;
  label: string;
}) {
  const [errored, setErrored] = React.useState(false);
  const showImage = Boolean(src) && !errored;
  const key = label.toLowerCase().replace(/\s+/g, '-');

  return (
    <Box data-testid={`coin-image-${key}`}>
      <Box
        sx={{
          position: 'relative',
          aspectRatio: '1 / 1',
          borderRadius: 1,
          overflow: 'hidden',
          border: '1px solid',
          borderColor: 'divider',
          backgroundColor: 'grey.100',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {showImage ? (
          <Box
            component="img"
            src={assetPath(src as string)}
            alt={label}
            onError={() => setErrored(true)}
            sx={{ width: '100%', height: '100%', objectFit: 'contain', p: 2 }}
          />
        ) : (
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              color: 'text.secondary',
              gap: 1,
            }}
            role="img"
            aria-label={`${label} (image unavailable)`}
          >
            <MonetizationOnOutlinedIcon sx={{ fontSize: 56, opacity: 0.4 }} />
            <Typography variant="caption">Image unavailable</Typography>
          </Box>
        )}
      </Box>
      <Typography
        variant="overline"
        component="p"
        align="center"
        color="text.secondary"
        sx={{ mt: 1 }}
      >
        {label}
      </Typography>
    </Box>
  );
}
