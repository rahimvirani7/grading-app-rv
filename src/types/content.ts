/**
 * Content models for static/marketing content that will eventually be sourced
 * from a CMS. Keeping these typed and separate from presentation makes the
 * future CMS migration a data-layer change rather than a redesign.
 */

/** A single question/answer entry on the grading FAQ page. */
export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

/** A grouping of FAQ items under a heading. */
export interface FAQCategory {
  id: string;
  title: string;
  items: FAQItem[];
}

/** A single step in the grading process. */
export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

/** A value proposition / benefit shown on the landing page. */
export interface Benefit {
  id: string;
  title: string;
  description: string;
}

/* ------------------------------------------------------------------ */
/* Service fees (grading + conservation)                              */
/* ------------------------------------------------------------------ */

/** A single priced line item within a service-fee group. */
export interface FeeLineItem {
  id: string;
  /** What the fee applies to (e.g. a coin value band or fee type). */
  label: string;
  /** The fee/price (e.g. "$35 per coin", "Please contact us"). */
  price: string;
  /** Optional qualifier shown alongside the price (e.g. a quantity band). */
  note?: string;
}

/** A group of related fee line items under a sub-section heading. */
export interface FeeGroup {
  id: string;
  title: string;
  /** Optional short intro/description for the group (max ~2 sentences). */
  description?: string;
  items: FeeLineItem[];
}

/** A conservation tier row with value/fee/turnaround columns. */
export interface ConservationTier {
  id: string;
  title: string;
  /** Condensed description, max ~2 sentences, no third-party branding. */
  description: string;
  /** Maximum value per coin (e.g. "$3,000"), or "-" when not applicable. */
  maxValue: string;
  /** Fee per coin (e.g. "$12", "4% FMV ($25 min.)"). */
  fee: string;
  /** Current turnaround (e.g. "30 days + grading tier"). */
  turnaround: string;
}

/** Top-level service-fees page content: two sections. */
export interface ServiceFeesContent {
  grading: {
    /** Optional note rendered below the grading tables (e.g. "*" caveat). */
    footnote?: string;
    groups: FeeGroup[];
  };
  conservation: {
    footnote?: string;
    tiers: ConservationTier[];
  };
}
