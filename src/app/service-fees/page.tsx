import type { Metadata } from 'next';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Section from '@/components/common/Section';
import FeeGroupTable from '@/components/service-fees/FeeGroupTable';
import ConservationTable from '@/components/service-fees/ConservationTable';
import { getServiceFees } from '@/data/service-fees';

export const metadata: Metadata = {
  title: 'Service Fees',
  description:
    'Pricing for our grading and conservation services. Fees are per coin unless noted and are subject to change.',
};

/**
 * Service Fees page (server component). Loads grading and conservation fee
 * content from the data-access layer and renders each as a tabulated section.
 * All values are driven by data in src/data/mock/service-fees.ts.
 */
export default async function ServiceFeesPage() {
  const { grading, conservation } = await getServiceFees();

  return (
    <>
      <Box
        data-testid="service-fees-intro"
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
              Service Fees
            </Typography>
            <Typography
              variant="h2"
              component="h1"
              data-testid="service-fees-title"
            >
              Grading & conservation fees
            </Typography>
            <Typography variant="subtitle1" sx={{ color: 'rgba(255,255,255,0.8)' }}>
              Pricing for our grading and conservation services. Fees are per coin unless noted and are subject to change.
            </Typography>
          </Stack>
        </Container>
      </Box>

      {/* ---------------------------------------------------------------- */}
      {/* Section 1: Grading                                               */}
      {/* ---------------------------------------------------------------- */}
      <Section
        testId="grading-fees-section"
        title="Grading"
        subtitle="Per-coin grading fees by coin type and value, plus handling and shipping."
      >
        <Grid container spacing={{ xs: 3, md: 4 }} data-testid="grading-fees-grid">
          {grading.groups.map((group) => (
            <Grid key={group.id} size={{ xs: 12, md: 6 }}>
              <FeeGroupTable group={group} />
            </Grid>
          ))}
        </Grid>

        {grading.footnote && (
          <Typography
            variant="caption"
            color="text.secondary"
            component="p"
            data-testid="grading-fees-footnote"
            sx={{ mt: 3, display: 'block' }}
          >
            {grading.footnote}
          </Typography>
        )}
      </Section>

      {/* ---------------------------------------------------------------- */}
      {/* Section 2: Conservation                                          */}
      {/* ---------------------------------------------------------------- */}
      <Section
        tinted
        testId="conservation-fees-section"
        title="Conservation"
        subtitle="Conservation tiers with maximum value, per-coin fee, and current turnaround."
      >
        <ConservationTable tiers={conservation.tiers} />

        {conservation.footnote && (
          <Typography
            variant="caption"
            color="text.secondary"
            component="p"
            data-testid="conservation-fees-footnote"
            sx={{ mt: 3, display: 'block' }}
          >
            {conservation.footnote}
          </Typography>
        )}
      </Section>
    </>
  );
}
