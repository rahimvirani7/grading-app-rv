import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import MuiLink from '@mui/material/Link';
import Divider from '@mui/material/Divider';
import Logo from '@/components/common/Logo';
import TextLink from '@/components/common/TextLink';
import { navLinks } from '@/components/navigation/navLinks';

/**
 * Reusable site footer. Uses clearly fictional placeholder contact details.
 */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <Box
      component="footer"
      sx={{
        mt: 'auto',
        backgroundColor: 'primary.dark',
        color: 'common.white',
        py: { xs: 6, md: 8 },
      }}
    >
      <Container>
        <Grid container spacing={{ xs: 4, md: 6 }}>
          <Grid size={{ xs: 12, md: 5 }}>
            <Logo contrast />
            <Typography
              variant="body2"
              sx={{ mt: 2, maxWidth: 360, color: 'rgba(255,255,255,0.7)' }}
            >
              Independent coin grading and certification. Authenticate, grade,
              and verify your coins with confidence.
            </Typography>
          </Grid>

          <Grid size={{ xs: 6, md: 3 }}>
            <Typography
              variant="overline"
              sx={{ color: 'rgba(255,255,255,0.5)' }}
            >
              Navigate
            </Typography>
            <Stack component="nav" aria-label="Footer" spacing={1} sx={{ mt: 1.5 }}>
              {navLinks.map((link) => (
                <TextLink
                  key={link.href}
                  href={link.href}
                  sx={{
                    color: 'rgba(255,255,255,0.8)',
                    '&:hover': { color: 'secondary.light' },
                  }}
                >
                  {link.label}
                </TextLink>
              ))}
            </Stack>
          </Grid>

          <Grid size={{ xs: 6, md: 4 }}>
            <Typography
              variant="overline"
              sx={{ color: 'rgba(255,255,255,0.5)' }}
            >
              Contact
            </Typography>
            <Stack spacing={1} sx={{ mt: 1.5, color: 'rgba(255,255,255,0.8)' }}>
              <Typography variant="body2">
                1 Example Plaza, Suite 000
              </Typography>
              <Typography variant="body2">Placeholder City, ST 00000</Typography>
              <Typography variant="body2">
                <MuiLink
                  href="mailto:info@example.com"
                  sx={{ color: 'inherit', '&:hover': { color: 'secondary.light' } }}
                >
                  info@example.com
                </MuiLink>
              </Typography>
              <Typography variant="body2">(000) 000-0000</Typography>
            </Stack>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4, borderColor: 'rgba(255,255,255,0.12)' }} />

        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1}
          sx={{
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', sm: 'center' },
          }}
        >
          <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
            © {year} Meridian Coin Grading. All rights reserved.
          </Typography>
          <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.5)' }}>
            Sample content for demonstration purposes only.
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
