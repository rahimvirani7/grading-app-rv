import type { Certificate, CertificateLookupResult } from '@/types';
import { mockCertificates } from './mock/certificates-mock';

/**
 * Certificate data-access layer.
 *
 * The rest of the application depends only on these functions, never on the
 * mock data directly. To move to a real backend later, re-implement these
 * functions against a CMS or Supabase (e.g. an async query) - the UI consuming
 * them does not need to change beyond awaiting the (already async) results.
 */

const NOT_FOUND: CertificateLookupResult = { status: 'not-found' };

/**
 * Normalize a certificate number for comparison: uppercase and strip every
 * non-alphanumeric character. This makes separators optional, so "RV-100001",
 * "rv100001", and "RV 100001" all match the stored "RV-100001".
 */
function normalize(value: string): string {
  return value.toUpperCase().replace(/[^A-Z0-9]/g, '');
}

/**
 * Find a single certificate by its public certificate number.
 *
 * Matching is case-insensitive and ignores separators such as hyphens and
 * whitespace. Returns a discriminated result rather than throwing, so callers
 * can render a friendly not-found state.
 *
 * Declared async so the signature is stable when a network-backed
 * implementation replaces the in-memory lookup.
 */
export async function findCertificateByNumber(
  certificateNumber: string,
): Promise<CertificateLookupResult> {
  const query = normalize(certificateNumber);
  if (!query) {
    return NOT_FOUND;
  }

  const match = mockCertificates.find(
    (certificate) => normalize(certificate.certificateNumber) === query,
  );

  return match ? { status: 'found', certificate: match } : NOT_FOUND;
}

/** Return all certificates. Useful for future listing views. */
export async function getAllCertificates(): Promise<Certificate[]> {
  return mockCertificates;
}
