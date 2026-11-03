import type { ServiceFeesContent } from '@/types';
import { mockServiceFees } from './mock/service-fees';

/**
 * Service-fees data-access layer. Components consume this, not the mock file
 * directly, so a CMS can later back it without any UI changes.
 */
export async function getServiceFees(): Promise<ServiceFeesContent> {
  return mockServiceFees;
}
