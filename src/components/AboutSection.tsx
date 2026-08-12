import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Sparkles, Award, Scissors, Feather, Globe } from 'lucide-react';
import { HERITAGE_IMAGE } from '../data/products';

export const AboutSection: React.FC = () => {
  return (
    <section id="about-section" className="py-24 bg-gradient-to-b from-pink-50/70 via-white to-pink-50/50 text-neutral-900 relative overflow-hidden border-t border-pink-200">
      
      {/* Glow */}
      <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-pink-300/30 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual Banner */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden border border-pink-200 shadow-xl">
              <img
                src={HERITAGE_IMAGE}
                alt="Ashoka Garments Heritage Craftsmanship"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
              
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-pink-200 shadow-lg">
                <span className="text-[10px] text-rose-700 font-extrabold uppercase tracking-widest block">
                  HERITAGE SINCE 1994
                </span>
                <p className="text-xs text-neutral-900 mt-1 font-serif font-bold">
                  Over three decades of sartorial excellence and master handloom weaving.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Brand Narrative */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 text-rose-700 text-xs font-bold uppercase tracking-widest bg-pink-100 border border-pink-200 px-3.5 py-1.5 rounded-full shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-pink-600" />
              <span>Sartorial Heritage & Craftsmanship</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-serif font-black tracking-tight text-neutral-900 uppercase leading-tight">
              The Legacy of <span className="text-rose-600 font-serif">Ashoka Garments</span>
            </h2>

            <p className="text-neutral-700 text-sm leading-relaxed font-medium">
              Founded in 1994 with a singular vision: to bridge the timeless majesty of traditional Indian textile artistry with the sharp, clean lines of international modern tailoring.
            </p>

            <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed">
              Every garment carrying the Ashoka crest represents hundreds of hours of painstaking dedication by master artisans, using only 100% pure raw silk, European linen, Super 130s merino wool, and organic Supima cotton.
            </p>

            {/* Pillar Grid */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-pink-200">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-pink-100 border border-pink-200 flex items-center justify-center text-pink-700 shrink-0">
                  <Scissors className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-neutral-900 uppercase">Bespoke Precision</h4>
                  <p className="text-[11px] text-neutral-600">Custom master tailors for flawless fit.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-pink-100 border border-pink-200 flex items-center justify-center text-pink-700 shrink-0">
                  <Feather className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-neutral-900 uppercase">100% Pure Fabrics</h4>
                  <p className="text-[11px] text-neutral-600">No synthetic blends or cheap substitutes.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-pink-100 border border-pink-200 flex items-center justify-center text-pink-700 shrink-0">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-neutral-900 uppercase">Hand Zardozi Work</h4>
                  <p className="text-[11px] text-neutral-600">Authentic silver and gold metallic threads.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-pink-100 border border-pink-200 flex items-center justify-center text-pink-700 shrink-0">
                  <Globe className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-neutral-900 uppercase">Worldwide Delivery</h4>
                  <p className="text-[11px] text-neutral-600">Express air freight to over 140 countries.</p>
                </div>
              </div>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
};
