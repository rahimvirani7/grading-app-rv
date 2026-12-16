import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import BrandMark from '@/components/common/BrandMark';
import TextLink from '@/components/common/TextLink';

/**
 * Brand lockup: the Meridian lion mark paired with the company name. The mark
 * is an inline SVG filled with `primary.main`. `contrast` renders the mark and
 * wordmark in light tones for dark backgrounds.
 */
export default function Logo({ contrast = false }: { contrast?: boolean }) {
  const markColor = contrast ? 'common.white' : 'primary.main';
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
        <BrandMark sx={{ height: 40, color: markColor }} />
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
