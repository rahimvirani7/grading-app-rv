import type { FAQItem } from '@/types';

/**
 * Mock FAQ content for the grading information page.
 *
 * Content is intentionally generic and placeholder-oriented. It makes no
 * specific claims about turnaround times, prices, guarantees, or proprietary
 * standards. When a CMS is introduced, this array is replaced by a fetch in
 * the data-access layer.
 */
export const mockFaqs: FAQItem[] = [
  {
    id: 'what-is-grading',
    question: 'What is coin grading?',
    answer:
      'Coin grading is the process of evaluating a coin\'s condition, authenticity, and overall quality against a consistent, published scale. A grade summarizes factors such as wear, strike, surface preservation, and eye appeal into a single standardized result that collectors and dealers can rely on.',
  },
  {
    id: 'why-grade',
    question: 'Why should I grade my coin?',
    answer:
      'Professional grading provides an independent, expert assessment of a coin. It helps confirm authenticity, establishes a consistent basis for comparison, supports fair valuation, and protects the coin in a secure holder. Many collectors find that a certified grade adds clarity and confidence when buying, selling, or insuring a coin.',
  },
  {
    id: 'how-process-works',
    question: 'How does the grading process work?',
    answer:
      'After a coin is received, it is logged, authenticated, and examined by trained graders. The coin is assessed against our grading scale, assigned a grade and any applicable designation, encapsulated in a tamper-evident holder, and returned to you with a certificate record that can be verified online.',
  },
  {
    id: 'grading-scale',
    question: 'What grading scale do you use?',
    answer:
      'We use a numeric grading scale that is widely recognized in the numismatic community, ranging from lower circulated grades through uncirculated mint-state grades. Specific standards and examples are provided as part of our submission materials.',
  },
  {
    id: 'how-long',
    question: 'How long does grading take?',
    answer:
      'Turnaround time depends on the service level selected and current volumes. Estimated timeframes for each service tier are listed in your submission details. We\'ll update this section with specific turnaround information as service tiers are finalized.',
  },
  {
    id: 'prepare-submission',
    question: 'How should I prepare coins for submission?',
    answer:
      'Handle coins by their edges and avoid cleaning them, as cleaning can affect originality and grade. Place each coin in an inert, non-PVC holder, complete the submission form, and package everything securely. Detailed packaging guidance is included with your submission kit.',
  },
  {
    id: 'after-submission',
    question: 'What happens after submission?',
    answer:
      'Once your package is received, each coin is checked in against your submission form. You\'ll receive confirmation of receipt, and the coins then move through authentication, grading, and encapsulation before being returned to you.',
  },
  {
    id: 'track-submission',
    question: 'Can I track my submission?',
    answer:
      'Submission tracking is planned for a future release. In the meantime, confirmation and status details are shared through the contact method provided on your submission form.',
  },
  {
    id: 'what-is-designation',
    question: 'What does a designation mean?',
    answer:
      'A designation is an additional note that highlights a specific quality or characteristic of a coin beyond its numeric grade - for example, exceptional strike detail or mirror-like surfaces. Designations help distinguish standout examples within the same grade.',
  },
  {
    id: 'authentication',
    question: 'How are coins authenticated?',
    answer:
      'Authentication combines expert visual examination with measurement and comparison against known genuine examples. Graders assess design details, metal characteristics, weight, and dimensions to confirm that a coin is genuine before a grade is assigned.',
  },
];
