import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Heart, 
  ShoppingBag, 
  Star, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  Ruler, 
  MapPin, 
  Check, 
  Zap,
  Sparkles
} from 'lucide-react';
import { Product, Currency, ColorOption } from '../types';
import { formatPrice, calculateDiscountPercent, generatePincodeDeliveryEstimate } from '../utils/formatters';

interface ProductDetailModalProps {
  product: Product | null;
  currency: Currency;
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (product: Product) => void;
  onAddToCart: (product: Product, size: string, color: ColorOption, quantity: number) => void;
  onBuyNow: (product: Product, size: string, color: ColorOption, quantity: number) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  currency,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddToCart,
  onBuyNow,
}) => {
  if (!product) return null;

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'M');
  const [selectedColor, setSelectedColor] = useState<ColorOption>(product.colors[0] || { name: 'Default', hex: '#000' });
  const [quantity, setQuantity] = useState(1);
  const [pincode, setPincode] = useState('');
  const [deliveryInfo, setDeliveryInfo] = useState<ReturnType<typeof generatePincodeDeliveryEstimate> | null>(null);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [activeTab, setActiveTab] = useState<'description' | 'fabric' | 'care'>('description');

  const discountPercent = calculateDiscountPercent(product.price, product.discountPrice);

  const handleCheckPincode = (e: React.FormEvent) => {
    e.preventDefault();
    setDeliveryInfo(generatePincodeDeliveryEstimate(pincode));
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6 lg:p-8">
        
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-neutral-950/85 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-white border border-pink-200 rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl z-10 my-8 max-h-[90vh] flex flex-col text-neutral-900"
        >
          {/* Header Bar */}
          <div className="sticky top-0 bg-pink-50/90 backdrop-blur-md border-b border-pink-200 px-6 py-4 flex items-center justify-between z-20">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-rose-700 uppercase tracking-widest">
                {product.category}
              </span>
              <span className="text-pink-300">•</span>
              <span className="text-xs text-neutral-500 font-medium">SKU: {product.id}</span>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full text-neutral-400 hover:text-neutral-900 hover:bg-pink-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Body Content */}
          <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-12 gap-8">
            
            {/* Left Column: Image Gallery */}
            <div className="md:col-span-6 space-y-4">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-pink-50/50 border border-pink-200">
                <img
                  src={product.images[activeImageIndex] || product.images[0]}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                {discountPercent > 0 && (
                  <span className="absolute top-3 left-3 bg-pink-600 text-white font-extrabold text-xs px-3 py-1 rounded-full shadow-md">
                    {discountPercent}% OFF
                  </span>
                )}
              </div>

              {/* Thumbnails */}
              {product.images.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-1">
                  {product.images.map((img, idx) => (
                    <button
                      key={`thumb-${product.id}-${idx}`}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`w-16 h-20 rounded-xl overflow-hidden border transition-all ${
                        activeImageIndex === idx
                          ? 'border-rose-500 ring-2 ring-pink-500/30'
                          : 'border-pink-200 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right Column: Garment Details */}
            <div className="md:col-span-6 space-y-6 text-neutral-800">
              
              <div>
                <h1 className="text-2xl sm:text-3xl font-serif font-bold text-neutral-900 mb-2">
                  {product.name}
                </h1>

                {/* Rating */}
                <div className="flex items-center gap-2 text-xs mb-3">
                  <div className="flex items-center text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={`modal-star-${product.id}-${i}`}
                        className={`w-4 h-4 ${
                          i < Math.floor(product.rating)
                            ? 'fill-current text-amber-500'
                            : 'text-neutral-200'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-bold text-neutral-900">{product.rating}</span>
                  <span className="text-neutral-500">({product.reviewCount} customer reviews)</span>
                </div>

                {/* Price Display */}
                <div className="flex items-baseline gap-3">
                  <span className="text-2xl font-serif font-black text-rose-700">
                    {formatPrice((product.discountPrice || product.price) * quantity, currency)}
                  </span>
                  {product.discountPrice && (
                    <span className="text-sm text-neutral-400 line-through">
                      {formatPrice(product.price * quantity, currency)}
                    </span>
                  )}
                </div>
              </div>

              {/* Color Selector */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-rose-700 uppercase tracking-wider block">
                  Color: <strong className="text-neutral-900">{selectedColor.name}</strong>
                </span>
                <div className="flex items-center gap-2">
                  {product.colors.map((c, idx) => (
                    <button
                      key={`modal-color-${product.id}-${c.name}-${idx}`}
                      onClick={() => setSelectedColor(c)}
                      style={{ backgroundColor: c.hex }}
                      className={`w-7 h-7 rounded-full border-2 transition-transform ${
                        selectedColor.name === c.name
                          ? 'border-rose-600 scale-110 ring-2 ring-pink-500/30'
                          : 'border-pink-200 opacity-80 hover:opacity-100'
                      }`}
                      title={c.name}
                    />
                  ))}
                </div>
              </div>

              {/* Size Selector with Size Guide Trigger */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-rose-700 uppercase tracking-wider">
                    Select Size: <strong className="text-neutral-900">{selectedSize}</strong>
                  </span>
                  <button
                    onClick={() => setShowSizeGuide(true)}
                    className="text-xs text-rose-700 font-bold hover:text-rose-900 flex items-center gap-1"
                  >
                    <Ruler className="w-3.5 h-3.5" />
                    <span>Size Guide</span>
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s, idx) => (
                    <button
                      key={`modal-size-${product.id}-${s}-${idx}`}
                      onClick={() => setSelectedSize(s)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                        selectedSize === s
                          ? 'border-rose-500 bg-pink-100 text-rose-800 shadow-sm'
                          : 'border-pink-200 bg-white text-neutral-700 hover:border-pink-300'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity Counter */}
              <div className="flex items-center gap-4">
                <span className="text-xs font-bold text-rose-700 uppercase tracking-wider">
                  Quantity:
                </span>
                <div className="flex items-center bg-pink-50 border border-pink-200 rounded-xl px-3 py-1">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="text-neutral-600 hover:text-neutral-900 px-2 py-0.5 text-sm font-bold"
                  >
                    -
                  </button>
                  <span className="px-3 text-sm font-bold text-neutral-900">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="text-neutral-600 hover:text-neutral-900 px-2 py-0.5 text-sm font-bold"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Express Delivery Pincode Checker */}
              <div className="bg-pink-50/80 border border-pink-200 rounded-2xl p-4 space-y-2">
                <span className="text-xs font-bold text-neutral-800 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-pink-600" />
                  <span>Check Express Delivery & Cash on Delivery</span>
                </span>
                <form onSubmit={handleCheckPincode} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter 6-digit Pincode (e.g., 140401)"
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    className="flex-1 bg-white border border-pink-200 rounded-xl px-3 py-1.5 text-xs text-neutral-900 placeholder-pink-400 focus:outline-none focus:ring-1 focus:ring-pink-500 font-medium"
                  />
                  <button
                    type="submit"
                    className="bg-pink-100 hover:bg-pink-200 text-rose-800 text-xs font-bold px-4 py-1.5 rounded-xl border border-pink-200 transition-colors"
                  >
                    Verify
                  </button>
                </form>
                {deliveryInfo && (
                  <p className={`text-xs mt-1 font-semibold ${deliveryInfo.valid ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {deliveryInfo.estimate}
                  </p>
                )}
              </div>

              {/* Main Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <button
                  onClick={() => onAddToCart(product, selectedSize, selectedColor, quantity)}
                  className="py-3.5 px-4 rounded-xl bg-pink-50 hover:bg-pink-100 text-pink-900 font-bold text-xs uppercase tracking-wider border border-pink-200 flex items-center justify-center gap-2 transition-all"
                >
                  <ShoppingBag className="w-4 h-4 text-pink-700" />
                  <span>Add to Shopping Cart</span>
                </button>

                <button
                  onClick={() => onBuyNow(product, selectedSize, selectedColor, quantity)}
                  className="py-3.5 px-4 rounded-xl bg-pink-600 hover:bg-pink-700 text-white font-extrabold text-xs uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 transition-all transform active:scale-95"
                >
                  <Zap className="w-4 h-4 fill-current" />
                  <span>Buy Now ({formatPrice((product.discountPrice || product.price) * quantity, currency)})</span>
                </button>
              </div>

              {/* Tabs for Fabric / Description / Care */}
              <div className="pt-4 border-t border-pink-200">
                <div className="flex gap-4 border-b border-pink-200 pb-2 text-xs font-bold uppercase tracking-wider">
                  <button
                    onClick={() => setActiveTab('description')}
                    className={activeTab === 'description' ? 'text-rose-700 border-b-2 border-rose-600 pb-2' : 'text-neutral-500 hover:text-neutral-900'}
                  >
                    Description
                  </button>
                  <button
                    onClick={() => setActiveTab('fabric')}
                    className={activeTab === 'fabric' ? 'text-rose-700 border-b-2 border-rose-600 pb-2' : 'text-neutral-500 hover:text-neutral-900'}
                  >
                    Fabric & Fit
                  </button>
                  <button
                    onClick={() => setActiveTab('care')}
                    className={activeTab === 'care' ? 'text-rose-700 border-b-2 border-rose-600 pb-2' : 'text-neutral-500 hover:text-neutral-900'}
                  >
                    Care Guide
                  </button>
                </div>

                <div className="pt-3 text-xs text-neutral-600 leading-relaxed font-medium">
                  {activeTab === 'description' && <p>{product.description}</p>}
                  {activeTab === 'fabric' && <p>{product.fabricDetails}</p>}
                  {activeTab === 'care' && <p>{product.careInstructions}</p>}
                </div>
              </div>

            </div>

          </div>

        </motion.div>
      </div>

      {/* Size Guide Modal Popup */}
      <AnimatePresence>
        {showSizeGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white border border-pink-200 p-6 rounded-2xl max-w-md w-full relative text-neutral-900 shadow-2xl"
            >
              <button
                onClick={() => setShowSizeGuide(false)}
                className="absolute top-4 right-4 text-neutral-400 hover:text-neutral-800 p-1 rounded-full hover:bg-pink-50"
              >
                <X className="w-5 h-5" />
              </button>
              <h3 className="font-serif font-bold text-lg text-neutral-900 mb-2">
                Ashoka Garments Size Guide (Inches)
              </h3>
              <p className="text-xs text-neutral-500 mb-4 font-medium">
                All measurements are in inches. Standard tailored Indian & International fit.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-pink-200 text-rose-600 font-bold">
                      <th className="p-2">Size</th>
                      <th className="p-2">Chest</th>
                      <th className="p-2">Waist</th>
                      <th className="p-2">Shoulder</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-pink-100 text-neutral-700">
                    <tr><td className="p-2 font-bold">S / 38</td><td className="p-2">38"</td><td className="p-2">32"</td><td className="p-2">17.5"</td></tr>
                    <tr><td className="p-2 font-bold">M / 40</td><td className="p-2">40"</td><td className="p-2">34"</td><td className="p-2">18.0"</td></tr>
                    <tr><td className="p-2 font-bold">L / 42</td><td className="p-2">42"</td><td className="p-2">36"</td><td className="p-2">18.5"</td></tr>
                    <tr><td className="p-2 font-bold">XL / 44</td><td className="p-2">44"</td><td className="p-2">38"</td><td className="p-2">19.0"</td></tr>
                    <tr><td className="p-2 font-bold">XXL / 46</td><td className="p-2">46"</td><td className="p-2">40"</td><td className="p-2">19.5"</td></tr>
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </AnimatePresence>
  );
};
