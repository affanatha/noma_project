import { Box, Container, Typography } from '@mui/material';
import ArrowButton from './ArrowButton';

export default function PromoBanner() {
  return (
    <Container maxWidth="lg" component="section" id="promo" aria-label="Special offer" sx={{ py: { xs: 3, md: 5 } }}>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1.1fr 1fr' },
          borderRadius: 3,
          overflow: 'hidden',
          bgcolor: 'custom.promo',
        }}
      >
        {/* scale kecil menyembunyikan sudut putih bawaan gambar */}
        <Box sx={{ overflow: 'hidden', minHeight: { xs: 220, md: 'auto' } }}>
          <Box
            component="img"
            src="/assets/bedroom-lifestyle-banner.jpg"
            alt="Bedroom with wooden headboard, olive cushion and a vase of leaves"
            loading="lazy"
            sx={{ width: '100%', height: '100%', minHeight: 220, objectFit: 'cover', display: 'block', transform: 'scale(1.05)' }}
          />
        </Box>
        <Box sx={{ p: { xs: 3, md: 6 }, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <Typography variant="overline" color="primary">Special offer</Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: '2.2rem', md: '2.8rem' }, my: 1 }}>
            Up to 50% Off
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 3 }}>
            Refresh your home with our exclusive sale.
          </Typography>
          <Box><ArrowButton href="#best-sellers">Shop the sale</ArrowButton></Box>
        </Box>
      </Box>
    </Container>
  );
}
