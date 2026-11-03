import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import CoinImage from './CoinImage';
import type { Certificate } from '@/types';

/**
 * Reusable, presentation-only certificate result card.
 *
 * Takes a Certificate and renders it - it has no knowledge of how the data was
 * obtained (mock, CMS, or Supabase), keeping the UI decoupled from the source.
 */

function DetailField({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  const key = label.toLowerCase().replace(/\s+/g, '-');
  return (
    <Box data-testid={`cert-field-${key}`}>
      <Typography variant="overline" color="text.secondary" component="dt">
        {label}
      </Typography>
      <Typography variant="body1" component="dd" sx={{ m: 0, fontWeight: 500 }}>
        {value}
      </Typography>
    </Box>
  );
}

export default function CertificateResult({
  certificate,
}: {
  certificate: Certificate;
}) {
  const {
    certificateNumber,
    coinType,
    denomination,
    year,
    mint,
    country,
    grade,
    designation,
    notes,
    certifiedDate,
    obverseImage,
    reverseImage,
  } = certificate;

  const title = `${year}${mint ? `-${mint}` : ''} ${coinType}`;

  return (
    <Paper
      variant="outlined"
      component="article"
      data-testid="cert-result-card"
      aria-label={`Certificate ${certificateNumber}`}
      sx={{ overflow: 'hidden' }}
    >
      {/* Header band */}
      <Box
        data-testid="cert-result-header"
        sx={{
          px: { xs: 3, md: 4 },
          py: 2.5,
          backgroundColor: 'primary.dark',
          color: 'common.white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 2,
          flexWrap: 'wrap',
        }}
      >
        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
          <VerifiedUserIcon sx={{ color: 'secondary.light' }} />
          <Box>
            <Typography variant="overline" sx={{ color: 'rgba(255,255,255,0.6)' }}>
              Certificate Number
            </Typography>
            <Typography
              variant="h6"
              component="p"
              data-testid="cert-result-number"
              sx={{ lineHeight: 1.2 }}
            >
              {certificateNumber}
            </Typography>
          </Box>
        </Stack>
        <Chip
          label="Verified"
          color="secondary"
          size="small"
          data-testid="cert-result-verified-chip"
          sx={{ color: 'primary.dark' }}
        />
      </Box>

      <Box sx={{ p: { xs: 3, md: 4 } }}>
        <Grid container spacing={{ xs: 3, md: 4 }}>
          <Grid size={{ xs: 12, md: 7 }}>
            <Typography variant="overline" color="secondary.dark">
              {country ?? 'Coin'}
            </Typography>
            <Typography
              variant="h4"
              component="h2"
              data-testid="cert-result-title"
              gutterBottom
            >
              {title}
            </Typography>

            <Stack
              direction="row"
              spacing={1.5}
              useFlexGap
              data-testid="cert-result-chips"
              sx={{ mb: 3, alignItems: 'center', flexWrap: 'wrap' }}
            >
              <Chip
                label={`Grade · ${grade}`}
                color="primary"
                data-testid="cert-result-grade-chip"
              />
              {designation && (
                <Chip
                  label={designation}
                  variant="outlined"
                  color="secondary"
                  data-testid="cert-result-designation-chip"
                />
              )}
            </Stack>

            <Divider sx={{ mb: 3 }} />

            <Box
              component="dl"
              data-testid="cert-result-fields"
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr 1fr', sm: 'repeat(3, 1fr)' },
                gap: 3,
                m: 0,
              }}
            >
              <DetailField label="Denomination" value={denomination} />
              <DetailField label="Year" value={year} />
              {mint && <DetailField label="Mint" value={mint} />}
              <DetailField label="Grade" value={grade} />
              {designation && (
                <DetailField label="Designation" value={designation} />
              )}
              {certifiedDate && (
                <DetailField
                  label="Certified"
                  value={new Date(certifiedDate).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  })}
                />
              )}
            </Box>

            {notes && (
              <>
                <Divider sx={{ my: 3 }} />
                <DetailField label="Grader Notes" value={notes} />
              </>
            )}
          </Grid>

          <Grid size={{ xs: 12, md: 5 }} data-testid="cert-result-images">
            <Grid container spacing={2}>
              <Grid size={6}>
                <CoinImage src={obverseImage} label="Obverse" />
              </Grid>
              <Grid size={6}>
                <CoinImage src={reverseImage} label="Reverse" />
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Box>
    </Paper>
  );
}
