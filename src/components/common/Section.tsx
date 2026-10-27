import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import type { SxProps, Theme } from '@mui/material/styles';

interface SectionProps {
  children: React.ReactNode;
  /** Optional eyebrow/overline label above the heading. */
  eyebrow?: string;
  /** Optional section heading. */
  title?: string;
  /** Optional supporting copy below the heading. */
  subtitle?: string;
  /** Center the header block. */
  centered?: boolean;
  /** Alternate (tinted) background. */
  tinted?: boolean;
  /** id for in-page anchors. */
  id?: string;
  sx?: SxProps<Theme>;
  /** Heading level for correct document outline (defaults to h2). */
  component?: 'h2' | 'h3';
  /** Stable hook for dev tools / tests, applied to the section root. */
  testId?: string;
}

/**
 * Consistent vertical rhythm + optional header block for landing/content
 * sections. Keeps spacing and heading styling centralized rather than
 * repeated per section.
 */
export default function Section({
  children,
  eyebrow,
  title,
  subtitle,
  centered = false,
  tinted = false,
  id,
  sx,
  component = 'h2',
  testId,
}: SectionProps) {
  return (
    <Box
      component="section"
      id={id}
      data-testid={testId}
      sx={{
        py: { xs: 7, md: 11 },
        backgroundColor: tinted ? 'grey.100' : 'background.default',
        ...sx,
      }}
    >
      <Container>
        {(eyebrow || title || subtitle) && (
          <Stack
            spacing={1.5}
            data-testid={testId ? `${testId}-header` : undefined}
            sx={{
              mb: { xs: 4, md: 6 },
              maxWidth: 720,
              mx: centered ? 'auto' : 0,
              textAlign: centered ? 'center' : 'left',
            }}
          >
            {eyebrow && (
              <Typography variant="overline" color="secondary.dark">
                {eyebrow}
              </Typography>
            )}
            {title && (
              <Typography variant="h2" component={component}>
                {title}
              </Typography>
            )}
            {subtitle && (
              <Typography variant="subtitle1" color="text.secondary">
                {subtitle}
              </Typography>
            )}
          </Stack>
        )}
        {children}
      </Container>
    </Box>
  );
}
