import Box from '@mui/material/Box';
import Header from '@/components/navigation/Header';
import Footer from './Footer';

/**
 * Application shell shared by every route: sticky header, the page content as
 * the main landmark, and the footer pinned to the bottom on short pages.
 */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100dvh' }}>
      <Header />
      <Box component="main" sx={{ flex: 1 }}>
        {children}
      </Box>
      <Footer />
    </Box>
  );
}
