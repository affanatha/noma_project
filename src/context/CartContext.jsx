import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { getProductById } from '../data/products';
import { MAX_QTY } from '../data/checkout';

const STORAGE_KEY = 'noma-cart';
const CartContext = createContext(null);

function loadCart() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item) => getProductById(item.id) && item.qty > 0);
  } catch {
    return [];
  }
}

function reducer(items, action) {
  switch (action.type) {
    case 'add': {
      const found = items.find((i) => i.id === action.id);
      if (!found) return [...items, { id: action.id, qty: Math.min(action.qty, MAX_QTY) }];
      return items.map((i) => (i.id === action.id ? { ...i, qty: Math.min(i.qty + action.qty, MAX_QTY) } : i));
    }
    case 'setQty':
      if (action.qty <= 0) return items.filter((i) => i.id !== action.id);
      return items.map((i) => (i.id === action.id ? { ...i, qty: Math.min(action.qty, MAX_QTY) } : i));
    case 'remove':
      return items.filter((i) => i.id !== action.id);
    case 'clear':
      return [];
    default:
      return items;
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, undefined, loadCart);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // abaikan jika penyimpanan tidak tersedia
    }
  }, [items]);

  const value = useMemo(() => {
    const lines = items.map((item) => ({ ...getProductById(item.id), qty: item.qty }));
    return {
      lines,
      count: lines.reduce((sum, l) => sum + l.qty, 0),
      subtotal: lines.reduce((sum, l) => sum + l.price * l.qty, 0),
      addItem: (id, qty = 1) => dispatch({ type: 'add', id, qty }),
      setQty: (id, qty) => dispatch({ type: 'setQty', id, qty }),
      removeItem: (id) => dispatch({ type: 'remove', id }),
      clearCart: () => dispatch({ type: 'clear' }),
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
}
