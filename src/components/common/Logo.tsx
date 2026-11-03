import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import TextLink from '@/components/common/TextLink';

/**
 * Brand mark: a minimal coin glyph paired with the company name. Uses an
 * inline SVG so there is no external asset dependency and it inherits theme
 * colors. `contrast` renders the wordmark in light tones for dark backgrounds.
 */
export default function Logo({ contrast = false }: { contrast?: boolean }) {
  const titleColor = contrast ? 'common.white' : 'primary.main';
  const subColor = contrast ? 'rgba(255,255,255,0.7)' : 'text.secondary';

  return (
    <TextLink
      href="/"
      aria-label="Meridian Coin Grading - home"
      data-testid={contrast ? 'logo-contrast' : 'logo'}
      sx={{ display: 'inline-flex' }}
    >
      <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
        <Box
          component="svg"
          viewBox="0 0 40 40"
          aria-hidden="true"
          sx={{ width: 36, height: 36, flexShrink: 0 }}
        >
          <circle
            cx="20"
            cy="20"
            r="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            style={{ color: 'var(--mui-palette-secondary-main)' }}
          />
          <circle
            cx="20"
            cy="20"
            r="13"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            style={{
              color: contrast
                ? 'rgba(255,255,255,0.6)'
                : 'var(--mui-palette-primary-main)',
            }}
          />
          <path
            d="M20 11 L22.6 17.2 L29 17.6 L24 21.8 L25.7 28 L20 24.4 L14.3 28 L16 21.8 L11 17.6 L17.4 17.2 Z"
            fill="currentColor"
            style={{ color: 'var(--mui-palette-secondary-main)' }}
          />
          {/* <svg viewBox="0 0 600 450" xmlns="http://www.w3.org/2000/svg">
            <path d="M 300 81 l 15 66 l 40 -55 l -11 67 l 58 -36 l -36 58 l 67 -11 l -55 40 l 66 15 l -66 15 l 55 40 l -67 -11 l 36 58 l -58 -36 l 11 67 l -40 -55 l -15 66 l -15 -66 l -40 55 l 11 -67 l -58 36 l 36 -58 l -67 11 l 55 -40 l -66 -15 l 66 -15 l -55 -40 l 67 11 l -36 -58 l 58 36 l -11 -67 l 40 55 l 15 -66 Z" fill="currentColor" style={{ color: 'var(--mui-palette-secondary-main)' }} strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" />
          </svg> */}
        </Box>
        <Box>
          <Typography
            variant="h6"
            component="span"
            sx={{
              display: 'block',
              fontFamily: 'var(--font-serif)',
              fontWeight: 600,
              letterSpacing: '0.01em',
              lineHeight: 1.1,
              color: titleColor,
            }}
          >
            Meridian
          </Typography>
          <Typography
            variant="overline"
            component="span"
            sx={{
              display: 'block',
              lineHeight: 1,
              color: subColor,
              fontSize: '0.625rem',
            }}
          >
            Coin Grading
          </Typography>
        </Box>
      </Stack>
    </TextLink>
  );
}
