'use client';

import * as React from 'react';
import NextLink from 'next/link';
import Button, { type ButtonProps } from '@mui/material/Button';

/**
 * A MUI Button that navigates with Next.js client-side routing.
 *
 * This wrapper exists because `component={NextLink}` cannot be passed from a
 * Server Component to the client-side MUI Button (React won't serialize a
 * component/function across the boundary). Keeping the `component` binding
 * inside this client component lets Server Components render link buttons by
 * passing only serializable props (href, variant, color, ...).
 */
export type ButtonLinkProps = Omit<ButtonProps<typeof NextLink>, 'component'> & {
  href: string;
  /** Allow a stable dev-tools / test hook to pass through to the DOM. */
  'data-testid'?: string;
};

export default function ButtonLink(props: ButtonLinkProps) {
  return <Button component={NextLink} {...props} />;
}
