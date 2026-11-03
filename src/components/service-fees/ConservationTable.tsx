import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import { palette } from '@/theme/colors';
import type { ConservationTier } from '@/types';

/**
 * Conservation tiers table. On medium+ screens it renders as a four-column
 * table (tier / max value / fee / turnaround); on small screens each tier is
 * shown as a stacked card so the content stays readable. Every value has a
 * stable data-testid for easy editing.
 */
export default function ConservationTable({
  tiers,
}: {
  tiers: ConservationTier[];
}) {
  return (
    <>
      {/* Desktop / tablet: full table */}
      <TableContainer
        component={Paper}
        variant="outlined"
        data-testid="conservation-table"
        sx={{ display: { xs: 'none', md: 'block' } }}
      >
        <Table aria-label="Conservation tiers and fees">
          <TableHead>
            <TableRow sx={{ backgroundColor: palette.gold[100] }}>
              <TableCell sx={{ fontWeight: 700 }}>Conservation tier</TableCell>
              <TableCell sx={{ fontWeight: 700 }} align="right">
                Max. value per coin
              </TableCell>
              <TableCell sx={{ fontWeight: 700 }} align="right">
                Fee per coin
              </TableCell>
              <TableCell sx={{ fontWeight: 700 }} align="right">
                Current turnaround
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {tiers.map((tier) => (
              <TableRow
                key={tier.id}
                data-testid={`conservation-row-${tier.id}`}
                sx={{ verticalAlign: 'top' }}
              >
                <TableCell sx={{ maxWidth: 420 }}>
                  <Typography
                    variant="subtitle2"
                    component="h3"
                    data-testid={`conservation-title-${tier.id}`}
                    gutterBottom
                  >
                    {tier.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    data-testid={`conservation-desc-${tier.id}`}
                  >
                    {tier.description}
                  </Typography>
                </TableCell>
                <TableCell
                  align="right"
                  data-testid={`conservation-maxvalue-${tier.id}`}
                  sx={{ whiteSpace: 'nowrap' }}
                >
                  {tier.maxValue}
                </TableCell>
                <TableCell
                  align="right"
                  data-testid={`conservation-fee-${tier.id}`}
                  sx={{ whiteSpace: 'nowrap', fontWeight: 600 }}
                >
                  {tier.fee}
                </TableCell>
                <TableCell
                  align="right"
                  data-testid={`conservation-turnaround-${tier.id}`}
                >
                  {tier.turnaround}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Mobile: stacked cards */}
      <Stack
        spacing={2.5}
        data-testid="conservation-cards"
        sx={{ display: { xs: 'flex', md: 'none' } }}
      >
        {tiers.map((tier) => (
          <Paper
            key={tier.id}
            variant="outlined"
            data-testid={`conservation-card-${tier.id}`}
            sx={{ p: 2.5 }}
          >
            <Typography variant="subtitle1" component="h3" gutterBottom>
              {tier.title}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              {tier.description}
            </Typography>
            <Stack spacing={1}>
              <FieldRow label="Max. value per coin" value={tier.maxValue} />
              <FieldRow label="Fee per coin" value={tier.fee} emphasize />
              <FieldRow label="Current turnaround" value={tier.turnaround} />
            </Stack>
          </Paper>
        ))}
      </Stack>
    </>
  );
}

/** Small label/value pair used inside the mobile conservation cards. */
function FieldRow({
  label,
  value,
  emphasize = false,
}: {
  label: string;
  value: string;
  emphasize?: boolean;
}) {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        gap: 2,
        py: 0.5,
        borderTop: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Typography variant="body2" color="text.secondary">
        {label}
      </Typography>
      <Typography
        variant="body2"
        sx={{ fontWeight: emphasize ? 700 : 500, textAlign: 'right' }}
      >
        {value}
      </Typography>
    </Box>
  );
}
