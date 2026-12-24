import { createTheme } from '@mui/material/styles';

const serif = '"Newsreader", Georgia, serif';

const theme = createTheme({
  palette: {
    primary: { main: '#5E6B35', dark: '#4C5829', contrastText: '#fff' },
    background: { default: '#FAF5F0', paper: '#FFFFFF' },
    text: { primary: '#222222', secondary: '#5F5B55' },
    divider: '#E9E1D8',
    // warna khusus NOMA, dipakai lewat sx: bgcolor="custom.tile"
    custom: {
      announcement: '#655F48',
      tile: '#F7EEE5',
      newsletter: '#E6E3CF',
      promo: '#DCCBB0',
      star: '#F2A33A',
    },
  },
  typography: {
    fontFamily: '"DM Sans", system-ui, sans-serif',
    h1: { fontFamily: serif, fontWeight: 400, lineHeight: 1.08, letterSpacing: '-0.015em' },
    h2: { fontFamily: serif, fontWeight: 400, lineHeight: 1.15, letterSpacing: '-0.01em' },
    h3: { fontFamily: serif, fontWeight: 400, lineHeight: 1.2 },
    button: { textTransform: 'none', fontWeight: 600 },
    overline: { fontWeight: 600, letterSpacing: '0.12em', lineHeight: 1.5 },
  },
  shape: { borderRadius: 8 },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: { scrollBehavior: 'smooth' },
        // offset agar judul section tidak tertutup navbar sticky
        'section[id], footer[id]': { scrollMarginTop: '88px' },
        '@media (prefers-reduced-motion: reduce)': { html: { scrollBehavior: 'auto' } },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { borderRadius: 999 } },
    },
  },
});

export default theme;
