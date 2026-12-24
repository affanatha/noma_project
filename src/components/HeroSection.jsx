import { Box, Container, Typography } from '@mui/material';
import ArrowButton from './ArrowButton';

const HERO_BG = '#F7EBDD';
const FADE = 'linear-gradient(to right, transparent 0%, transparent 10%, #000 42%)';

export default function HeroSection() {
  return (
    <Box
      component="section"
      sx={{ position: 'relative', bgcolor: HERO_BG, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
    >
      <Container
        maxWidth="lg"
        sx={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          alignItems: 'center',
          minHeight: { lg: 480 },
          py: { xs: 5, md: 6, lg: 0 },
        }}
      >
        <Box sx={{ maxWidth: 480 }}>
          <Typography variant="overline" color="primary" component="p">
            Live beautifully
          </Typography>
          <Typography
            variant="h1"
            component="h1"
            sx={{ fontSize: { xs: '2.6rem', md: '3.6rem' }, mt: 1.5, mb: 2.5 }}
          >
            Make room{' '}
            <Box component="br" sx={{ display: { xs: 'none', sm: 'inline' } }} />
            for better living
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 4, maxWidth: 400, fontSize: { md: '1.05rem' } }}>
            Discover thoughtfully designed home essentials that bring comfort, style, and calm to your space.
          </Typography>
          <ArrowButton href="#featured">Explore collection</ArrowButton>
        </Box>
      </Container>

      {/* Layar kecil: gambar di bawah teks. Layar lebar (lg+): gambar di kanan, memudar ke kiri. */}
      <Box
        component="img"
        src="/assets/hero-living-room.jpg"
        alt="Bright living room with a cream sofa, wooden shelf and plants"
        sx={{
          display: 'block',
          objectFit: 'cover',
          width: { xs: '100%', lg: '72%' },
          height: { xs: 240, sm: 320, lg: '100%' },
          position: { xs: 'static', lg: 'absolute' },
          top: { lg: 0 },
          right: { lg: 0 },
          maskImage: { lg: FADE },
          WebkitMaskImage: { lg: FADE },
        }}
      />
    </Box>
  );
}
