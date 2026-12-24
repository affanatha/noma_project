import { useState } from 'react';
import { Button, Snackbar } from '@mui/material';
import AnnouncementBar from '../components/AnnouncementBar';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import CategoryList from '../components/CategoryList';
import ProductSection from '../components/ProductSection';
import PromoBanner from '../components/PromoBanner';
import BrandStory from '../components/BrandStory';
import Newsletter from '../components/Newsletter';
import Footer from '../components/Footer';
import CartDrawer from '../components/CartDrawer';
import ProductDetailDialog from '../components/ProductDetailDialog';
import { useCart } from '../context/CartContext';
import { featuredProducts, bestSellers, getProductById } from '../data/products';

export default function HomePage({ onCheckout }) {
  const { count, addItem } = useCart();
  const [cartOpen, setCartOpen] = useState(false);
  const [addedName, setAddedName] = useState(null);
  const [selected, setSelected] = useState(null);
  const [wishlist, setWishlist] = useState(() => new Set());

  const addToCart = (id, qty = 1) => {
    addItem(id, qty);
    setAddedName(getProductById(id).name);
  };

  // Dari popup detail: tambah ke keranjang lalu tetap di toko.
  const addFromDialog = (id, qty) => {
    addToCart(id, qty);
    setSelected(null);
  };

  // Dari popup detail: tambah ke keranjang lalu langsung ke checkout.
  const checkoutNow = (id, qty) => {
    addItem(id, qty);
    setSelected(null);
    onCheckout();
  };
  const toggleWish = (id) =>
    setWishlist((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <>
      <span id="top" />
      <AnnouncementBar />
      <Navbar cartCount={count} onCartClick={() => setCartOpen(true)} />
      <main>
        <HeroSection />
        <CategoryList />
        <ProductSection
          id="featured"
          title="Featured Products"
          linkLabel="View all products"
          products={featuredProducts}
          wishlist={wishlist}
          onToggleWish={toggleWish}
          onAddToCart={addToCart}
          onViewProduct={setSelected}
        />
        <PromoBanner />
        <ProductSection
          id="best-sellers"
          title="Best-Selling Collection"
          linkLabel="View all"
          products={bestSellers}
          imageRatio={1.6}
          wishlist={wishlist}
          onToggleWish={toggleWish}
          onAddToCart={addToCart}
          onViewProduct={setSelected}
        />
        <BrandStory />
        <Newsletter />
      </main>
      <Footer />

      <ProductDetailDialog
        product={selected}
        onClose={() => setSelected(null)}
        onAddToCart={addFromDialog}
        onCheckoutNow={checkoutNow}
      />
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onCheckout={() => { setCartOpen(false); onCheckout(); }}
      />
      <Snackbar
        open={Boolean(addedName)}
        autoHideDuration={3000}
        onClose={(_, reason) => reason !== 'clickaway' && setAddedName(null)}
        message={`${addedName} added to cart`}
        action={
          <Button color="inherit" size="small" onClick={() => { setAddedName(null); setCartOpen(true); }}>
            View cart
          </Button>
        }
      />
    </>
  );
}
