import type { ServiceFeesContent } from '@/types';

/**
 * Mock service-fee content for the Service Fees page.
 *
 * Two sections - Grading and Conservation. All values are tentative/editable:
 * change the strings here and the tables update. Third-party branding has been
 * removed and descriptions condensed to a maximum of two sentences.
 *
 * When a CMS is introduced, this object is replaced by a fetch in the
 * data-access layer (src/data/service-fees.ts) without touching the UI.
 */
export const mockServiceFees: ServiceFeesContent = {
  grading: {
    footnote:
      '*Values are based on the estimated book and/or declared value of the coin.',
    groups: [
      {
        id: 'coins-by-value',
        title: 'Canadian & USA coins',
        description:
          'Per-coin grading fees based on the declared value of each coin.',
        items: [
          {
            id: 'under-2500',
            label: 'Under $3,000*',
            price: '$30',
            note: 'per coin',
          },
          {
            id: '2500-10000',
            label: '$3,000 - $10,000*',
            price: '$50',
            note: 'per coin',
          },
          {
            id: 'over-10000',
            label: 'Over $10,000*',
            price: 'Please contact us',
          },
        ],
      },
      {
        id: 'gold-coins',
        title: 'Gold coins',
        description: 'Flat per-coin grading fee for all gold coins.',
        items: [
          {
            id: 'all-gold',
            label: 'All gold coins',
            price: '$100',
            note: 'per coin',
          },
        ],
      },
      {
        id: 'handling-additional',
        title: 'Shipping & handling',
        description:
          'Handling is charged per submission based on the number of coins, plus estimated return shipping.',
        items: [
          {
            id: 'return-shipping',
            label: 'Approximate return shipping',
            price: '$30',
            note: 'per submission',
          },
          {
            id: 'handling-1-5',
            label: '1 - 5 coins',
            price: '$10',
            note: 'handling',
          },
          {
            id: 'handling-6-15',
            label: '6 - 15 coins',
            price: '$20',
            note: 'handling',
          },
          {
            id: 'more-than-15',
            label: 'More than 15 coins',
            price: 'Please contact us',
          },
        ],
      },
    ],
  },
  conservation: {
    footnote:
      'Grading fees are additional. Turnaround is shown in working days plus the selected grading tier. Fees are tentative and subject to change.',
    tiers: [
      {
        id: 'modern-conservation',
        title: 'Modern Conservation',
        description:
          'All uncertified US or world coins from 1965 to present, or uncertified tokens and medals from 1990 to present, excluding oversize pieces over 45 mm. If conservation would not benefit a coin, it is moved to grading and a $5 per-coin evaluation fee applies.',
        maxValue: '$3,000',
        fee: '$25',
        turnaround: '30 days + grading tier',
      },
      {
        id: 'gold-conservation',
        title: 'Gold Conservation',
        description:
          'All uncertified gold coins, both vintage and modern, excluding oversize pieces over 45 mm. If conservation would not benefit a coin, it is moved to grading and a $5 per-coin evaluation fee applies.',
        maxValue: '$5,000',
        fee: '$50',
        turnaround: '30 days + grading tier',
      },
      {
        id: 'standard-conservation',
        title: 'Standard Conservation',
        description:
          'Available for all coins; an applicable grading tier must also be selected. If conservation would not benefit a coin, it is moved to grading and a $5 per-coin evaluation fee applies.',
        maxValue: '-',
        fee: '4% FMV ($25 min.)',
        turnaround: '30 days + grading tier',
      },
    ],
  },
};
