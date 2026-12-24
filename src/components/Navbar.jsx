import { useEffect, useState } from 'react';
import {
  AppBar, Toolbar, Box, Button, IconButton, InputBase, Badge, Menu, MenuItem,
  Drawer, List, ListItemButton, ListItemText, Container,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import MenuIcon from '@mui/icons-material/Menu';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

// target = id section di HomePage. 'top' = paling atas halaman.
const NAV_LINKS = [
  { label: 'Home', target: 'top' },
  {
    label: 'Shop',
    target: 'categories',
    menu: [
      { label: 'Shop by category', target: 'categories' },
      { label: 'Featured products', target: 'featured' },
      { label: 'Best sellers', target: 'best-sellers' },
      { label: 'Special offer', target: 'promo' },
    ],
  },
  { label: 'About', target: 'about' },
  { label: 'Journal', target: 'newsletter' }, // belum ada halaman Journal: menuju newsletter
  { label: 'Contact', target: 'contact' },
];

// Section yang sedang terlihat -> menu yang aktif.
const SECTION_TO_NAV = {
  categories: 'Shop',
  featured: 'Shop',
  'best-sellers': 'Shop',
  promo: 'Shop',
  about: 'About',
  newsletter: 'Journal',
  contact: 'Contact',
};

function SearchField({ sx }) {
  return (
    <Box
      sx={{
        display: 'flex', alignItems: 'center', gap: 1, px: 2, py: 0.5,
        bgcolor: 'background.paper', border: 1, borderColor: 'divider',
        borderRadius: 999, ...sx,
      }}
    >
      <SearchIcon fontSize="small" />
      <InputBase
        placeholder="Search products..."
        inputProps={{ 'aria-label': 'Search products' }}
        sx={{ flex: 1, fontSize: 14 }}
      />
    </Box>
  );
}

export default function Navbar({ cartCount = 0, onCartClick }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [active, setActive] = useState('Home');
  const [shopAnchor, setShopAnchor] = useState(null);

  // Tandai menu aktif sesuai posisi scroll.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(SECTION_TO_NAV[entry.target.id]);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    Object.keys(SECTION_TO_NAV).forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    const onScroll = () => { if (window.scrollY < 200) setActive('Home'); };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Pindah ke section. Jika drawer/menu terbuka, tunggu sampai tertutup.
  const goTo = (target, label) => (event) => {
    event.preventDefault();
    const delay = drawerOpen || shopAnchor ? 250 : 0;
    setDrawerOpen(false);
    setShopAnchor(null);
    setActive(label);
    setTimeout(() => {
      if (target === 'top') window.scrollTo({ top: 0 });
      else document.getElementById(target)?.scrollIntoView();
    }, delay);
  };

  return (
    <AppBar
      position="sticky" color="inherit" elevation={0}
      sx={{ bgcolor: 'background.default', borderBottom: 1, borderColor: 'divider' }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ minHeight: { xs: 60, md: 72 }, gap: 1.5 }}>
          <IconButton
            aria-label="Open menu"
            onClick={() => setDrawerOpen(true)}
            sx={{ display: { md: 'none' }, ml: -1 }}
          >
            <MenuIcon />
          </IconButton>

          <Box
            component="a" href="#top" aria-label="NOMA Studio home"
            onClick={goTo('top', 'Home')} sx={{ display: 'flex' }}
          >
            <Box
              component="img"
              src="/assets/logo-noma-studio.png"
              alt="NOMA Studio"
              sx={{ height: { xs: 30, md: 38 }, width: 'auto' }}
            />
          </Box>

          <Box component="nav" aria-label="Main" sx={{ display: { xs: 'none', md: 'flex' }, flex: 1, justifyContent: 'center', gap: 1 }}>
            {NAV_LINKS.map(({ label, target, menu }) => (
              <Button
                key={label}
                color="inherit"
                component="a"
                href={`#${target}`}
                aria-current={active === label ? 'location' : undefined}
                endIcon={menu ? <KeyboardArrowDownIcon fontSize="small" /> : null}
                onClick={menu ? (e) => { e.preventDefault(); setShopAnchor(e.currentTarget); } : goTo(target, label)}
                sx={{
                  borderRadius: 0,
                  fontWeight: 500,
                  borderBottom: 2,
                  borderColor: active === label ? 'primary.main' : 'transparent',
                  color: active === label ? 'primary.main' : 'text.primary',
                }}
              >
                {label}
              </Button>
            ))}
          </Box>

          <Box sx={{ flex: { xs: 1, md: 0 } }} />
          <SearchField sx={{ display: { xs: 'none', md: 'flex' }, width: 240 }} />
          <IconButton aria-label="Account"><PersonOutlinedIcon /></IconButton>
          <IconButton aria-label={`Open cart, ${cartCount} items`} onClick={onCartClick} sx={{ mr: -1 }}>
            <Badge badgeContent={cartCount} color="primary" showZero>
              <ShoppingCartOutlinedIcon />
            </Badge>
          </IconButton>
        </Toolbar>
      </Container>

      <Menu anchorEl={shopAnchor} open={Boolean(shopAnchor)} onClose={() => setShopAnchor(null)}>
        {NAV_LINKS.find((l) => l.menu).menu.map((item) => (
          <MenuItem key={item.target} component="a" href={`#${item.target}`} onClick={goTo(item.target, 'Shop')}>
            {item.label}
          </MenuItem>
        ))}
      </Menu>

      <Drawer anchor="left" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <Box component="nav" aria-label="Mobile" sx={{ width: 270, p: 2 }}>
          <SearchField sx={{ mb: 2 }} />
          <List>
            {NAV_LINKS.map(({ label, target }) => (
              <ListItemButton
                key={label}
                component="a"
                href={`#${target}`}
                selected={active === label}
                onClick={goTo(target, label)}
              >
                <ListItemText primary={label} />
              </ListItemButton>
            ))}
          </List>
        </Box>
      </Drawer>
    </AppBar>
  );
}
