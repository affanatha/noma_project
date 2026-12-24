export const FREE_SHIPPING_THRESHOLD = 500000;
export const MAX_QTY = 10;

export const shippingOptions = [
  { id: 'regular', label: 'Regular', note: '3-5 business days', fee: 25000 },
  { id: 'express', label: 'Express', note: '1-2 business days', fee: 50000 },
];

export const paymentOptions = [
  { id: 'bank', label: 'Bank transfer (Virtual Account)', note: 'Pay within 24 hours' },
  { id: 'ewallet', label: 'E-wallet (QRIS)', note: 'Scan with any e-wallet app' },
  { id: 'cod', label: 'Cash on delivery', note: 'Pay the courier when it arrives' },
];
