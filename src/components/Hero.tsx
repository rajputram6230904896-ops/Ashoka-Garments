import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Sparkles, ShieldCheck, Truck, Award, Play } from 'lucide-react';
import { HERO_IMAGE } from '../data/products';

interface HeroProps {
  onShopNow: () => void;
  onExploreCollection: () => void;
  onOpenVideoLookbook?: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onShopNow,
  onExploreCollection,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) / (width / 2);
    const y = (e.clientY - top - height / 2) / (height / 2);
    setMousePos({ x, y });
  };

  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [0, 500], [0, 120]);
  const opacityFade = useTransform(scrollY, [0, 400], [1, 0.2]);

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[90vh] lg:min-h-[92vh] bg-gradient-to-b from-pink-100/80 via-pink-50 to-white text-neutral-900 flex flex-col justify-between overflow-hidden border-b border-pink-200 pt-6 pb-12"
    >
      {/* Soft Ambient Glowing Pink Gradients */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-pink-300/30 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-rose-200/40 rounded-full blur-[140px] pointer-events-none" />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(#ec4899_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 my-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-4">
          
          {/* Left Column: Typography & CTAs */}
          <motion.div 
            style={{ opacity: opacityFade }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            {/* Tagline Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-white/90 border border-pink-300 px-4 py-1.5 rounded-full text-xs font-bold text-rose-700 tracking-wider uppercase shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-pink-600 animate-pulse" />
              <span>ESTABLISHED 1994 • MYSTIC COUTURE & LUXURY FASHION</span>
            </motion.div>

            {/* Massive Title */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="relative perspective-1000"
            >
              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-serif font-black tracking-tight leading-[1.05] uppercase">
                <span className="block text-neutral-900 font-serif">
                  ASHOKA
                </span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-rose-600 to-pink-800 font-sans tracking-widest text-3xl sm:text-5xl xl:text-6xl mt-1">
                  GARMENTS
                </span>
              </h1>
              
              <p className="font-serif italic text-lg sm:text-2xl text-rose-700 tracking-wide mt-3 font-bold">
                “Style That Defines You”
              </p>
            </motion.div>

            {/* Description Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-neutral-700 text-sm sm:text-base max-w-2xl mx-auto lg:mx-0 font-medium leading-relaxed"
            >
              Immerse yourself in handwoven silks, Italian wool suits, bespoke tailored jackets, and contemporary daily luxury. Crafted with timeless precision for the discerning modern icon.
            </motion.p>

            {/* Primary Action CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2"
            >
              <button
                id="hero-shop-now-btn"
                onClick={onShopNow}
                className="group relative bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 text-white font-extrabold px-8 py-4 rounded-full flex items-center gap-3 shadow-xl shadow-pink-300/50 hover:scale-105 active:scale-95 transition-all duration-300 overflow-hidden"
              >
                <span className="relative z-10 text-sm tracking-wide uppercase text-white font-black">Shop Now</span>
                <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform relative z-10" />
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </button>

              <button
                id="hero-explore-btn"
                onClick={onExploreCollection}
                className="group bg-white hover:bg-pink-50 text-neutral-800 font-bold px-7 py-4 rounded-full border border-pink-300 flex items-center gap-2.5 transition-all text-sm uppercase tracking-wider shadow-sm"
              >
                <span>Explore Collection</span>
              </button>
            </motion.div>

            {/* Feature Highlights Pills */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="grid grid-cols-3 gap-3 pt-6 border-t border-pink-200 max-w-lg mx-auto lg:mx-0 text-left"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-neutral-800">
                <ShieldCheck className="w-4 h-4 text-pink-600 shrink-0" />
                <span>100% Authentic Fabrics</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-neutral-800">
                <Truck className="w-4 h-4 text-pink-600 shrink-0" />
                <span>Global Express Delivery</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-neutral-800">
                <Award className="w-4 h-4 text-pink-600 shrink-0" />
                <span>Bespoke Tailoring</span>
              </div>
            </motion.div>

          </motion.div>

          {/* Right Column: Visual Showcase Card */}
          <motion.div
            style={{ y: yParallax }}
            className="lg:col-span-5 relative flex justify-center"
          >
            <motion.div
              animate={{
                rotateY: mousePos.x * 12,
                rotateX: -mousePos.y * 12,
              }}
              transition={{ type: 'spring', stiffness: 100, damping: 20 }}
              className="relative w-full max-w-md aspect-[3/4] rounded-3xl overflow-hidden border border-pink-200 shadow-2xl shadow-pink-200/60 group cursor-pointer"
            >
              {/* Main Image */}
              <img
                src={HERO_IMAGE}
                alt="Ashoka Garments High Fashion Showcase"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />

              {/* Glassmorphic Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/70 via-transparent to-transparent" />

              {/* Floating Badge Card 1 */}
              <motion.div 
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                className="absolute top-6 left-6 bg-white/95 backdrop-blur-xl border border-pink-200 rounded-2xl p-3 shadow-xl flex items-center gap-3"
              >
                <div className="w-9 h-9 rounded-xl bg-pink-600 flex items-center justify-center text-white font-serif font-bold text-sm">
                  AG
                </div>
                <div>
                  <span className="text-[10px] text-pink-600 uppercase tracking-widest font-extrabold block">
                    Handcrafted
                  </span>
                  <span className="text-xs text-neutral-900 font-bold">
                    2026 Couture Edition
                  </span>
                </div>
              </motion.div>

              {/* Floating Card 2 at Bottom */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-xl border border-pink-200 p-4 rounded-2xl flex items-center justify-between shadow-xl">
                <div>
                  <span className="text-xs text-pink-600 font-extrabold block uppercase tracking-wider">
                    New Season Drop
                  </span>
                  <p className="text-xs text-neutral-800 font-semibold">
                    Royal Sherwanis & Italian Suits
                  </p>
                </div>
                <button 
                  onClick={onShopNow}
                  className="bg-pink-600 text-white font-bold px-3.5 py-1.5 rounded-xl text-xs hover:bg-pink-700 transition-colors shadow"
                >
                  View Collection
                </button>
              </div>

            </motion.div>
          </motion.div>

        </div>
      </div>

      {/* Infinite Scrolling Marquee Banner */}
      <div className="mt-8 border-y border-pink-200 bg-pink-100/70 py-3 overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee space-x-8 text-xs font-bold tracking-[0.2em] text-pink-900 uppercase">
          <span className="text-pink-700 font-black">★ ASHOKA GARMENTS</span>
          <span className="text-neutral-800">• ESTABLISHED 1994</span>
          <span className="text-pink-700 font-black">★ STYLE THAT DEFINES YOU</span>
          <span className="text-neutral-800">• PURE SILK & ORGANIC COTTON</span>
          <span className="text-pink-700 font-black">★ ROYAL SHERWANIS</span>
          <span className="text-neutral-800">• ITALIAN SUITS</span>
          <span className="text-pink-700 font-black">★ BESPOKE TAILORING</span>
          <span className="text-neutral-800">• FREE GLOBAL SHIPPING</span>
          <span className="text-pink-700 font-black">★ ASHOKA GARMENTS</span>
          <span className="text-neutral-800">• ESTABLISHED 1994</span>
          <span className="text-pink-700 font-black">★ STYLE THAT DEFINES YOU</span>
          <span className="text-neutral-800">• PURE SILK & ORGANIC COTTON</span>
        </div>
      </div>

    </section>
  );
};
