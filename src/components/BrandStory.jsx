import { Box, Container, Typography } from '@mui/material';
import ArrowButton from './ArrowButton';

export default function BrandStory() {
  return (
    <Container maxWidth="lg" component="section" id="about" aria-label="Our story" sx={{ py: { xs: 3, md: 5 } }}>
      <Box
        sx={{
          display: 'grid',
          alignItems: 'center',
          gap: { xs: 3, md: 6 },
          gridTemplateColumns: { xs: '1fr', md: '1.15fr 1fr' },
        }}
      >
        <Box
          component="img"
          src="/assets/brand-story-image.jpg"
          alt="Framed NOMA Studio print beside a vase and a stack of books"
          loading="lazy"
          sx={{ width: '100%', aspectRatio: '1.55', objectFit: 'cover', borderRadius: 3, display: 'block' }}
        />
        <Box>
          <Typography variant="overline" color="text.secondary">Our story</Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '2.6rem' }, my: 1.5 }}>
            A home for a better you
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 3, maxWidth: 420 }}>
            NOMA Studio was born from a simple belief: that a well-designed space can bring a calmer mind,
            a happier heart, and a more inspired life.
          </Typography>
          <ArrowButton href="#">Learn more</ArrowButton>
        </Box>
      </Box>
    </Container>
  );
}
