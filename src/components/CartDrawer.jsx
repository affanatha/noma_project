import { Box, Button, Divider, Drawer, IconButton, LinearProgress, Typography } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import QuantityStepper from './QuantityStepper';
import { useCart } from '../context/CartContext';
import { FREE_SHIPPING_THRESHOLD } from '../data/checkout';
import { formatRupiah } from '../utils/format';

export default function CartDrawer({ open, onClose, onCheckout }) {
  const { lines, subtotal, count, setQty, removeItem } = useCart();
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  return (
    <Drawer anchor="right" open={open} onClose={onClose} PaperProps={{ sx: { width: { xs: '100%', sm: 400 } } }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 2.5, py: 2 }}>
        <Typography variant="h3" component="h2" sx={{ fontSize: '1.5rem' }}>
          Your cart{count > 0 && ` (${count})`}
        </Typography>
        <IconButton aria-label="Close cart" onClick={onClose}><CloseIcon /></IconButton>
      </Box>
      <Divider />

      {lines.length === 0 ? (
        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2, p: 4, textAlign: 'center' }}>
          <ShoppingBagOutlinedIcon sx={{ fontSize: 56, color: 'text.secondary' }} />
          <Typography>Your cart is empty. Add something you love to get started.</Typography>
          <Button variant="contained" onClick={onClose}>Continue shopping</Button>
        </Box>
      ) : (
        <>
          <Box sx={{ px: 2.5, py: 2, bgcolor: 'custom.newsletter' }}>
            <Typography variant="body2" sx={{ mb: 1 }}>
              {remaining === 0
                ? 'You get free regular shipping on this order.'
                : `Add ${formatRupiah(remaining)} more for free regular shipping.`}
            </Typography>
            <LinearProgress
              variant="determinate"
              value={Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)}
              aria-label="Progress to free shipping"
              sx={{ height: 6, borderRadius: 3, bgcolor: '#fff' }}
            />
          </Box>

          <Box component="ul" sx={{ flex: 1, overflowY: 'auto', listStyle: 'none', m: 0, p: 2.5, display: 'grid', gap: 2.5, alignContent: 'start' }}>
            {lines.map((line) => (
              <Box component="li" key={line.id} sx={{ display: 'flex', gap: 2 }}>
                <Box component="img" src={line.image} alt={line.name} sx={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 2, bgcolor: 'custom.tile' }} />
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 1 }}>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>{line.name}</Typography>
                    <IconButton size="small" aria-label={`Remove ${line.name}`} onClick={() => removeItem(line.id)} sx={{ mt: -0.5, mr: -0.5 }}>
                      <DeleteOutlinedIcon fontSize="small" />
                    </IconButton>
                  </Box>
                  <Typography variant="body2" color="text.secondary">{formatRupiah(line.price)}</Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 1 }}>
                    <QuantityStepper value={line.qty} label={line.name} onChange={(q) => setQty(line.id, q)} />
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>{formatRupiah(line.price * line.qty)}</Typography>
                  </Box>
                </Box>
              </Box>
            ))}
          </Box>

          <Divider />
          <Box sx={{ p: 2.5 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
              <Typography sx={{ fontWeight: 600 }}>Subtotal</Typography>
              <Typography sx={{ fontWeight: 600 }}>{formatRupiah(subtotal)}</Typography>
            </Box>
            <Typography variant="caption" color="text.secondary">Shipping is calculated at checkout.</Typography>
            <Button fullWidth variant="contained" size="large" sx={{ mt: 2 }} onClick={onCheckout}>
              Checkout
            </Button>
          </Box>
        </>
      )}
    </Drawer>
  );
}
