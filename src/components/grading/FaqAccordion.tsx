'use client';

import * as React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import type { FAQItem } from '@/types';
import { palette } from '@/theme/colors';

/**
 * Keyboard-accessible FAQ list rendered from a data array.
 *
 * Only one panel is open at a time. MUI's Accordion already handles keyboard
 * interaction and ARIA wiring; we supply explicit ids so summary/detail are
 * correctly associated.
 */
export default function FaqAccordion({ items }: { items: FAQItem[] }) {
  const [expanded, setExpanded] = React.useState<string | false>(
    items[0]?.id ?? false,
  );

  const handleChange =
    (panelId: string) =>
      (_event: React.SyntheticEvent, isExpanded: boolean) => {
        setExpanded(isExpanded ? panelId : false);
      };

  return (
    <Box data-testid="faq-list">
      {items.map((item) => (
        <Accordion
          key={item.id}
          expanded={expanded === item.id}
          onChange={handleChange(item.id)}
          data-testid={`faq-item-${item.id}`}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls={`${item.id}-content`}
            id={`${item.id}-header`}
            data-testid={`faq-question-${item.id}`}
            sx={{ backgroundColor: expanded === item.id ? palette.gold[100] : palette.white }}
          >
            <Typography variant="h6" component="h3">
              {item.question}
            </Typography>
          </AccordionSummary>
          <AccordionDetails
            id={`${item.id}-content`}
            data-testid={`faq-answer-${item.id}`}
            sx={{ backgroundColor: expanded === item.id ? palette.gold[100] : palette.white }}
          >
            <Typography variant="body1" color="text.secondary">
              {item.answer}
            </Typography>
          </AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );
}
