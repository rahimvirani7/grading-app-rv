import type { Benefit, ProcessStep } from '@/types';
import { benefits, processSteps } from './mock/landing';

/**
 * Landing-page content data-access layer. Thin wrappers over mock content so
 * the CMS migration is a data-layer change, not a component rewrite.
 */
export async function getBenefits(): Promise<Benefit[]> {
  return benefits;
}

export async function getProcessSteps(): Promise<ProcessStep[]> {
  return processSteps;
}
