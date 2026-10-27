import type { Metadata } from 'next';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import CertificateSearch from '@/components/certificate/CertificateSearch';

export const metadata: Metadata = {
  title: 'Certificate Lookup',
  description:
    'Verify a graded coin by entering its certificate number. Confirm the coin type, year, grade, and designation.',
};

/**
 * Certificate lookup page (server component shell). The interactive search is
 * isolated in the CertificateSearch client component so the page itself stays
 * static-export friendly.
 */
export default function CertPage() {
  return (
    <>
      <Box
        data-testid="cert-page-intro"
        sx={{ backgroundColor: 'grey.100', borderBottom: '1px solid', borderColor: 'divider' }}
      >
        <Container sx={{ py: { xs: 5, md: 7 } }}>
          <Stack spacing={1.5} sx={{ maxWidth: 640 }}>
            <Typography variant="overline" color="secondary.dark">
              Certificate Lookup
            </Typography>
            <Typography variant="h2" component="h1" data-testid="cert-page-title">
              Verify a graded coin
            </Typography>
            <Typography variant="subtitle1" color="text.secondary">
              Enter a certificate number to confirm a coin’s type, year, grade,
              and designation.
            </Typography>
          </Stack>
        </Container>
      </Box>

      <Container data-testid="cert-page-body" sx={{ py: { xs: 5, md: 7 } }}>
        <CertificateSearch />
      </Container>
    </>
  );
}
