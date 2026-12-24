import { useState } from 'react';
import { Alert, Box, Button, Chip, Container, Paper, Typography } from '@mui/material';
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined';
import CheckoutHeader from '../components/CheckoutHeader';
import OrderSummary from '../components/OrderSummary';
import Footer from '../components/Footer';
import { paymentOptions, shippingOptions } from '../data/checkout';
import { markOrderPaid } from '../utils/orders';
import { formatRupiah } from '../utils/format';

function paymentInstruction(order) {
  if (order.paymentId === 'bank') {
    return `Transfer ${formatRupiah(order.total)} to virtual account ${order.virtualAccount} within 24 hours.`;
  }
  if (order.paymentId === 'ewallet') {
    return `Open your e-wallet app, scan the QRIS code and pay ${formatRupiah(order.total)}. (Demo: no code is generated.)`;
  }
  return `Please prepare ${formatRupiah(order.total)} in cash for the courier.`;
}

export default function OrderSuccessPage({ order: initialOrder, onContinue }) {
  const [order, setOrder] = useState(initialOrder);
  const shipping = shippingOptions.find((o) => o.id === order.shippingId);
  const payment = paymentOptions.find((o) => o.id === order.paymentId);
  const needsPayment = order.status === 'Awaiting payment';

  const handlePaid = () => setOrder((prev) => markOrderPaid(prev.id) ?? prev);

  return (
    <>
      <CheckoutHeader onBack={onContinue} backLabel="Continue shopping" />
      <Container maxWidth="md" component="main" sx={{ py: { xs: 4, md: 6 } }}>
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <CheckCircleOutlinedIcon sx={{ fontSize: 64, color: 'primary.main' }} />
          <Typography variant="h1" sx={{ fontSize: { xs: '2.1rem', md: '2.8rem' }, my: 1 }}>
            Thank you, {order.customer.fullName.split(' ')[0]}!
          </Typography>
          <Typography color="text.secondary">
            Your order <strong>{order.id}</strong> has been placed. A confirmation would be sent to {order.customer.email}.
          </Typography>
          <Chip label={order.status} color={order.status === 'Awaiting payment' ? 'warning' : 'success'} sx={{ mt: 2 }} />
        </Box>

        {needsPayment && (
          <Alert
            severity="warning"
            sx={{ mb: 3 }}
            action={<Button color="inherit" size="small" onClick={handlePaid}>I have paid (demo)</Button>}
          >
            {paymentInstruction(order)}
          </Alert>
        )}
        {order.paymentId === 'cod' && <Alert severity="info" sx={{ mb: 3 }}>{paymentInstruction(order)}</Alert>}
        {order.status === 'Paid' && <Alert severity="success" sx={{ mb: 3 }}>Payment received. We are preparing your order.</Alert>}

        <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
          <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, borderColor: 'divider' }}>
            <Typography variant="h3" component="h2" sx={{ fontSize: '1.35rem', mb: 2 }}>Delivery details</Typography>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>{order.customer.fullName}</Typography>
            <Typography variant="body2">{order.customer.address}</Typography>
            <Typography variant="body2">{order.customer.city} {order.customer.postalCode}</Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>{order.customer.phone}</Typography>
            <Typography variant="body2"><strong>Shipping:</strong> {shipping?.label} ({shipping?.note})</Typography>
            <Typography variant="body2"><strong>Payment:</strong> {payment?.label}</Typography>
          </Paper>
          <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, borderColor: 'divider' }}>
            <Typography variant="h3" component="h2" sx={{ fontSize: '1.35rem', mb: 2 }}>Order summary</Typography>
            <OrderSummary items={order.items} subtotal={order.subtotal} shippingFee={order.shippingFee} total={order.total} />
          </Paper>
        </Box>

        <Box sx={{ textAlign: 'center', mt: 4 }}>
          <Button variant="contained" size="large" onClick={onContinue}>Continue shopping</Button>
        </Box>
      </Container>
      <Footer />
    </>
  );
}
