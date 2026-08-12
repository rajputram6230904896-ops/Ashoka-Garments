import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, Trash2, Tag, ArrowRight, ShieldCheck, Sparkles, Check } from 'lucide-react';
import { CartItem, Currency } from '../types';
import { formatPrice } from '../utils/formatters';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (cartItemId: string, newQty: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  currency: Currency;
  onProceedToCheckout: (appliedDiscountPercent: number) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  currency,
  onProceedToCheckout,
}) => {
  if (!isOpen) return null;

  const [couponCode, setCouponCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState<number>(0);
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');

  const subtotal = items.reduce((acc, item) => {
    const price = item.product.discountPrice || item.product.price;
    return acc + price * item.quantity;
  }, 0);

  const discountAmount = Math.round(subtotal * (appliedDiscount / 100));
  const freeShippingThreshold = 2000;
  const shippingFee = subtotal >= freeShippingThreshold || subtotal === 0 ? 0 : 150;
  const tax = Math.round((subtotal - discountAmount) * 0.12); // 12% GST
  const finalTotal = subtotal - discountAmount + shippingFee + tax;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    setCouponSuccess('');

    const code = couponCode.trim().toUpperCase();
    if (code === 'ASHOKA15') {
      setAppliedDiscount(15);
      setCouponSuccess('15% Festive Discount Applied!');
    } else if (code === 'WELCOME20') {
      setAppliedDiscount(20);
      setCouponSuccess('20% Welcome Offer Applied!');
    } else {
      setCouponError('Invalid coupon. Try ASHOKA15 or WELCOME20');
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-neutral-950/80 backdrop-blur-sm"
        />

        {/* Drawer Window */}
        <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-screen max-w-md bg-white border-l border-pink-200 text-neutral-900 flex flex-col justify-between shadow-2xl"
          >
            
            {/* Drawer Header */}
            <div className="p-6 border-b border-pink-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-rose-600" />
                <h2 className="text-lg font-serif font-bold text-neutral-900">Your Shopping Cart</h2>
                <span className="text-xs bg-pink-100 text-rose-800 font-extrabold px-2.5 py-0.5 rounded-full border border-pink-200">
                  {items.reduce((sum, i) => sum + i.quantity, 0)} Items
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-neutral-400 hover:text-neutral-900 rounded-full hover:bg-pink-50 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Shipping Progress Indicator */}
            <div className="bg-pink-50 px-6 py-3 border-b border-pink-200 text-xs">
              {subtotal >= freeShippingThreshold ? (
                <div className="flex items-center gap-2 text-emerald-700 font-bold">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Congratulations! You qualify for <strong>FREE Express Shipping</strong>!</span>
                </div>
              ) : (
                <div>
                  <div className="flex justify-between text-neutral-700 font-medium mb-1">
                    <span>Add {formatPrice(freeShippingThreshold - subtotal, currency)} more for Free Express Shipping</span>
                    <span className="font-bold text-rose-700">{Math.round((subtotal / freeShippingThreshold) * 100)}%</span>
                  </div>
                  <div className="w-full bg-pink-100 rounded-full h-1.5 overflow-hidden">
                    <div 
                      className="bg-pink-600 h-full rounded-full transition-all duration-300"
                      style={{ width: `${Math.min(100, (subtotal / freeShippingThreshold) * 100)}%` }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 divide-y divide-pink-100">
              {items.length === 0 ? (
                <div className="text-center py-16 space-y-4">
                  <ShoppingBag className="w-12 h-12 text-pink-300 mx-auto animate-bounce" />
                  <p className="text-sm text-neutral-600 font-medium">Your shopping bag is currently empty.</p>
                  <button
                    onClick={onClose}
                    className="bg-pink-600 text-white font-bold px-6 py-2.5 rounded-full text-xs uppercase tracking-wider hover:bg-pink-700 transition-colors shadow-md"
                  >
                    Explore Garments
                  </button>
                </div>
              ) : (
                items.map((item) => {
                  const unitPrice = item.product.discountPrice || item.product.price;

                  return (
                    <div key={item.id} className="pt-4 first:pt-0 flex gap-4">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        referrerPolicy="no-referrer"
                        className="w-20 h-24 object-cover rounded-xl border border-pink-200 bg-pink-50/50 shrink-0"
                      />

                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start gap-2">
                            <h3 className="text-xs font-serif font-bold text-neutral-900 line-clamp-1">
                              {item.product.name}
                            </h3>
                            <button
                              onClick={() => onRemoveItem(item.id)}
                              className="text-neutral-400 hover:text-rose-600 p-0.5 transition-colors"
                              title="Remove Item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="text-[11px] text-neutral-500 mt-1 flex gap-2">
                            <span>Size: <strong className="text-neutral-900">{item.selectedSize}</strong></span>
                            <span>•</span>
                            <span>Color: <strong className="text-neutral-900">{item.selectedColor.name}</strong></span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between mt-2">
                          {/* Qty controller */}
                          <div className="flex items-center bg-pink-50 border border-pink-200 rounded-lg">
                            <button
                              onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                              className="px-2 py-0.5 text-neutral-600 hover:text-neutral-900 text-xs font-bold"
                            >
                              -
                            </button>
                            <span className="px-2 text-xs font-bold text-neutral-900">{item.quantity}</span>
                            <button
                              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                              className="px-2 py-0.5 text-neutral-600 hover:text-neutral-900 text-xs font-bold"
                            >
                              +
                            </button>
                          </div>

                          <span className="text-sm font-bold text-rose-700">
                            {formatPrice(unitPrice * item.quantity, currency)}
                          </span>
                        </div>

                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Cart Footer & Summary */}
            {items.length > 0 && (
              <div className="p-6 border-t border-pink-200 bg-pink-50/40 space-y-4 text-neutral-900">
                
                {/* Coupon Code Form */}
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 text-pink-600 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Promo Code (e.g. ASHOKA15)"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="w-full bg-white border border-pink-200 rounded-xl pl-9 pr-3 py-1.5 text-xs text-neutral-900 uppercase placeholder-pink-400 focus:outline-none focus:ring-1 focus:ring-pink-500 font-medium"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-pink-100 hover:bg-pink-200 text-rose-800 border border-pink-200 text-xs font-bold px-3 py-1.5 rounded-xl transition-colors"
                  >
                    Apply
                  </button>
                </form>

                {couponError && <p className="text-[11px] text-rose-600 font-semibold">{couponError}</p>}
                {couponSuccess && <p className="text-[11px] text-emerald-600 font-semibold">{couponSuccess}</p>}

                {/* Subtotals */}
                <div className="space-y-1.5 text-xs text-neutral-600 pt-2 border-t border-pink-200">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-semibold text-neutral-900">{formatPrice(subtotal, currency)}</span>
                  </div>
                  {appliedDiscount > 0 && (
                    <div className="flex justify-between text-emerald-600 font-semibold">
                      <span>Promo Discount ({appliedDiscount}%)</span>
                      <span>-{formatPrice(discountAmount, currency)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>GST & Taxes (12%)</span>
                    <span className="font-semibold text-neutral-900">{formatPrice(tax, currency)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span className="font-semibold text-neutral-900">{shippingFee === 0 ? 'FREE' : formatPrice(shippingFee, currency)}</span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-neutral-900 pt-2 border-t border-pink-200">
                    <span>Grand Total</span>
                    <span className="text-rose-700 text-lg font-serif font-black">{formatPrice(finalTotal, currency)}</span>
                  </div>
                </div>

                {/* Checkout CTA */}
                <button
                  onClick={() => onProceedToCheckout(appliedDiscount)}
                  className="w-full py-4 rounded-full bg-pink-600 hover:bg-pink-700 text-white font-extrabold text-xs uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 transition-all transform active:scale-95"
                >
                  <span>Proceed to Secure Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

              </div>
            )}

          </motion.div>
        </div>

      </div>
    </AnimatePresence>
  );
};
