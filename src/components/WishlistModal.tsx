import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { Product, Currency, ColorOption } from '../types';
import { formatPrice } from '../utils/formatters';

interface WishlistModalProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistProducts: Product[];
  currency: Currency;
  onRemoveFromWishlist: (product: Product) => void;
  onAddToCart: (product: Product, size: string, color: ColorOption) => void;
}

export const WishlistModal: React.FC<WishlistModalProps> = ({
  isOpen,
  onClose,
  wishlistProducts,
  currency,
  onRemoveFromWishlist,
  onAddToCart,
}) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6 lg:p-8">
        
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-neutral-950/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-white border border-pink-200 rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl z-10 my-8 max-h-[85vh] flex flex-col text-neutral-900"
        >
          {/* Header */}
          <div className="p-6 border-b border-pink-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-rose-600 fill-current" />
              <h2 className="text-lg font-serif font-bold text-neutral-900">Your Saved Wishlist</h2>
              <span className="text-xs bg-pink-100 text-rose-800 font-extrabold px-2.5 py-0.5 rounded-full border border-pink-200">
                {wishlistProducts.length} Items
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-neutral-400 hover:text-neutral-900 rounded-full hover:bg-pink-50 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* List */}
          <div className="p-6 overflow-y-auto flex-1 space-y-4 divide-y divide-pink-100">
            {wishlistProducts.length === 0 ? (
              <div className="text-center py-12 space-y-3">
                <Heart className="w-12 h-12 text-pink-300 mx-auto" />
                <p className="text-sm text-neutral-600 font-medium">Your wishlist is currently empty.</p>
                <button
                  onClick={onClose}
                  className="bg-pink-600 text-white font-bold px-6 py-2 rounded-full text-xs shadow hover:bg-pink-700 transition-colors"
                >
                  Browse Collection
                </button>
              </div>
            ) : (
              wishlistProducts.map((product) => {
                const price = product.discountPrice || product.price;

                return (
                  <div key={product.id} className="pt-4 first:pt-0 flex items-center gap-4">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-16 h-20 object-cover rounded-xl border border-pink-200 bg-pink-50/50 shrink-0"
                    />

                    <div className="flex-1">
                      <h3 className="text-xs font-serif font-bold text-neutral-900 line-clamp-1">
                        {product.name}
                      </h3>
                      <span className="text-xs text-rose-700 font-bold block mt-1">
                        {formatPrice(price, currency)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          onAddToCart(product, product.sizes[0] || 'M', product.colors[0]);
                          onRemoveFromWishlist(product);
                        }}
                        className="p-2 bg-pink-50 hover:bg-pink-100 text-pink-900 border border-pink-200 rounded-xl text-xs font-bold flex items-center gap-1 transition-colors"
                      >
                        <ShoppingBag className="w-3.5 h-3.5 text-pink-700" />
                        <span className="hidden sm:inline">Move to Cart</span>
                      </button>

                      <button
                        onClick={() => onRemoveFromWishlist(product)}
                        className="p-2 text-neutral-400 hover:text-rose-600 rounded-xl hover:bg-pink-50 transition-colors"
                        title="Remove"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
