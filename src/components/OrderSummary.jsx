import { Box, Divider, Typography } from '@mui/material';
import { formatRupiah } from '../utils/format';

function Row({ label, value, bold }) {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', py: 0.5 }}>
      <Typography variant="body2" sx={{ fontWeight: bold ? 600 : 400 }}>{label}</Typography>
      <Typography variant="body2" sx={{ fontWeight: bold ? 600 : 400 }}>{value}</Typography>
    </Box>
  );
}

// Ringkasan item + total. Dipakai di Checkout dan halaman sukses.
export default function OrderSummary({ items, subtotal, shippingFee, total }) {
  return (
    <Box>
      <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 1.5, mb: 2 }}>
        {items.map((item) => (
          <Box component="li" key={item.id} sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
            <Box component="img" src={item.image} alt="" sx={{ width: 56, height: 56, objectFit: 'cover', borderRadius: 1.5 }} />
            <Box sx={{ flex: 1 }}>
              <Typography variant="body2" sx={{ fontWeight: 500 }}>{item.name}</Typography>
              <Typography variant="caption" color="text.secondary">Qty {item.qty}</Typography>
            </Box>
            <Typography variant="body2">{formatRupiah(item.price * item.qty)}</Typography>
          </Box>
        ))}
      </Box>
      <Divider sx={{ mb: 1 }} />
      <Row label="Subtotal" value={formatRupiah(subtotal)} />
      <Row label="Shipping" value={shippingFee === 0 ? 'Free' : formatRupiah(shippingFee)} />
      <Divider sx={{ my: 1 }} />
      <Row label="Total" value={formatRupiah(total)} bold />
    </Box>
  );
}
