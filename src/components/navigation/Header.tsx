'use client';

import * as React from 'react';
import NextLink from 'next/link';
import { usePathname } from 'next/navigation';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import useScrollTrigger from '@mui/material/useScrollTrigger';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import Logo from '@/components/common/Logo';
import { palette } from '@/theme/colors';
import { navLinks } from './navLinks';

/**
 * Responsive site header.
 *
 * Desktop: inline navigation with a primary CTA.
 * Mobile: a hamburger button opens an accessible temporary Drawer.
 * The AppBar gains a subtle border + background once the page is scrolled.
 */
export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const scrolled = useScrollTrigger({
    disableHysteresis: true,
    threshold: 8,
  });

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  const closeDrawer = () => setMobileOpen(false);

  return (
    <AppBar
      position="sticky"
      component="header"
      data-testid="site-header"
      sx={{
        backgroundColor: scrolled
          ? 'rgba(250, 248, 243, 0.9)'
          : 'background.default',
        backdropFilter: scrolled ? 'saturate(180%) blur(8px)' : 'none',
        borderBottom: '1px solid',
        borderColor: scrolled ? 'divider' : 'transparent',
        transition: 'background-color 200ms ease, border-color 200ms ease',
      }}
    >
      <Container>
        <Toolbar disableGutters sx={{ minHeight: { xs: 64, md: 76 } }}>
          <Box sx={{ flexGrow: 1 }}>
            <Logo />
          </Box>

          {/* Desktop navigation */}
          <Stack
            direction="row"
            spacing={1}
            component="nav"
            aria-label="Primary"
            data-testid="header-nav-desktop"
            sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center' }}
          >
            {navLinks.map((link) => (
              <Button
                key={link.href}
                component={NextLink}
                href={link.href}
                data-testid={`header-nav-link-${link.href === '/' ? 'home' : link.href.replace(/\//g, '')}`}
                aria-current={isActive(link.href) ? 'page' : undefined}
                sx={{
                  color: isActive(link.href) ? 'primary.main' : 'text.secondary',
                  borderBottom: isActive(link.href)
                    ? `2px solid ${palette.gold[700]}`
                    : '2px solid transparent',
                  borderRadius: 0,
                  padding: '10px 16px',
                  fontWeight: isActive(link.href) ? 700 : 600,
                  textTransform: 'none',
                  letterSpacing: 0,
                  '&:hover': { color: 'primary.main', backgroundColor: 'transparent' },
                }}
              >
                {link.label}
              </Button>
            ))}
            <Button
              component={NextLink}
              href="/cert"
              variant="contained"
              color="primary"
              data-testid="header-cta-verify"
              sx={{ ml: 1 }}
            >
              Verify Certificate
            </Button>
          </Stack>

          {/* Mobile menu trigger */}
          <IconButton
            edge="end"
            color="inherit"
            aria-label="Open navigation menu"
            data-testid="header-menu-button"
            onClick={() => setMobileOpen(true)}
            sx={{ display: { xs: 'inline-flex', md: 'none' }, color: 'primary.main' }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </Container>

      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={closeDrawer}
        ModalProps={{ keepMounted: true }}
        data-testid="header-drawer"
        slotProps={{ paper: { sx: { width: { xs: '80%', sm: 320 } } } }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            px: 2,
            py: 1.5,
          }}
        >
          <Logo />
          <IconButton
            aria-label="Close navigation menu"
            data-testid="header-drawer-close"
            onClick={closeDrawer}
          >
            <CloseIcon />
          </IconButton>
        </Box>
        <Divider />
        <Box component="nav" aria-label="Primary mobile" data-testid="header-nav-mobile">
          <List>
            {navLinks.map((link) => (
              <ListItem key={link.href} disablePadding>
                <ListItemButton
                  component={NextLink}
                  href={link.href}
                  onClick={closeDrawer}
                  selected={isActive(link.href)}
                  data-testid={`header-drawer-link-${link.href === '/' ? 'home' : link.href.replace(/\//g, '')}`}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                >
                  <ListItemText
                    primary={link.label}
                    slotProps={{
                      primary: {
                        sx: { fontWeight: isActive(link.href) ? 700 : 500 },
                      },
                    }}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
        <Box sx={{ px: 2, mt: 'auto', pb: 3 }}>
          <Button
            component={NextLink}
            href="/cert"
            onClick={closeDrawer}
            variant="contained"
            color="primary"
            fullWidth
            data-testid="header-drawer-cta-verify"
          >
            Verify Certificate
          </Button>
        </Box>
      </Drawer>
    </AppBar>
  );
}
