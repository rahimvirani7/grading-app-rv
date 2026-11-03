/** Primary site navigation items. Single source shared by header and footer. */
export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Certificate Lookup', href: '/cert' },
  { label: 'How It Works', href: '/grading' },
  { label: 'Service Fees', href: '/service-fees' },
];
