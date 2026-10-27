import type { Metadata } from 'next';
import { Inter, Playfair_Display, Source_Serif_4 } from 'next/font/google';
import ThemeRegistry from '@/theme/ThemeRegistry';
import SiteLayout from '@/components/layout/SiteLayout';
import './globals.css';

const sans = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

const serif = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  variable: '--font-serif',
});

const serifAlt = Source_Serif_4({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  variable: '--font-serif-alt',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://example.com'),
  title: {
    default: 'Meridian Coin Grading — Professional Coin Certification',
    template: '%s | Meridian Coin Grading',
  },
  description:
    'Professional, independent coin grading and certification. Authenticate, grade, and verify your coins with confidence.',
  applicationName: 'Meridian Coin Grading',
  keywords: [
    'coin grading',
    'coin certification',
    'numismatics',
    'certificate lookup',
    'coin authentication',
  ],
  openGraph: {
    title: 'Meridian Coin Grading',
    description:
      'Professional, independent coin grading and certification.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${sans.variable} ${serif.variable} ${serifAlt.variable}`}
    >
      <body>
        <ThemeRegistry>
          <SiteLayout>{children}</SiteLayout>
        </ThemeRegistry>
      </body>
    </html>
  );
}
