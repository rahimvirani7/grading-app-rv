'use client';

import * as React from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';
import AlertTitle from '@mui/material/AlertTitle';
import CircularProgress from '@mui/material/CircularProgress';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import SearchIcon from '@mui/icons-material/Search';
import CancelIcon from '@mui/icons-material/Cancel';
import { findCertificateByNumber } from '@/data/certificates';
import type { Certificate } from '@/types';
import CertificateResult from './CertificateResult';

/**
 * Certificate lookup form + result area (client component).
 *
 * Owns only UI state. The actual lookup is delegated to
 * `findCertificateByNumber` in the data-access layer, so swapping mock data
 * for a real backend needs no change here.
 *
 * State machine: idle → (invalid) | loading → found | notFound.
 */
type Status = 'idle' | 'loading' | 'found' | 'notFound' | 'invalid';

// Shared height so the input and submit button line up exactly 50px.
const CONTROL_HEIGHT = 50;

export default function CertificateSearch() {
  const [query, setQuery] = React.useState('');
  const [status, setStatus] = React.useState<Status>('idle');
  const [result, setResult] = React.useState<Certificate | null>(null);
  const [searchedTerm, setSearchedTerm] = React.useState('');
  const inputRef = React.useRef<HTMLInputElement>(null);

  const runSearch = React.useCallback(async () => {
    const trimmed = query.trim();
    if (!trimmed) {
      setStatus('invalid');
      setResult(null);
      inputRef.current?.focus();
      return;
    }

    setStatus('loading');
    setResult(null);

    // Brief delay to surface the loading state; also mirrors a future async
    // network lookup so the UX is already correct.
    await new Promise((resolve) => setTimeout(resolve, 350));

    const lookup = await findCertificateByNumber(trimmed);
    setSearchedTerm(trimmed);

    if (lookup.status === 'found') {
      setResult(lookup.certificate);
      setStatus('found');
    } else {
      setStatus('notFound');
    }
  }, [query]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    void runSearch();
  };

  const handleReset = () => {
    setQuery('');
    setStatus('idle');
    setResult(null);
    setSearchedTerm('');
    inputRef.current?.focus();
  };

  const isLoading = status === 'loading';
  // Same visibility rule the old Reset button used: something to clear
  // (typed text or a shown result) and no search in flight.
  const canClear =
    !isLoading &&
    (query.length > 0 || status === 'found' || status === 'notFound');

  return (
    <Box data-testid="cert-search">
      <Paper
        variant="outlined"
        component="form"
        onSubmit={handleSubmit}
        noValidate
        data-testid="cert-search-form"
        sx={{ p: { xs: 2.5, md: 3 } }}
      >
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1.5}
          sx={{ alignItems: { xs: 'stretch', sm: 'flex-start' } }}
        >
          <TextField
            fullWidth
            inputRef={inputRef}
            data-testid="cert-search-input"
            label="Certificate Number"
            placeholder="e.g. RV-100001"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (status === 'invalid') setStatus('idle');
            }}
            error={status === 'invalid'}
            helperText={
              status === 'invalid'
                ? 'Please enter a certificate number to search.'
                : ' '
            }
            disabled={isLoading}
            onKeyDown={(e) => {
              if (e.key === 'Escape' && canClear) {
                e.preventDefault();
                handleReset();
              }
            }}
            slotProps={{
              input: {
                sx: { height: CONTROL_HEIGHT },
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon fontSize="small" color="disabled" />
                  </InputAdornment>
                ),
                endAdornment: canClear ? (
                  <InputAdornment position="end">
                    {/* Default size keeps a ~36px touch target. */}
                    <IconButton
                      aria-label="Clear certificate number"
                      data-testid="cert-search-clear"
                      onClick={handleReset}
                      edge="end"
                      color="primary"
                    >
                      <CancelIcon fontSize="small" />
                    </IconButton>
                  </InputAdornment>
                ) : null,
              },
              htmlInput: {
                'aria-label': 'Certificate number',
                autoCapitalize: 'characters',
                spellCheck: false,
              },
            }}
          />
          <Button
            type="submit"
            variant="contained"
            color="primary"
            size="large"
            data-testid="cert-search-submit"
            disabled={isLoading}
            startIcon={
              isLoading ? (
                <CircularProgress size={18} color="inherit" />
              ) : (
                <SearchIcon />
              )
            }
            sx={{ whiteSpace: 'nowrap', flexShrink: 0, height: CONTROL_HEIGHT }}
          >
            {isLoading ? 'Searching' : 'Search Certificate'}
          </Button>
        </Stack>
      </Paper>

      {/* Result area - polite live region for screen readers. */}
      <Box aria-live="polite" data-testid="cert-result-region" sx={{ mt: 3 }}>
        {status === 'notFound' && (
          <Alert severity="warning" variant="outlined" data-testid="cert-not-found-alert">
            <AlertTitle>Certificate not found</AlertTitle>
            We couldn't find a certificate matching{' '}
            <Box component="span" sx={{ fontWeight: 700 }}>
              {searchedTerm}
            </Box>
            . Check the number and try again.
          </Alert>
        )}

        {status === 'found' && result && (
          <CertificateResult certificate={result} />
        )}

        {status === 'idle' && (
          <Typography
            variant="body2"
            color="text.secondary"
            data-testid="cert-idle-hint"
          >
            Enter a valid certificate number above to view the coin details.
          </Typography>
        )}
      </Box>
    </Box>
  );
}
