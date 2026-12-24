import { FREE_SHIPPING_THRESHOLD, shippingOptions } from '../data/checkout';

// Gratis ongkir hanya untuk pengiriman Regular dengan subtotal di atas batas.
export function calcTotals(subtotal, shippingId) {
  const option = shippingOptions.find((o) => o.id === shippingId) ?? shippingOptions[0];
  const shippingFee = option.id === 'regular' && subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : option.fee;
  return { subtotal, shippingFee, total: subtotal + shippingFee };
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^(\+62|62|0)8\d{8,12}$/;

export function validateCheckout(form) {
  const errors = {};
  if (form.fullName.trim().length < 3) errors.fullName = 'Enter your full name.';
  if (!EMAIL_PATTERN.test(form.email.trim())) errors.email = 'Enter a valid email, e.g. name@example.com.';
  if (!PHONE_PATTERN.test(form.phone.replace(/[\s-]/g, ''))) errors.phone = 'Enter a valid mobile number, e.g. 081234567890.';
  if (form.address.trim().length < 10) errors.address = 'Enter your full street address.';
  if (form.city.trim().length < 2) errors.city = 'Enter your city.';
  if (!/^\d{5}$/.test(form.postalCode.trim())) errors.postalCode = 'Postal code must be 5 digits.';
  return errors;
}
