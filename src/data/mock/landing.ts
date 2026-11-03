import type { Benefit, ProcessStep } from '@/types';

/**
 * Mock marketing content for the landing page. Separated from presentation so
 * it can later be sourced from a CMS without touching the components.
 */

export const benefits: Benefit[] = [
  {
    id: 'authentication',
    title: 'Authentication',
    description:
      'Every coin is examined by trained graders to confirm it is genuine before a grade is ever assigned.',
  },
  {
    id: 'consistency',
    title: 'Consistent Grading',
    description:
      'A standardized scale and repeatable process mean a grade carries the same meaning every time.',
  },
  {
    id: 'preservation',
    title: 'Preservation',
    description:
      'Coins are sealed in tamper-evident holders that protect their surfaces for generations.',
  },
  {
    id: 'documentation',
    title: 'Documentation',
    description:
      'Each coin receives a verifiable certificate record that travels with it through every transaction.',
  },
  {
    id: 'confidence',
    title: 'Collector Confidence',
    description:
      'An independent assessment gives collectors and buyers a trusted, shared point of reference.',
  },
  {
    id: 'provenance',
    title: 'Provenance',
    description:
      'A permanent record of certification supports a coin\'s history and long-term value.',
  },
];

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: 'Submit',
    description:
      'Package your coins with a completed submission form and send them to us securely.',
  },
  {
    step: 2,
    title: 'Examine',
    description:
      'Our graders authenticate each coin and inspect it under controlled lighting.',
  },
  {
    step: 3,
    title: 'Grade',
    description:
      'Each coin is evaluated against our scale and assigned a grade and any designation.',
  },
  {
    step: 4,
    title: 'Certify',
    description:
      'The coin is encapsulated in a tamper-evident holder with a verifiable certificate.',
  },
  {
    step: 5,
    title: 'Return',
    description:
      'Your certified coins are packaged and returned to you, ready to verify online.',
  },
];
