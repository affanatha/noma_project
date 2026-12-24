import { ButtonBase, Box, Typography } from '@mui/material';

export default function CategoryCard({ category }) {
  return (
    <ButtonBase
      component="a"
      href="#featured"
      sx={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        borderRadius: 2,
        overflow: 'hidden',
        bgcolor: 'custom.tile',
        transition: 'box-shadow .2s',
        '&:hover': { boxShadow: '0 4px 14px rgba(60,50,30,.12)' },
      }}
    >
      <Box
        component="img"
        src={category.image}
        alt=""
        loading="lazy"
        sx={{ width: '100%', aspectRatio: '1 / 1', objectFit: 'cover', display: 'block' }}
      />
      <Typography variant="body2" sx={{ fontWeight: 500, py: 1.25 }}>
        {category.name}
      </Typography>
    </ButtonBase>
  );
}
