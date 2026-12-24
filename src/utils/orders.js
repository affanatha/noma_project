// Pesanan disimpan di localStorage (tanpa backend).
const ORDERS_KEY = 'noma-orders';

export function loadOrders() {
  try {
    const parsed = JSON.parse(localStorage.getItem(ORDERS_KEY) ?? '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveOrders(orders) {
  try {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  } catch {
    // penyimpanan penuh atau diblokir: pesanan tetap tampil di sesi ini
  }
}

const randomDigits = (n) => Array.from({ length: n }, () => Math.floor(Math.random() * 10)).join('');

export function createOrder({ lines, form, shippingId, paymentId, totals }) {
  const now = new Date();
  const stamp = now.toISOString().slice(0, 10).replace(/-/g, '');
  const order = {
    id: `NOMA-${stamp}-${randomDigits(4)}`,
    createdAt: now.toISOString(),
    items: lines.map(({ id, name, price, qty, image }) => ({ id, name, price, qty, image })),
    customer: { ...form },
    shippingId,
    paymentId,
    virtualAccount: paymentId === 'bank' ? `8808${randomDigits(11)}` : null,
    ...totals,
    status: paymentId === 'cod' ? 'Processing' : 'Awaiting payment',
  };
  saveOrders([order, ...loadOrders()]);
  return order;
}

export function markOrderPaid(orderId) {
  const orders = loadOrders().map((o) => (o.id === orderId ? { ...o, status: 'Paid' } : o));
  saveOrders(orders);
  return orders.find((o) => o.id === orderId);
}
