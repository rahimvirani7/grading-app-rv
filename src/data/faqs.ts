import type { FAQItem } from '@/types';
import { mockFaqs } from './mock/faqs';

/**
 * FAQ data-access layer. Components consume this, not the mock file directly,
 * so a CMS can later back it without UI changes.
 */
export async function getFaqs(): Promise<FAQItem[]> {
  return mockFaqs;
}
