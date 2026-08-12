import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { CategoryType } from '../types';
import { CATEGORIES_DATA } from '../data/products';

interface CategoriesProps {
  selectedCategory: CategoryType;
  onSelectCategory: (cat: CategoryType) => void;
  onNavigateToCatalog: () => void;
}

export const Categories: React.FC<CategoriesProps> = ({
  selectedCategory,
  onSelectCategory,
  onNavigateToCatalog,
}) => {
  return (
    <section id="categories-section" className="py-20 bg-gradient-to-b from-white via-pink-50/70 to-white text-neutral-900 relative overflow-hidden border-b border-pink-200">
      
      {/* Background Lighting */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-pink-200/40 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-rose-700 text-xs font-bold uppercase tracking-widest mb-2 bg-pink-100/80 px-3.5 py-1.5 rounded-full border border-pink-200 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-pink-600" />
              <span>Curated Collections</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-black tracking-tight text-neutral-900 uppercase">
              Explore By <span className="text-rose-600 font-serif">Category</span>
            </h2>
          </div>
          <p className="text-neutral-700 text-sm max-w-md font-medium">
            From bespoke traditional festive wear to modern structured streetwear, find pieces tailored to reflect your unique personal style.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {CATEGORIES_DATA.map((cat, idx) => {
            const isSelected = selectedCategory === cat.name;

            return (
              <motion.div
                key={`cat-section-${cat.name}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                onClick={() => {
                  onSelectCategory(cat.name);
                  onNavigateToCatalog();
                }}
                className={`group relative rounded-2xl overflow-hidden cursor-pointer h-72 border transition-all duration-300 shadow-sm hover:shadow-xl ${
                  isSelected
                    ? 'border-pink-600 ring-2 ring-pink-400/50 shadow-xl scale-[1.02]'
                    : 'border-pink-200 hover:border-pink-400 hover:scale-[1.02]'
                }`}
              >
                {/* Background Image */}
                <img
                  src={cat.image}
                  alt={cat.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-95 group-hover:brightness-100"
                />

                {/* Gradient Mask */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/85 via-neutral-950/30 to-transparent group-hover:from-neutral-950/90 transition-colors" />

                {/* Top Badge Count */}
                <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] text-pink-700 font-extrabold border border-pink-200 shadow-sm">
                  {cat.count} Items
                </div>

                {/* Bottom Content */}
                <div className="absolute bottom-0 left-0 right-0 p-5 flex flex-col justify-end">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-xl font-serif font-bold text-white group-hover:text-pink-200 transition-colors">
                      {cat.name}
                    </h3>
                    <div className="w-7 h-7 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center text-white group-hover:bg-pink-600 group-hover:border-pink-600 transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                  <p className="text-xs text-pink-100 line-clamp-2 opacity-90 group-hover:opacity-100 transition-opacity">
                    {cat.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
