import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import BalanceOutlinedIcon from '@mui/icons-material/BalanceOutlined';
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined';
import HistoryEduOutlinedIcon from '@mui/icons-material/HistoryEduOutlined';
import Section from '@/components/common/Section';
import type { Benefit } from '@/types';

type IconComponent = typeof VerifiedOutlinedIcon;

const ICONS: Record<string, IconComponent> = {
  authentication: VerifiedOutlinedIcon,
  consistency: BalanceOutlinedIcon,
  preservation: ShieldOutlinedIcon,
  documentation: DescriptionOutlinedIcon,
  confidence: GroupsOutlinedIcon,
  provenance: HistoryEduOutlinedIcon,
};

/**
 * "Why professional grading" - benefit cards. Icons are mapped by benefit id
 * so the content stays in the data layer while presentation lives here.
 */
export default function Benefits({ benefits }: { benefits: Benefit[] }) {
  return (
    <Section
      testId="benefits-section"
      eyebrow="Why professional grading"
      title="Grading that stands up to scrutiny"
      subtitle="Every coin receives the same rigorous, documented treatment so its grade means something - now and decades from now."
    >
      <Grid container spacing={3} data-testid="benefits-grid">
        {benefits.map((benefit) => {
          const Icon = ICONS[benefit.id] ?? VerifiedOutlinedIcon;
          return (
            <Grid
              key={benefit.id}
              size={{ xs: 12, sm: 12, md: 4 }}
              data-testid={`benefit-card-${benefit.id}`}
            >
              <Card sx={{ height: '100%' }}>
                <CardContent sx={{ p: 3.5 }}>
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: 1,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: 'grey.100',
                      color: 'secondary.dark',
                      mb: 2,
                    }}
                  >
                    <Icon fontSize="medium" />
                  </Box>
                  <Typography variant="h5" component="h3" gutterBottom>
                    {benefit.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {benefit.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Section>
  );
}
