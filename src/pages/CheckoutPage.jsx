import { useState } from 'react';
import {
  Alert, Box, Button, Container, FormControl, FormControlLabel, Paper, Radio, RadioGroup, TextField, Typography,
} from '@mui/material';
import CheckoutHeader from '../components/CheckoutHeader';
import OrderSummary from '../components/OrderSummary';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';
import { paymentOptions, shippingOptions } from '../data/checkout';
import { calcTotals, validateCheckout } from '../utils/checkout';
import { createOrder } from '../utils/orders';
import { formatRupiah } from '../utils/format';

const EMPTY_FORM = { fullName: '', email: '', phone: '', address: '', city: '', postalCode: '' };

function Section({ title, children }) {
  return (
    <Paper variant="outlined" sx={{ p: { xs: 2, md: 3 }, borderRadius: 3, borderColor: 'divider' }}>
      <Typography variant="h3" component="h2" sx={{ fontSize: '1.35rem', mb: 2 }}>{title}</Typography>
      {children}
    </Paper>
  );
}

function OptionGroup({ name, label, value, onChange, options, renderPrice }) {
  return (
    <FormControl fullWidth>
      <RadioGroup aria-label={label} name={name} value={value} onChange={(e) => onChange(e.target.value)} sx={{ gap: 1 }}>
        {options.map((o) => (
          <Box
            key={o.id}
            sx={{ border: 1, borderRadius: 2, px: 1.5, borderColor: value === o.id ? 'primary.main' : 'divider', bgcolor: value === o.id ? 'custom.tile' : 'transparent' }}
          >
            <FormControlLabel
              value={o.id}
              control={<Radio />}
              sx={{ width: '100%', m: 0, py: 0.5 }}
              label={
                <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, width: '100%' }}>
                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>{o.label}</Typography>
                    <Typography variant="caption" color="text.secondary">{o.note}</Typography>
                  </Box>
                  {renderPrice && <Typography variant="body2" sx={{ fontWeight: 600 }}>{renderPrice(o)}</Typography>}
                </Box>
              }
              slotProps={{ typography: { sx: { flex: 1 } } }}
            />
          </Box>
        ))}
      </RadioGroup>
    </FormControl>
  );
}

export default function CheckoutPage({ onBack, onOrderPlaced }) {
  const { lines, subtotal, clearCart } = useCart();
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [shippingId, setShippingId] = useState('regular');
  const [paymentId, setPaymentId] = useState('bank');

  const totals = calcTotals(subtotal, shippingId);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const field = (name, extra) => ({
    name,
    value: form[name],
    onChange: handleChange,
    error: Boolean(errors[name]),
    helperText: errors[name],
    fullWidth: true,
    required: true,
    ...extra,
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    const found = validateCheckout(form);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      document.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }
    const order = createOrder({ lines, form, shippingId, paymentId, totals });
    clearCart();
    onOrderPlaced(order);
  };

  if (lines.length === 0) {
    return (
      <>
        <CheckoutHeader onBack={onBack} />
        <Container maxWidth="sm" sx={{ py: 10, textAlign: 'center' }}>
          <Typography variant="h2" sx={{ fontSize: '2rem', mb: 2 }}>Your cart is empty</Typography>
          <Typography color="text.secondary" sx={{ mb: 3 }}>Add a few products before checking out.</Typography>
          <Button variant="contained" onClick={onBack}>Continue shopping</Button>
        </Container>
      </>
    );
  }

  return (
    <>
      <CheckoutHeader onBack={onBack} />
      <Container maxWidth="lg" component="main" sx={{ py: { xs: 3, md: 5 } }}>
        <Typography variant="h1" sx={{ fontSize: { xs: '2.1rem', md: '2.8rem' }, mb: 1 }}>Checkout</Typography>
        <Alert severity="info" sx={{ mb: 3 }}>
          This is a demo store. No real payment is made and nothing is sent to a server.
        </Alert>

        <Box sx={{ display: 'grid', gap: 3, alignItems: 'start', gridTemplateColumns: { xs: '1fr', md: '1.4fr 1fr' } }}>
          <Box component="form" id="checkout-form" onSubmit={handleSubmit} noValidate sx={{ display: 'grid', gap: 3 }}>
            <Section title="Contact and delivery">
              <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' } }}>
                <Box sx={{ gridColumn: { sm: '1 / -1' } }}>
                  <TextField label="Full name" autoComplete="name" {...field('fullName')} />
                </Box>
                <TextField label="Email" type="email" autoComplete="email" {...field('email')} />
                <TextField label="Mobile number" type="tel" autoComplete="tel" {...field('phone')} />
                <Box sx={{ gridColumn: { sm: '1 / -1' } }}>
                  <TextField label="Street address" multiline minRows={2} autoComplete="street-address" {...field('address')} />
                </Box>
                <TextField label="City" autoComplete="address-level2" {...field('city')} />
                <TextField label="Postal code" autoComplete="postal-code" inputProps={{ inputMode: 'numeric', maxLength: 5 }} {...field('postalCode')} />
              </Box>
            </Section>

            <Section title="Shipping method">
              <OptionGroup
                name="shipping"
                label="Shipping method"
                value={shippingId}
                onChange={setShippingId}
                options={shippingOptions}
                renderPrice={(o) => {
                  const fee = calcTotals(subtotal, o.id).shippingFee;
                  return fee === 0 ? 'Free' : formatRupiah(fee);
                }}
              />
            </Section>

            <Section title="Payment method">
              <OptionGroup name="payment" label="Payment method" value={paymentId} onChange={setPaymentId} options={paymentOptions} />
            </Section>
          </Box>

          <Paper variant="outlined" sx={{ p: { xs: 2, md: 3 }, borderRadius: 3, borderColor: 'divider', position: { md: 'sticky' }, top: { md: 24 } }}>
            <Typography variant="h3" component="h2" sx={{ fontSize: '1.35rem', mb: 2 }}>Order summary</Typography>
            <OrderSummary items={lines} {...totals} />
            <Button type="submit" form="checkout-form" fullWidth size="large" variant="contained" sx={{ mt: 3 }}>
              Place order · {formatRupiah(totals.total)}
            </Button>
          </Paper>
        </Box>
      </Container>
      <Footer />
    </>
  );
}
