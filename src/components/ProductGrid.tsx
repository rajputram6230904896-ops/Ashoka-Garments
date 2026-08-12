import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  SlidersHorizontal, 
  Search, 
  X, 
  Sparkles, 
  ChevronDown,
  Grid,
  Columns
} from 'lucide-react';
import { Product, CategoryType, Currency, ColorOption } from '../types';
import { ProductCard } from './ProductCard';
import { CATEGORIES_DATA } from '../data/products';

interface ProductGridProps {
  products: Product[];
  selectedCategory: CategoryType;
  onSelectCategory: (cat: CategoryType) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  currency: Currency;
  wishlistIds: string[];
  onToggleWishlist: (product: Product) => void;
  onAddToCart: (product: Product, size: string, color: ColorOption) => void;
  onBuyNow: (product: Product, size: string, color: ColorOption) => void;
  onQuickView: (product: Product) => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  currency,
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
  onBuyNow,
  onQuickView,
}) => {
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating' | 'newest'>('featured');
  const [selectedSizeFilter, setSelectedSizeFilter] = useState<string>('All');
  const [priceMaxFilter, setPriceMaxFilter] = useState<number>(2500);
  const [isFilterPanelOpen, setIsFilterPanelOpen] = useState(false);
  const [gridCols, setGridCols] = useState<3 | 4>(4);

  // Filtered and sorted products calculation
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Category check
        if (selectedCategory !== 'All') {
          if (selectedCategory === 'New Arrivals' && !p.isNew) return false;
          if (selectedCategory === 'Best Sellers' && !p.isBestSeller) return false;
          if (
            selectedCategory !== 'New Arrivals' && 
            selectedCategory !== 'Best Sellers' && 
            p.category !== selectedCategory && 
            !p.tags.includes(selectedCategory)
          ) {
            return false;
          }
        }

        // Search check
        if (searchQuery.trim() !== '') {
          const q = searchQuery.toLowerCase();
          const matchesName = p.name.toLowerCase().includes(q);
          const matchesDesc = p.description.toLowerCase().includes(q);
          const matchesCat = p.category.toLowerCase().includes(q);
          const matchesTags = p.tags.some(t => t.toLowerCase().includes(q));
          if (!matchesName && !matchesDesc && !matchesCat && !matchesTags) return false;
        }

        // Size check
        if (selectedSizeFilter !== 'All' && !p.sizes.includes(selectedSizeFilter)) {
          return false;
        }

        // Price check
        const effectivePrice = p.discountPrice || p.price;
        if (effectivePrice > priceMaxFilter) return false;

        return true;
      })
      .sort((a, b) => {
        const priceA = a.discountPrice || a.price;
        const priceB = b.discountPrice || b.price;

        if (sortBy === 'price-low') return priceA - priceB;
        if (sortBy === 'price-high') return priceB - priceA;
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
        return 0; // featured default
      });
  }, [products, selectedCategory, searchQuery, selectedSizeFilter, priceMaxFilter, sortBy]);

  const resetAllFilters = () => {
    onSelectCategory('All');
    onSearchChange('');
    setSelectedSizeFilter('All');
    setPriceMaxFilter(2500);
    setSortBy('featured');
  };

  return (
    <section id="catalog-section" className="py-16 bg-gradient-to-b from-pink-50/50 via-white to-pink-50/80 text-neutral-900 min-h-screen relative border-b border-pink-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 text-rose-700 text-xs font-bold uppercase tracking-widest mb-2 bg-pink-100/80 px-3.5 py-1.5 rounded-full border border-pink-200 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-pink-600" />
            <span>Ashoka Haute Couture</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-black tracking-tight text-neutral-900 uppercase">
            The <span className="text-rose-600 font-serif">Garment</span> Collection
          </h2>
          <p className="text-neutral-700 text-sm mt-2 font-medium">
            Browse our signature silk sarees, tailored suits, casual luxury essentials and royal festive ensembles.
          </p>
        </div>

        {/* Category Horizontal Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar border-b border-pink-200">
          <button
            onClick={() => onSelectCategory('All')}
            className={`px-5 py-2.5 rounded-full text-xs font-extrabold whitespace-nowrap transition-all border shrink-0 ${
              selectedCategory === 'All'
                ? 'bg-pink-600 text-white border-pink-600 shadow-md'
                : 'bg-white border-pink-200 text-neutral-800 hover:text-pink-600 hover:border-pink-400 shadow-sm'
            }`}
          >
            All Items ({products.length})
          </button>

          {CATEGORIES_DATA.map((cat) => (
            <button
              key={`grid-cat-${cat.name}`}
              onClick={() => onSelectCategory(cat.name)}
              className={`px-4 py-2.5 rounded-full text-xs font-extrabold whitespace-nowrap transition-all border shrink-0 ${
                selectedCategory === cat.name
                  ? 'bg-pink-600 text-white border-pink-600 shadow-md'
                  : 'bg-white border-pink-200 text-neutral-800 hover:text-pink-600 hover:border-pink-400 shadow-sm'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Search, Filter Bar & Controls */}
        <div className="bg-white border border-pink-200 rounded-2xl p-4 mb-8 shadow-sm backdrop-blur-md flex flex-wrap items-center justify-between gap-4 text-neutral-900">
          
          {/* Search Input */}
          <div className="relative flex-1 min-w-[240px]">
            <Search className="w-4 h-4 text-pink-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search garments, fabrics, styles..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full bg-pink-50/80 border border-pink-200 rounded-xl py-2 pl-10 pr-8 text-xs text-neutral-900 placeholder-pink-400 focus:outline-none focus:ring-1 focus:ring-pink-500 font-medium"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-pink-400 hover:text-pink-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Filter Panel Toggle */}
          <button
            onClick={() => setIsFilterPanelOpen(!isFilterPanelOpen)}
            className={`px-4 py-2 rounded-xl text-xs font-bold border flex items-center gap-2 transition-colors ${
              isFilterPanelOpen || selectedSizeFilter !== 'All' || priceMaxFilter < 2500
                ? 'border-pink-600 text-white bg-pink-600 shadow-sm'
                : 'border-pink-200 bg-pink-50/60 text-neutral-800 hover:text-pink-600'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Filters</span>
            {(selectedSizeFilter !== 'All' || priceMaxFilter < 2500) && (
              <span className="w-2 h-2 rounded-full bg-pink-400 animate-ping" />
            )}
          </button>

          {/* Sorting Dropdown */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-neutral-700 font-bold hidden sm:inline">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-pink-50/80 border border-pink-200 text-neutral-900 text-xs font-bold rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-pink-500"
            >
              <option value="featured">Featured Collection</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="newest">Newest Arrivals</option>
            </select>
          </div>

          {/* View Toggle */}
          <div className="hidden lg:flex items-center gap-1 bg-pink-50/80 p-1 rounded-xl border border-pink-200">
            <button
              onClick={() => setGridCols(4)}
              className={`p-1.5 rounded-lg transition-colors ${
                gridCols === 4 ? 'bg-pink-600 text-white shadow-sm' : 'text-pink-700 hover:text-pink-900'
              }`}
              title="4 Columns Grid"
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setGridCols(3)}
              className={`p-1.5 rounded-lg transition-colors ${
                gridCols === 3 ? 'bg-pink-600 text-white shadow-sm' : 'text-pink-700 hover:text-pink-900'
              }`}
              title="3 Columns Grid"
            >
              <Columns className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Expandable Filter Panel */}
        <AnimatePresence>
          {isFilterPanelOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden bg-white border border-pink-200 rounded-2xl p-6 mb-8 shadow-md grid grid-cols-1 md:grid-cols-3 gap-6 text-neutral-900"
            >
              {/* Size Filter */}
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-rose-700 block mb-3">
                  Filter by Size
                </span>
                <div className="flex flex-wrap gap-2">
                  {['All', 'XS', 'S', 'M', 'L', 'XL', 'XXL', '38', '40', '42', '44'].map((size) => (
                    <button
                      key={`grid-size-filter-${size}`}
                      onClick={() => setSelectedSizeFilter(size)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                        selectedSizeFilter === size
                          ? 'bg-pink-600 text-white border-pink-600 shadow'
                          : 'bg-pink-50/50 border-pink-200 text-neutral-800 hover:text-pink-600'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Filter Slider */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-rose-700">
                    Max Price
                  </span>
                  <span className="text-xs font-bold text-neutral-900">
                    ₹{priceMaxFilter.toLocaleString('en-IN')}
                  </span>
                </div>
                <input
                  type="range"
                  min="800"
                  max="2500"
                  step="50"
                  value={priceMaxFilter}
                  onChange={(e) => setPriceMaxFilter(Number(e.target.value))}
                  className="w-full accent-pink-600 bg-pink-100 rounded-lg h-2 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-neutral-500 mt-1 font-semibold">
                  <span>₹800</span>
                  <span>₹2,500+</span>
                </div>
              </div>

              {/* Active Filter Summary & Reset */}
              <div className="flex flex-col justify-between border-t md:border-t-0 md:border-l border-pink-200 pt-4 md:pt-0 md:pl-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-rose-700 block mb-2">
                    Active Filters
                  </span>
                  <p className="text-xs text-neutral-700 font-medium">
                    Showing {filteredProducts.length} results for category <strong className="text-neutral-900">{selectedCategory}</strong>
                  </p>
                </div>

                <button
                  onClick={resetAllFilters}
                  className="mt-4 px-4 py-2 bg-pink-50 hover:bg-pink-100 text-pink-900 text-xs font-extrabold rounded-xl border border-pink-200 transition-colors w-full"
                >
                  Reset All Filters
                </button>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

        {/* Product Cards Grid */}
        {filteredProducts.length > 0 ? (
          <div 
            className={`grid grid-cols-1 sm:grid-cols-2 ${
              gridCols === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
            } gap-6`}
          >
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                currency={currency}
                isWishlisted={wishlistIds.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
                onAddToCart={onAddToCart}
                onBuyNow={onBuyNow}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="text-center py-20 bg-white rounded-3xl border border-purple-200 max-w-lg mx-auto shadow-md">
            <Sparkles className="w-10 h-10 text-purple-600 mx-auto mb-4 animate-bounce" />
            <h3 className="text-xl font-serif font-bold text-purple-950 mb-2">
              No Garments Found
            </h3>
            <p className="text-xs text-purple-700/80 mb-6">
              We couldn't find any items matching your selected criteria. Try adjusting your filters or search terms.
            </p>
            <button
              onClick={resetAllFilters}
              className="bg-purple-800 text-white font-bold px-6 py-2.5 rounded-full text-xs hover:bg-purple-900 transition-colors shadow"
            >
              Clear Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
