import { useEffect, useState } from 'react';
import { CartProvider } from './context/CartContext';
import HomePage from './pages/HomePage';
import CheckoutPage from './pages/CheckoutPage';
import OrderSuccessPage from './pages/OrderSuccessPage';

// Navigasi sederhana berbasis state: home -> checkout -> success.
export default function App() {
  const [view, setView] = useState({ name: 'home' });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view.name]);

  const goHome = () => setView({ name: 'home' });

  return (
    <CartProvider>
      {view.name === 'home' && <HomePage onCheckout={() => setView({ name: 'checkout' })} />}
      {view.name === 'checkout' && (
        <CheckoutPage onBack={goHome} onOrderPlaced={(order) => setView({ name: 'success', order })} />
      )}
      {view.name === 'success' && <OrderSuccessPage order={view.order} onContinue={goHome} />}
    </CartProvider>
  );
}
