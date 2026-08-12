import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Check, ShoppingBag, Zap, RefreshCw } from 'lucide-react';
import { Product, Currency, ColorOption } from '../types';
import { formatPrice } from '../utils/formatters';

interface OutfitBuilderProps {
  products: Product[];
  currency: Currency;
  onAddBundleToCart: (items: { product: Product; size: string; color: ColorOption }[]) => void;
  onBuyBundleNow: (items: { product: Product; size: string; color: ColorOption }[]) => void;
}

export const OutfitBuilder: React.FC<OutfitBuilderProps> = ({
  products,
  currency,
  onAddBundleToCart,
  onBuyBundleNow,
}) => {
  // Filter products by top, bottom, outer
  const tops = products.filter(p => p.category === 'Shirts' || p.category === 'T-Shirts' || p.category === 'Traditional Wear');
  const bottoms = products.filter(p => p.category === 'Jeans' || p.category === 'Traditional Wear' || p.tags.includes('Men') || p.tags.includes('Women'));
  const outers = products.filter(p => p.category === 'Jackets' || p.category === 'Traditional Wear');

  const [selectedTop, setSelectedTop] = useState<Product>(tops[0] || products[0]);
  const [selectedBottom, setSelectedBottom] = useState<Product>(bottoms[0] || products[1]);
  const [selectedOuter, setSelectedOuter] = useState<Product>(outers[0] || products[2]);

  const [topSize, setTopSize] = useState<string>(selectedTop?.sizes[0] || 'M');
  const [bottomSize, setBottomSize] = useState<string>(selectedBottom?.sizes[0] || '32');
  const [outerSize, setOuterSize] = useState<string>(selectedOuter?.sizes[0] || 'L');

  const rawTotal = (selectedTop?.discountPrice || selectedTop?.price || 0) +
                   (selectedBottom?.discountPrice || selectedBottom?.price || 0) +
                   (selectedOuter?.discountPrice || selectedOuter?.price || 0);

  const bundleDiscountRate = 0.20; // 20% bundle discount
  const bundleTotal = Math.round(rawTotal * (1 - bundleDiscountRate));

  const handleRandomize = () => {
    const randomTop = tops[Math.floor(Math.random() * tops.length)] || tops[0];
    const randomBottom = bottoms[Math.floor(Math.random() * bottoms.length)] || bottoms[0];
    const randomOuter = outers[Math.floor(Math.random() * outers.length)] || outers[0];
    
    if (randomTop) {
      setSelectedTop(randomTop);
      setTopSize(randomTop.sizes[0] || 'M');
    }
    if (randomBottom) {
      setSelectedBottom(randomBottom);
      setBottomSize(randomBottom.sizes[0] || '32');
    }
    if (randomOuter) {
      setSelectedOuter(randomOuter);
      setOuterSize(randomOuter.sizes[0] || 'L');
    }
  };

  const bundleItems = [
    { product: selectedTop, size: topSize, color: selectedTop.colors[0] },
    { product: selectedBottom, size: bottomSize, color: selectedBottom.colors[0] },
    { product: selectedOuter, size: outerSize, color: selectedOuter.colors[0] },
  ];

  return (
    <section id="outfit-builder" className="py-20 bg-gradient-to-b from-white via-pink-50/70 to-white text-neutral-900 relative overflow-hidden border-t border-pink-200">
      
      {/* Glow Effects */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-pink-300/30 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-rose-700 text-xs font-bold uppercase tracking-widest mb-2 bg-pink-100 px-3.5 py-1.5 rounded-full border border-pink-200 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-pink-600 animate-spin" style={{ animationDuration: '4s' }} />
            <span>Interactive Style Studio</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-black tracking-tight text-neutral-900 uppercase">
            Mix & Match <span className="text-rose-600 font-serif">Outfit Curator</span>
          </h2>
          <p className="text-neutral-700 text-sm mt-3 font-medium">
            Pair your favorite top, bottom, and outerwear to preview complete Ashoka Garments ensembles. Get an automatic <strong className="text-rose-700 font-bold">20% Bundle Discount</strong> when ordered together!
          </p>
        </div>

        {/* Curator Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white border border-pink-200 rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-lg">
          
          {/* Left Controls: Select Garments */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="flex items-center justify-between pb-4 border-b border-pink-200">
              <span className="text-sm font-bold uppercase text-rose-700 tracking-wider">
                Select Your Garment Combination
              </span>
              <button
                onClick={handleRandomize}
                className="text-xs text-neutral-800 bg-pink-50 hover:bg-pink-100 px-3.5 py-1.5 rounded-full flex items-center gap-1.5 border border-pink-200 shadow-sm transition-colors font-bold"
              >
                <RefreshCw className="w-3.5 h-3.5 text-pink-600" />
                <span>Shuffle Style</span>
              </button>
            </div>

            {/* 1. Top Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-rose-700 uppercase tracking-wider block">
                1. Select Top (Shirt / Tee / Kurta)
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {tops.slice(0, 4).map((item) => (
                  <button
                    key={`outfit-top-${item.id}`}
                    onClick={() => {
                      setSelectedTop(item);
                      setTopSize(item.sizes[0] || 'M');
                    }}
                    className={`relative rounded-xl overflow-hidden aspect-[4/3] border transition-all ${
                      selectedTop.id === item.id
                        ? 'border-pink-600 ring-2 ring-pink-400/50 scale-102 shadow'
                        : 'border-pink-200 opacity-80 hover:opacity-100'
                    }`}
                  >
                    <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-neutral-950/60 p-2 flex flex-col justify-end text-left">
                      <span className="text-[10px] font-bold text-white line-clamp-1">{item.name}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Bottom Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-rose-700 uppercase tracking-wider block">
                2. Select Bottom (Bottomwear / Trouser)
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {bottoms.slice(0, 4).map((item) => (
                  <button
                    key={`outfit-bottom-${item.id}`}
                    onClick={() => {
                      setSelectedBottom(item);
                      setBottomSize(item.sizes[0] || '32');
                    }}
                    className={`relative rounded-xl overflow-hidden aspect-[4/3] border transition-all ${
                      selectedBottom.id === item.id
                        ? 'border-pink-600 ring-2 ring-pink-400/50 scale-102 shadow'
                        : 'border-pink-200 opacity-80 hover:opacity-100'
                    }`}
                  >
                    <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-neutral-950/60 p-2 flex flex-col justify-end text-left">
                      <span className="text-[10px] font-bold text-white line-clamp-1">{item.name}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Outerwear Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-rose-700 uppercase tracking-wider block">
                3. Select Outerwear / Jacket / Blazer
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {outers.slice(0, 4).map((item) => (
                  <button
                    key={`outfit-outer-${item.id}`}
                    onClick={() => {
                      setSelectedOuter(item);
                      setOuterSize(item.sizes[0] || 'L');
                    }}
                    className={`relative rounded-xl overflow-hidden aspect-[4/3] border transition-all ${
                      selectedOuter.id === item.id
                        ? 'border-pink-600 ring-2 ring-pink-400/50 scale-102 shadow'
                        : 'border-pink-200 opacity-80 hover:opacity-100'
                    }`}
                  >
                    <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-neutral-950/60 p-2 flex flex-col justify-end text-left">
                      <span className="text-[10px] font-bold text-white line-clamp-1">{item.name}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Right Visualizer & Bundle Pricing */}
          <div className="lg:col-span-5 bg-pink-50/60 border border-pink-200 rounded-2xl p-6 flex flex-col justify-between space-y-6 shadow-sm text-neutral-900">
            
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-rose-700 uppercase tracking-widest">
                  Outfit Lookbook Preview
                </span>
                <span className="bg-pink-600 text-white font-extrabold text-[10px] px-2.5 py-1 rounded-full uppercase shadow-sm">
                  Save 20% Bundle
                </span>
              </div>

              {/* 3 Stacked Preview Strip */}
              <div className="grid grid-cols-3 gap-2 rounded-xl overflow-hidden border border-pink-200 p-2 bg-white">
                <div className="aspect-[3/4] rounded-lg overflow-hidden relative">
                  <img src={selectedTop.images[0]} alt="Top" className="w-full h-full object-cover" />
                  <span className="absolute bottom-1 left-1 bg-white/90 text-[9px] text-pink-900 font-bold px-1.5 py-0.5 rounded border border-pink-200">Top</span>
                </div>
                <div className="aspect-[3/4] rounded-lg overflow-hidden relative">
                  <img src={selectedBottom.images[0]} alt="Bottom" className="w-full h-full object-cover" />
                  <span className="absolute bottom-1 left-1 bg-white/90 text-[9px] text-pink-900 font-bold px-1.5 py-0.5 rounded border border-pink-200">Bottom</span>
                </div>
                <div className="aspect-[3/4] rounded-lg overflow-hidden relative">
                  <img src={selectedOuter.images[0]} alt="Outer" className="w-full h-full object-cover" />
                  <span className="absolute bottom-1 left-1 bg-white/90 text-[9px] text-pink-900 font-bold px-1.5 py-0.5 rounded border border-pink-200">Jacket</span>
                </div>
              </div>
            </div>

            {/* Price Calculations */}
            <div className="bg-white border border-pink-200 rounded-xl p-4 space-y-2">
              <div className="flex justify-between text-xs text-neutral-500 font-medium">
                <span>Individual Total:</span>
                <span className="line-through">{formatPrice(rawTotal, currency)}</span>
              </div>
              <div className="flex justify-between text-xs text-rose-700 font-bold">
                <span>20% Bundle Discount:</span>
                <span>-{formatPrice(Math.round(rawTotal * 0.20), currency)}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-neutral-900 pt-2 border-t border-pink-200">
                <span>Bundle Offer Price:</span>
                <span className="text-rose-700 text-xl font-serif font-black">{formatPrice(bundleTotal, currency)}</span>
              </div>
            </div>

            {/* Bundle Actions */}
            <div className="space-y-2">
              <button
                onClick={() => onAddBundleToCart(bundleItems)}
                className="w-full py-3 rounded-xl bg-white hover:bg-pink-100 text-pink-900 font-bold text-xs uppercase tracking-wider border border-pink-300 flex items-center justify-center gap-2 transition-all shadow-sm"
              >
                <ShoppingBag className="w-4 h-4 text-pink-600" />
                <span>Add 3-Piece Outfit to Cart</span>
              </button>

              <button
                onClick={() => onBuyBundleNow(bundleItems)}
                className="w-full py-3.5 rounded-xl bg-pink-600 hover:bg-pink-700 text-white font-extrabold text-xs uppercase tracking-wider shadow-md flex items-center justify-center gap-2 transition-all transform active:scale-95"
              >
                <Zap className="w-4 h-4 fill-current" />
                <span>Buy Complete Look Now ({formatPrice(bundleTotal, currency)})</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
