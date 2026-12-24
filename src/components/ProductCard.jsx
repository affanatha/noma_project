import { Box, ButtonBase, Card, CardContent, CardMedia, IconButton, Link, Typography } from '@mui/material';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import StarIcon from '@mui/icons-material/Star';
import { formatRupiah } from '../utils/format';

export default function ProductCard({
  product,
  imageRatio = 1.15,
  showActions = true,
  wished = false,
  onToggleWish,
  onAddToCart,
  onView,
}) {
  const { name, price, rating, reviews, image } = product;

  return (
    <Card elevation={0} sx={{ bgcolor: 'transparent', borderRadius: 0 }}>
      <Box sx={{ position: 'relative', borderRadius: 2, overflow: 'hidden', bgcolor: 'custom.tile' }}>
        <CardMedia
          component="img"
          image={image}
          alt={name}
          loading="lazy"
          sx={{ aspectRatio: imageRatio, objectFit: 'cover', display: 'block', transform: 'scale(1.03)' }}
        />
        {onView && (
          <ButtonBase
            aria-label={`View details of ${name}`}
            onClick={() => onView(product)}
            sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
          />
        )}
        {showActions && (
          <IconButton
            size="small"
            aria-label={wished ? `Remove ${name} from wishlist` : `Add ${name} to wishlist`}
            aria-pressed={wished}
            onClick={() => onToggleWish?.(product.id)}
            sx={{
              position: 'absolute',
              top: 8,
              right: 8,
              zIndex: 1,
              bgcolor: 'rgba(255,255,255,.85)',
              '&:hover': { bgcolor: '#fff' },
            }}
          >
            {wished ? <FavoriteIcon fontSize="small" color="primary" /> : <FavoriteBorderIcon fontSize="small" />}
          </IconButton>
        )}
      </Box>

      <CardContent
        sx={{ p: 0, pt: 1.5, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 1, '&:last-child': { pb: 0 } }}
      >
        <Box>
          {onView ? (
            <Link
              component="button"
              type="button"
              underline="hover"
              color="inherit"
              variant="body2"
              onClick={() => onView(product)}
              sx={{ fontWeight: 500, textAlign: 'left', display: 'block' }}
            >
              {name}
            </Link>
          ) : (
            <Typography variant="body2" sx={{ fontWeight: 500 }}>{name}</Typography>
          )}
          <Typography variant="body2" sx={{ fontWeight: 600, mt: 0.25 }}>{formatRupiah(price)}</Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.5 }}>
            <StarIcon sx={{ fontSize: 15, color: 'custom.star' }} />
            <Typography variant="caption" color="text.secondary">
              {rating} ({reviews})
            </Typography>
          </Box>
        </Box>

        {showActions && (
          <IconButton
            aria-label={`Add ${name} to cart`}
            onClick={() => onAddToCart?.(product.id)}
            sx={{
              bgcolor: 'primary.main',
              color: '#fff',
              width: 36,
              height: 36,
              '&:hover': { bgcolor: 'primary.dark' },
            }}
          >
            <ShoppingCartOutlinedIcon sx={{ fontSize: 18 }} />
          </IconButton>
        )}
      </CardContent>
    </Card>
  );
}
