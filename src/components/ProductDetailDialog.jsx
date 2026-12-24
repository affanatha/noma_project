import { useState } from 'react';
import {
  Box, Button, Dialog, DialogContent, IconButton, Typography, useMediaQuery,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import CloseIcon from '@mui/icons-material/Close';
import StarIcon from '@mui/icons-material/Star';
import CheckIcon from '@mui/icons-material/Check';
import QuantityStepper from './QuantityStepper';
import { FREE_SHIPPING_THRESHOLD } from '../data/checkout';
import { formatRupiah } from '../utils/format';

function DialogBody({ product, onClose, onAddToCart, onCheckoutNow }) {
  const [qty, setQty] = useState(1);
  const { id, name, price, rating, reviews, image, description, details } = product;

  return (
    <DialogContent sx={{ p: 0 }}>
      <IconButton
        aria-label="Close product details"
        onClick={onClose}
        sx={{ position: 'absolute', top: 8, right: 8, zIndex: 1, bgcolor: 'rgba(255,255,255,.85)', '&:hover': { bgcolor: '#fff' } }}
      >
        <CloseIcon />
      </IconButton>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
        <Box
          component="img"
          src={image}
          alt={name}
          sx={{ width: '100%', height: { xs: 280, md: '100%' }, minHeight: { md: 460 }, objectFit: 'cover', display: 'block', bgcolor: 'custom.tile' }}
        />

        <Box sx={{ p: { xs: 3, md: 4 }, display: 'flex', flexDirection: 'column' }}>
          <Typography id="product-dialog-title" variant="h2" component="h2" sx={{ fontSize: { xs: '1.8rem', md: '2.2rem' }, pr: 4 }}>
            {name}
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 1 }}>
            <StarIcon sx={{ fontSize: 18, color: 'custom.star' }} />
            <Typography variant="body2" color="text.secondary">{rating} ({reviews} reviews)</Typography>
          </Box>

          <Typography variant="h3" component="p" sx={{ fontFamily: 'inherit', fontWeight: 600, fontSize: '1.5rem', mt: 2 }}>
            {formatRupiah(price)}
          </Typography>

          <Typography color="text.secondary" sx={{ mt: 2 }}>{description}</Typography>

          <Box component="ul" sx={{ listStyle: 'none', m: 0, mt: 2, p: 0, display: 'grid', gap: 0.75 }}>
            {details.map((item) => (
              <Box component="li" key={item} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <CheckIcon sx={{ fontSize: 16, color: 'primary.main' }} />
                <Typography variant="body2">{item}</Typography>
              </Box>
            ))}
          </Box>

          <Typography variant="caption" color="text.secondary" sx={{ mt: 2 }}>
            Free regular shipping on orders over {formatRupiah(FREE_SHIPPING_THRESHOLD)}.
          </Typography>

          <Box sx={{ flex: 1 }} />

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 3 }}>
            <Typography variant="body2" sx={{ fontWeight: 500 }}>Quantity</Typography>
            <QuantityStepper value={qty} label={name} onChange={(q) => setQty(Math.max(1, q))} />
          </Box>

          <Box sx={{ display: 'grid', gap: 1.5, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, mt: 2 }}>
            <Button variant="outlined" size="large" onClick={() => onAddToCart(id, qty)}>
              Add to cart
            </Button>
            <Button variant="contained" size="large" onClick={() => onCheckoutNow(id, qty)}>
              Checkout now
            </Button>
          </Box>
        </Box>
      </Box>
    </DialogContent>
  );
}

export default function ProductDetailDialog({ product, onClose, onAddToCart, onCheckoutNow }) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Dialog
      open={Boolean(product)}
      onClose={onClose}
      fullScreen={fullScreen}
      fullWidth
      maxWidth="md"
      aria-labelledby="product-dialog-title"
      slotProps={{ paper: { sx: { borderRadius: fullScreen ? 0 : 3, overflow: 'hidden' } } }}
    >
      {/* key: jumlah kembali ke 1 setiap produk berganti */}
      {product && (
        <DialogBody
          key={product.id}
          product={product}
          onClose={onClose}
          onAddToCart={onAddToCart}
          onCheckoutNow={onCheckoutNow}
        />
      )}
    </Dialog>
  );
}
