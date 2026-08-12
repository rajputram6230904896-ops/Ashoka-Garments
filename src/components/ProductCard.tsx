import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, ShoppingBag, Eye, Star, Sparkles, Check, Zap } from 'lucide-react';
import { Product, Currency, ColorOption } from '../types';
import { formatPrice, calculateDiscountPercent } from '../utils/formatters';

interface ProductCardProps {
  product: Product;
  currency: Currency;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  onAddToCart: (product: Product, size: string, color: ColorOption) => void;
  onBuyNow: (product: Product, size: string, color: ColorOption) => void;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  currency,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onBuyNow,
  onQuickView,
}) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'M');
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || { name: 'Default', hex: '#000000' });
  const [isAddedToast, setIsAddedToast] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const discountPercent = calculateDiscountPercent(product.price, product.discountPrice);

  const handleAddToCartClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product, selectedSize, selectedColor);
    setIsAddedToast(true);
    setTimeout(() => setIsAddedToast(false), 2000);
  };

  const handleBuyNowClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onBuyNow(product, selectedSize, selectedColor);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onMouseEnter={() => {
        setIsHovered(true);
        if (product.images.length > 1) setActiveImageIndex(1);
      }}
      onMouseLeave={() => {
        setIsHovered(false);
        setActiveImageIndex(0);
      }}
      className="group relative bg-white border border-pink-200 hover:border-pink-400 rounded-2xl overflow-hidden shadow-sm transition-all duration-300 hover:shadow-xl flex flex-col justify-between text-neutral-900"
    >
      
      {/* Top Image & Floating Badges */}
      <div 
        onClick={() => onQuickView(product)}
        className="relative aspect-[3/4] w-full overflow-hidden bg-pink-50/50 cursor-pointer"
      >
        <img
          src={product.images[activeImageIndex] || product.images[0]}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
        />

        {/* Subtle Gradient Shadow Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

        {/* Top Badges (New / Best Seller / Discount) */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.isNew && (
            <span className="bg-pink-600 text-white font-extrabold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full shadow-md">
              NEW
            </span>
          )}
          {product.isBestSeller && (
            <span className="bg-white/95 border border-pink-300 text-rose-700 font-extrabold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full backdrop-blur-md shadow-sm">
              BESTSELLER
            </span>
          )}
          {discountPercent > 0 && (
            <span className="bg-rose-600 text-white font-extrabold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full shadow-md">
              {discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Wishlist Heart Icon */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          className={`absolute top-3 right-3 p-2.5 rounded-full backdrop-blur-md border transition-all z-10 ${
            isWishlisted
              ? 'bg-pink-600 border-pink-500 text-white shadow-md'
              : 'bg-white/90 border-pink-200 text-rose-700 hover:text-pink-600 hover:bg-pink-50 shadow-sm'
          }`}
          title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Quick View Button on Hover */}
        <AnimatePresence>
          {isHovered && (
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              onClick={(e) => {
                e.stopPropagation();
                onQuickView(product);
              }}
              className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-white/95 text-rose-800 hover:text-pink-600 border border-pink-300 text-xs font-extrabold px-4 py-2 rounded-full flex items-center gap-1.5 backdrop-blur-md shadow-lg transition-all"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Quick View</span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Product Information Body */}
      <div className="p-4 flex flex-col justify-between flex-grow space-y-3">
        
        <div>
          {/* Rating & Category */}
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="text-[11px] font-extrabold text-rose-700 uppercase tracking-wider">
              {product.category}
            </span>
            <div className="flex items-center gap-1 text-amber-500">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span className="font-bold text-neutral-900">{product.rating}</span>
              <span className="text-neutral-500 text-[11px]">({product.reviewCount})</span>
            </div>
          </div>

          {/* Title */}
          <h3 
            onClick={() => onQuickView(product)}
            className="text-base font-serif font-bold text-neutral-900 hover:text-rose-600 cursor-pointer line-clamp-1 transition-colors"
          >
            {product.name}
          </h3>

          {/* Price display */}
          <div className="flex items-baseline gap-2 mt-1.5">
            <span className="text-lg font-black text-rose-700">
              {formatPrice(product.discountPrice || product.price, currency)}
            </span>
            {product.discountPrice && (
              <span className="text-xs text-neutral-400 line-through">
                {formatPrice(product.price, currency)}
              </span>
            )}
          </div>
        </div>

        {/* Interactive Size & Color Pickers */}
        <div className="space-y-2 pt-2 border-t border-pink-100">
          
          {/* Color Swatches */}
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] text-rose-700 uppercase font-bold tracking-wider">Color:</span>
            <div className="flex items-center gap-1">
              {product.colors.map((c) => (
                <button
                  key={`card-color-${product.id}-${c.name}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedColor(c);
                  }}
                  style={{ backgroundColor: c.hex }}
                  className={`w-3.5 h-3.5 rounded-full border transition-transform ${
                    selectedColor.name === c.name
                      ? 'border-pink-600 scale-125 ring-2 ring-pink-400/40'
                      : 'border-neutral-300 opacity-80 hover:opacity-100'
                  }`}
                  title={c.name}
                />
              ))}
            </div>
          </div>

          {/* Size Quick Select Pills */}
          <div className="flex items-center gap-1 overflow-x-auto py-0.5 no-scrollbar">
            <span className="text-[10px] text-rose-700 uppercase font-bold tracking-wider shrink-0 mr-1">Size:</span>
            {product.sizes.map((s) => (
              <button
                key={`card-size-${product.id}-${s}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedSize(s);
                }}
                className={`text-[10px] px-2 py-0.5 rounded font-bold border transition-all shrink-0 ${
                  selectedSize === s
                    ? 'border-pink-600 bg-pink-100 text-pink-900 font-extrabold'
                    : 'border-pink-200 bg-pink-50/50 text-neutral-700 hover:border-pink-400'
                }`}
              >
                {s}
              </button>
            ))}
          </div>

        </div>

        {/* Action CTAs: Add to Cart & Buy Now */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            onClick={handleAddToCartClick}
            className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
              isAddedToast
                ? 'bg-emerald-600 text-white shadow-md'
                : 'bg-pink-50 hover:bg-pink-100 text-pink-900 border border-pink-200 font-bold'
            }`}
          >
            {isAddedToast ? (
              <>
                <Check className="w-3.5 h-3.5 text-white" />
                <span className="text-white">Added!</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5 text-pink-700" />
                <span>Add Cart</span>
              </>
            )}
          </button>

          <button
            onClick={handleBuyNowClick}
            className="py-2 px-3 rounded-xl text-xs font-extrabold bg-pink-600 hover:bg-pink-700 text-white flex items-center justify-center gap-1 shadow-md transition-all transform active:scale-95"
          >
            <Zap className="w-3.5 h-3.5 fill-current" />
            <span>Buy Now</span>
          </button>
        </div>

      </div>

    </motion.div>
  );
};
