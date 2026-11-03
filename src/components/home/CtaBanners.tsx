import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import SearchIcon from '@mui/icons-material/Search';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ButtonLink from '@/components/common/ButtonLink';

/**
 * Two closing calls to action: verify a certificate (/cert) and learn about
 * grading (/grading). Presented as a pair of balanced panels.
 */
export default function CtaBanners() {
  return (
    <Box
      data-testid="cta-banners"
      sx={{ py: { xs: 7, md: 11 }, backgroundColor: 'background.default' }}
    >
      <Container>
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 6 }} data-testid="cta-verify-panel">
            <Paper
              variant="outlined"
              sx={{
                p: { xs: 4, md: 5 },
                height: '100%',
                backgroundColor: 'primary.dark',
                color: 'common.white',
                borderColor: 'transparent',
              }}
            >
              <Stack spacing={2} sx={{ height: '100%' }}>
                <SearchIcon sx={{ color: 'secondary.light' }} />
                <Typography variant="h3" component="h2">
                  Verify a certificate
                </Typography>
                <Typography
                  variant="body1"
                  sx={{ color: 'rgba(255,255,255,0.8)', flexGrow: 1 }}
                >
                  Have a certificate number? Confirm a graded coin's details in
                  seconds.
                </Typography>
                <Box>
                  <ButtonLink
                    href="/cert"
                    variant="contained"
                    color="secondary"
                    data-testid="cta-verify-button"
                    endIcon={<ArrowForwardIcon />}
                  >
                    Verify a Certificate
                  </ButtonLink>
                </Box>
              </Stack>
            </Paper>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }} data-testid="cta-grading-panel">
            <Paper
              variant="outlined"
              sx={{ p: { xs: 4, md: 5 }, height: '100%' }}
            >
              <Stack spacing={2} sx={{ height: '100%' }}>
                <Typography variant="overline" color="secondary.dark">
                  New to grading?
                </Typography>
                <Typography variant="h3" component="h2">
                  Learn how it works
                </Typography>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ flexGrow: 1 }}
                >
                  Understand our scale, the submission process, and what a grade
                  really tells you.
                </Typography>
                <Box>
                  <ButtonLink
                    href="/grading"
                    variant="outlined"
                    color="primary"
                    data-testid="cta-grading-button"
                    endIcon={<ArrowForwardIcon />}
                  >
                    Explore Grading
                  </ButtonLink>
                </Box>
              </Stack>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
