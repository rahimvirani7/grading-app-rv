'use client';

import * as React from 'react';
import NextLink from 'next/link';
import MuiLink, { type LinkProps } from '@mui/material/Link';

/**
 * A MUI Link that navigates with Next.js client-side routing.
 *
 * Same rationale as ButtonLink: the `component={NextLink}` binding lives in a
 * client component so Server Components can render links with only
 * serializable props.
 */
export type TextLinkProps = Omit<LinkProps<typeof NextLink>, 'component'> & {
  href: string;
  /** Allow a stable dev-tools / test hook to pass through to the DOM. */
  'data-testid'?: string;
};

export default function TextLink(props: TextLinkProps) {
  return <MuiLink component={NextLink} {...props} />;
}
