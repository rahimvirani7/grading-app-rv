import type { Metadata } from 'next';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ButtonLink from '@/components/common/ButtonLink';
import FaqAccordion from '@/components/grading/FaqAccordion';
import { getFaqs } from '@/data/faqs';

export const metadata: Metadata = {
  title: 'Coin Grading Information & FAQs',
  description:
    'Learn how professional coin grading works — the process, the grading scale, designations, authentication, and how to prepare a submission.',
};

/**
 * Grading information page (server component). Loads FAQ content from the
 * data-access layer and renders it through a keyboard-accessible accordion.
 */
export default async function GradingPage() {
  const faqs = await getFaqs();

  return (
    <>
      <Box
        data-testid="grading-page-intro"
        sx={{
          backgroundColor: 'primary.dark',
          color: 'common.white',
          backgroundImage:
            'radial-gradient(circle at 85% 20%, rgba(201,162,39,0.12), rgba(11,18,32,0) 55%)',
        }}
      >
        <Container sx={{ py: { xs: 6, md: 9 } }}>
          <Stack spacing={1.5} sx={{ maxWidth: 680 }}>
            <Typography variant="overline" sx={{ color: 'secondary.light' }}>
              Grading Information
            </Typography>
            <Typography variant="h2" component="h1" data-testid="grading-page-title">
              Understanding coin grading
            </Typography>
            <Typography
              variant="subtitle1"
              sx={{ color: 'rgba(255,255,255,0.8)' }}
            >
              Clear answers to common questions about our process, scale, and
              what certification means for your coins.
            </Typography>
          </Stack>
        </Container>
      </Box>

      <Container data-testid="grading-page-body" sx={{ py: { xs: 6, md: 9 } }}>
        <Grid container spacing={{ xs: 5, md: 6 }}>
          <Grid size={{ xs: 12, md: 8 }} data-testid="grading-faq-column">
            <Typography variant="h3" component="h2" sx={{ mb: 3 }}>
              Frequently asked questions
            </Typography>
            <FaqAccordion items={faqs} />
          </Grid>

          <Grid size={{ xs: 12, md: 4 }} data-testid="grading-sidebar">
            <Paper
              variant="outlined"
              data-testid="grading-sidebar-card"
              sx={{ p: 3.5, position: { md: 'sticky' }, top: { md: 96 } }}
            >
              <Typography variant="h5" component="h2" gutterBottom>
                Ready to verify a coin?
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                If you already have a certificate number, you can confirm a
                graded coin’s details right now.
              </Typography>
              <ButtonLink
                href="/cert"
                variant="contained"
                color="primary"
                fullWidth
                data-testid="grading-sidebar-cta"
                endIcon={<ArrowForwardIcon />}
              >
                Verify a Certificate
              </ButtonLink>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </>
  );
}
