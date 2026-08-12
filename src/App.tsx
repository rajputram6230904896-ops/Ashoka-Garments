/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Categories } from './components/Categories';
import { ProductGrid } from './components/ProductGrid';
import { OutfitBuilder } from './components/OutfitBuilder';
import { AboutSection } from './components/AboutSection';
import { ReviewsSection } from './components/ReviewsSection';
import { InstagramFeed } from './components/InstagramFeed';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { WishlistModal } from './components/WishlistModal';

import { Product, CategoryType, Currency, CartItem, ColorOption } from './types';
import { PRODUCTS_DATA, CURRENCIES } from './data/products';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Check, Heart, ShoppingBag } from 'lucide-react';

export default function App() {
  const [products] = useState<Product[]>(PRODUCTS_DATA);
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currency, setCurrency] = useState<Currency>(CURRENCIES[0]);

  // Cart and Wishlist State
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>(['ash-001', 'ash-003']);

  // Modals and Drawers
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [appliedDiscountPercent, setAppliedDiscountPercent] = useState<number>(0);

  // Toast Notifications
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleNavigateToSection = (sectionId: string) => {
    if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const elem = document.getElementById(sectionId) || document.getElementById(`${sectionId}-section`);
      if (elem) {
        elem.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  // Add item to cart
  const handleAddToCart = (product: Product, size: string, color: ColorOption, quantity = 1) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedSize === size &&
          item.selectedColor.name === color.name
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        const newItem: CartItem = {
          id: `${product.id}-${size}-${color.name}-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
          product,
          selectedSize: size,
          selectedColor: color,
          quantity,
        };
        return [...prev, newItem];
      }
    });

    showToast(`Added ${quantity}x "${product.name}" (${size}) to Cart!`);
  };

  // Direct Buy Now handler
  const handleBuyNow = (product: Product, size: string, color: ColorOption, quantity = 1) => {
    handleAddToCart(product, size, color, quantity);
    setIsCartOpen(false);
    setQuickViewProduct(null);
    setIsCheckoutOpen(true);
  };

  // Bundle Add to Cart
  const handleAddBundleToCart = (items: { product: Product; size: string; color: ColorOption }[]) => {
    items.forEach((item) => {
      handleAddToCart(item.product, item.size, item.color, 1);
    });
    setAppliedDiscountPercent(20);
    showToast('3-Piece Outfit Bundle (20% Off) Added to Cart!');
    setIsCartOpen(true);
  };

  // Bundle Buy Now
  const handleBuyBundleNow = (items: { product: Product; size: string; color: ColorOption }[]) => {
    handleAddBundleToCart(items);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  // Update quantity in cart
  const handleUpdateCartQuantity = (cartItemId: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveCartItem(cartItemId);
    } else {
      setCartItems((prev) =>
        prev.map((item) => (item.id === cartItemId ? { ...item, quantity: newQty } : item))
      );
    }
  };

  // Remove cart item
  const handleRemoveCartItem = (cartItemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== cartItemId));
  };

  // Toggle wishlist item
  const handleToggleWishlist = (product: Product) => {
    setWishlistIds((prev) => {
      if (prev.includes(product.id)) {
        showToast(`Removed "${product.name}" from Wishlist`);
        return prev.filter((id) => id !== product.id);
      } else {
        showToast(`Added "${product.name}" to Saved Wishlist!`);
        return [...prev, product.id];
      }
    });
  };

  const wishlistProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-100/60 via-white to-pink-50/80 text-neutral-900 font-sans selection:bg-pink-300 selection:text-pink-950">
      
      {/* Floating Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className="fixed top-20 right-6 z-50 bg-rose-600 text-white px-5 py-3 rounded-2xl font-bold text-xs shadow-2xl flex items-center gap-2.5 border border-rose-500"
          >
            <Sparkles className="w-4 h-4 fill-current shrink-0 text-pink-200" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Sticky Navbar */}
      <Navbar
        cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        currency={currency}
        onCurrencyChange={setCurrency}
        onNavigateToSection={handleNavigateToSection}
      />

      {/* Main Page Layout Sections */}
      <main>
        {/* Hero Section */}
        <Hero
          onShopNow={() => handleNavigateToSection('catalog')}
          onExploreCollection={() => handleNavigateToSection('categories')}
        />

        {/* Categories Grid */}
        <Categories
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onNavigateToCatalog={() => handleNavigateToSection('catalog')}
        />

        {/* Full Catalog Section */}
        <ProductGrid
          products={products}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          currency={currency}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
          onBuyNow={handleBuyNow}
          onQuickView={(p) => setQuickViewProduct(p)}
        />

        {/* 3D Style Studio / Mix & Match Outfit Curator */}
        <OutfitBuilder
          products={products}
          currency={currency}
          onAddBundleToCart={handleAddBundleToCart}
          onBuyBundleNow={handleBuyBundleNow}
        />

        {/* Brand Story & Heritage */}
        <AboutSection />

        {/* Patron Reviews */}
        <ReviewsSection />

        {/* Instagram Lookbook Feed */}
        <InstagramFeed />

        {/* Contact & Boutique Info */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer
        onSelectCategory={setSelectedCategory}
        onNavigateToSection={handleNavigateToSection}
      />

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={quickViewProduct}
        currency={currency}
        isWishlisted={quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false}
        onClose={() => setQuickViewProduct(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
      />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        currency={currency}
        onProceedToCheckout={(discountPercent) => {
          setAppliedDiscountPercent(discountPercent);
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cartItems}
        currency={currency}
        appliedDiscountPercent={appliedDiscountPercent}
        onClearCart={() => setCartItems([])}
      />

      {/* Wishlist Modal */}
      <WishlistModal
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistProducts={wishlistProducts}
        currency={currency}
        onRemoveFromWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
      />

    </div>
  );
}
