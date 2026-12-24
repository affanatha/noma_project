import { Box, Container } from '@mui/material';
import CategoryCard from './CategoryCard';
import { categories } from '../data/categories';

export default function CategoryList() {
  return (
    <Container maxWidth="lg" component="section" id="categories" aria-label="Shop by category" sx={{ py: { xs: 4, md: 6 } }}>
      <Box
        sx={{
          display: 'grid',
          gap: { xs: 1.5, md: 2 },
          gridTemplateColumns: { xs: 'repeat(3, 1fr)', md: 'repeat(6, 1fr)' },
        }}
      >
        {categories.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </Box>
    </Container>
  );
}
