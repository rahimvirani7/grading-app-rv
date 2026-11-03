import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ButtonLink from '@/components/common/ButtonLink';
import RotatingCoin from './RotatingCoin';

/**
 * Premium hero: strong serif headline, supporting copy, primary + secondary
 * CTAs, and the rotating coin visual. Dark ink background with a restrained
 * radial highlight - no busy gradients.
 */
export default function Hero() {
  return (
    <Box
      data-testid="hero-section"
      sx={{
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: 'primary.dark',
        color: 'common.white',
        backgroundImage:
          'radial-gradient(circle at 78% 30%, rgba(201,162,39,0.14), rgba(11,18,32,0) 55%)',
      }}
    >
      <Container sx={{ py: { xs: 8, md: 14 } }}>
        <Grid container spacing={{ xs: 6, md: 4 }} sx={{ alignItems: 'center' }}>
          <Grid size={{ xs: 12, md: 7 }} data-testid="hero-content">
            <Stack spacing={3} sx={{ maxWidth: 620 }}>
              <Typography
                variant="overline"
                data-testid="hero-eyebrow"
                sx={{ color: 'secondary.light' }}
              >
                Precision · Trust · Provenance
              </Typography>
              <Typography variant="h1" component="h1" data-testid="hero-headline">
                Professional coin grading you can verify.
              </Typography>
              <Typography
                variant="subtitle1"
                data-testid="hero-subcopy"
                sx={{ color: 'rgba(255,255,255,0.8)', maxWidth: 520 }}
              >
                Independent authentication, consistent grading, and a permanent
                certificate for every coin. Built for collectors who value
                accuracy and lasting confidence.
              </Typography>
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={2}
                sx={{ pt: 1 }}
              >
                <ButtonLink
                  href="/cert"
                  variant="contained"
                  color="secondary"
                  size="large"
                  data-testid="hero-cta-primary"
                  endIcon={<ArrowForwardIcon />}
                >
                  Verify a Certificate
                </ButtonLink>
                <ButtonLink
                  href="/grading"
                  variant="outlined"
                  size="large"
                  data-testid="hero-cta-secondary"
                  sx={{
                    color: 'common.white',
                    borderColor: 'rgba(255,255,255,0.4)',
                    '&:hover': {
                      borderColor: 'common.white',
                      backgroundColor: 'rgba(255,255,255,0.06)',
                    },
                  }}
                >
                  How Grading Works
                </ButtonLink>
              </Stack>
            </Stack>
          </Grid>

          {/* Coin visual is hidden at and below 899px (< md), where the 3D
              animation gets clunky and the layout is better single-column. */}
          <Grid
            size={{ xs: 12, md: 5 }}
            data-testid="hero-coin"
            sx={{ display: { xs: 'none', md: 'block' } }}
          >
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                py: { xs: 2, md: 4 },
              }}
            >
              <RotatingCoin />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
