import { Box, Container, Link, Typography } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ProductCard from './ProductCard';

export default function ProductSection({
  id,
  title,
  linkLabel,
  products,
  imageRatio,
  showActions = true,
  wishlist,
  onToggleWish,
  onAddToCart,
  onViewProduct,
}) {
  return (
    <Container maxWidth="lg" component="section" id={id} aria-labelledby={`${id}-title`} sx={{ py: { xs: 3, md: 4 } }}>
      <Box sx={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', mb: 3 }}>
        <Typography id={`${id}-title`} variant="h3" component="h2" sx={{ fontSize: { xs: '1.6rem', md: '2rem' } }}>
          {title}
        </Typography>
        <Link
          href="#"
          underline="hover"
          color="primary"
          sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, fontSize: 13, fontWeight: 600 }}
        >
          {linkLabel} <ArrowForwardIcon sx={{ fontSize: 15 }} />
        </Link>
      </Box>

      <Box
        sx={{
          display: 'grid',
          gap: { xs: 2, md: 3 },
          gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
        }}
      >
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            imageRatio={imageRatio}
            showActions={showActions}
            wished={wishlist?.has(product.id)}
            onToggleWish={onToggleWish}
            onAddToCart={onAddToCart}
            onView={onViewProduct}
          />
        ))}
      </Box>
    </Container>
  );
}
