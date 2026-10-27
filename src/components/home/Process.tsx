import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Section from '@/components/common/Section';
import type { ProcessStep } from '@/types';

/**
 * Grading process overview: Submit → Examine → Grade → Certify → Return.
 * Rendered as a numbered, responsive sequence from the data layer.
 */
export default function Process({ steps }: { steps: ProcessStep[] }) {
  return (
    <Section
      tinted
      testId="process-section"
      eyebrow="The process"
      title="From submission to certified coin"
      subtitle="A clear, consistent path every coin follows through our grading room."
    >
      <Grid container spacing={{ xs: 3, md: 2 }} data-testid="process-grid">
        {steps.map((step) => (
          <Grid
            key={step.step}
            size={{ xs: 12, sm: 12, md: 'grow' }}
            data-testid={`process-step-${step.step}`}
          >
            <Stack spacing={1.5} sx={{ height: '100%' }}>
              <Box
                sx={{
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid',
                  borderColor: 'secondary.main',
                  color: 'secondary.dark',
                  fontFamily: 'var(--font-serif)',
                  fontWeight: 600,
                  fontSize: '1.1rem',
                }}
                aria-hidden
              >
                {step.step}
              </Box>
              <Typography variant="h6" component="h3">
                {step.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {step.description}
              </Typography>
            </Stack>
          </Grid>
        ))}
      </Grid>
    </Section>
  );
}
