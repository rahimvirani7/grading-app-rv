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
