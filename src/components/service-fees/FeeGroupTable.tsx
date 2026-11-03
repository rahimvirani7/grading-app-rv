import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableRow from '@mui/material/TableRow';
import type { FeeGroup } from '@/types';

/**
 * Renders a single grading fee sub-section as a titled, two-column table
 * (item label / price). Each row and cell carries a stable data-testid so
 * individual values can be targeted and edited easily.
 */
export default function FeeGroupTable({ group }: { group: FeeGroup }) {
  return (
    <Paper
      variant="outlined"
      data-testid={`fee-group-${group.id}`}
      sx={{ p: { xs: 2.5, md: 3.5 }, height: '100%' }}
    >
      <Stack spacing={group.description ? 0.75 : 0} sx={{ mb: 2 }}>
        <Typography
          variant="h6"
          component="h3"
          data-testid={`fee-group-title-${group.id}`}
        >
          {group.title}
        </Typography>
        {group.description && (
          <Typography
            variant="body2"
            color="text.secondary"
            data-testid={`fee-group-desc-${group.id}`}
          >
            {group.description}
          </Typography>
        )}
      </Stack>

      <TableContainer>
        <Table size="small" aria-label={`${group.title} fees`}>
          <TableBody>
            {group.items.map((item) => (
              <TableRow
                key={item.id}
                data-testid={`fee-row-${item.id}`}
                sx={{ '&:last-of-type td': { border: 0 } }}
              >
                <TableCell
                  data-testid={`fee-label-${item.id}`}
                  sx={{ pl: 0, color: 'text.primary' }}
                >
                  {item.label}
                </TableCell>
                <TableCell
                  align="right"
                  data-testid={`fee-price-${item.id}`}
                  sx={{ pr: 0, whiteSpace: 'nowrap', fontWeight: 600 }}
                >
                  {item.price}
                  {item.note && (
                    <Typography
                      component="span"
                      variant="caption"
                      color="text.secondary"
                      data-testid={`fee-note-${item.id}`}
                      sx={{ display: 'block', fontWeight: 400 }}
                    >
                      {item.note}
                    </Typography>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}
