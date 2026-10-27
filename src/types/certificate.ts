/**
 * Domain model for a graded coin certificate.
 *
 * This shape is deliberately kept flat and serializable so it can be swapped
 * from mock data to a CMS or Supabase response later with no changes to the
 * UI layer. All optional fields degrade gracefully in the UI.
 */
export interface Certificate {
  /** Public certificate identifier, e.g. "RV-100001". */
  certificateNumber: string;
  /** Coin series / type, e.g. "Morgan Dollar". */
  coinType: string;
  /** Face value / denomination, e.g. "$1". */
  denomination: string;
  /** Year of mintage. */
  year: number;
  /** Mint mark or mint location, e.g. "D" or "San Francisco". */
  mint?: string;
  /** Country of origin. */
  country?: string;
  /** Assigned grade, e.g. "MS 64". */
  grade: string;
  /** Optional special designation, e.g. "DMPL", "Full Bands". */
  designation?: string;
  /** Short human-readable grading notes. */
  notes?: string;
  /** ISO date string for when the coin was certified. */
  certifiedDate?: string;
  /** Relative path to the obverse (front) image under /public. */
  obverseImage?: string;
  /** Relative path to the reverse (back) image under /public. */
  reverseImage?: string;
}

/** Result of a certificate lookup. */
export type CertificateLookupResult =
  | { status: 'found'; certificate: Certificate }
  | { status: 'not-found' };
