import React, { useState, useEffect } from 'react';
import { 
  ShoppingBag, 
  Heart, 
  Search, 
  Menu, 
  X, 
  Sparkles, 
  Globe, 
  ChevronDown,
  Shirt,
  User,
  SlidersHorizontal
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CategoryType, Currency } from '../types';
import { CURRENCIES, CATEGORIES_DATA } from '../data/products';

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  selectedCategory: CategoryType;
  onSelectCategory: (cat: CategoryType) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  currency: Currency;
  onCurrencyChange: (c: Currency) => void;
  onNavigateToSection: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  currency,
  onCurrencyChange,
  onNavigateToSection,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);
  const [isCurrencyDropdownOpen, setIsCurrencyDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Notification Announcement Bar */}
      <div className="bg-gradient-to-r from-pink-600 via-rose-600 to-pink-600 text-white text-xs py-2 px-4 text-center font-bold border-b border-pink-500/40 flex items-center justify-between gap-2 tracking-wider overflow-hidden">
        <div className="hidden md:flex items-center gap-2 text-[11px] text-pink-100">
          <span>📍 Rajpura Town, Punjab - 140401</span>
        </div>
        <div className="flex items-center gap-2 mx-auto md:mx-0">
          <Sparkles className="w-3.5 h-3.5 text-pink-200 animate-pulse shrink-0" />
          <span className="text-white">FESTIVE SALE • CALL / WHATSAPP: <a href="tel:+916230904896" className="text-white underline font-black hover:text-pink-200">+91 6230904896</a></span>
          <Sparkles className="w-3.5 h-3.5 text-pink-200 animate-pulse shrink-0 hidden sm:inline" />
        </div>
        <div className="hidden lg:flex items-center gap-2 text-[11px] text-pink-100">
          <a href="https://instagram.com/rajputram._17" target="_blank" rel="noopener noreferrer" className="hover:underline text-pink-100 hover:text-white">
            Insta: @rajputram._17
          </a>
        </div>
      </div>

      {/* Main Sticky Glass Navigation Bar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md py-3.5 border-b border-pink-200 text-neutral-900'
            : 'bg-white/90 backdrop-blur-sm py-4 border-b border-pink-200/80 text-neutral-900'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Mobile Menu Trigger & Logo */}
          <div className="flex items-center gap-4">
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden text-neutral-700 hover:text-pink-600 p-2 transition-colors"
              aria-label="Open Mobile Menu"
            >
              <Menu className="w-6 h-6" />
            </button>

            {/* Brand Logo & Tagline */}
            <button 
              onClick={() => onNavigateToSection('hero')}
              className="text-left group flex items-center gap-2.5 focus:outline-none"
            >
              <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-pink-500 via-rose-600 to-pink-400 p-[1px] shadow-md group-hover:scale-105 transition-transform">
                <div className="w-full h-full bg-white rounded-[7px] flex items-center justify-center">
                  <span className="font-serif font-black text-pink-600 text-lg tracking-tighter">AG</span>
                </div>
              </div>
              <div>
                <span className="font-serif text-lg sm:text-2xl font-black tracking-wider text-neutral-900 group-hover:text-pink-600 transition-colors uppercase block leading-none">
                  ASHOKA GARMENTS
                </span>
                <span className="text-[10px] font-serif italic text-rose-600 font-extrabold block tracking-wider mt-0.5">
                  Style That Defines You
                </span>
              </div>
            </button>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-bold text-neutral-800">
            <button
              onClick={() => onNavigateToSection('hero')}
              className="hover:text-pink-600 transition-colors py-1 relative group"
            >
              Home
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-pink-600 group-hover:w-full transition-all duration-300" />
            </button>

            {/* Categories Mega Dropdown trigger */}
            <div className="relative">
              <button
                onClick={() => setIsCategoryDropdownOpen(!isCategoryDropdownOpen)}
                className="hover:text-pink-600 transition-colors py-1 flex items-center gap-1 group"
              >
                Collections
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isCategoryDropdownOpen ? 'rotate-180 text-pink-600' : ''}`} />
              </button>

              <AnimatePresence>
                {isCategoryDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 mt-3 w-80 bg-white border border-pink-200 rounded-2xl shadow-2xl p-4 grid grid-cols-2 gap-2 z-50 text-neutral-900"
                  >
                    {CATEGORIES_DATA.map((cat) => (
                      <button
                        key={`nav-desktop-cat-${cat.name}`}
                        onClick={() => {
                          onSelectCategory(cat.name);
                          setIsCategoryDropdownOpen(false);
                          onNavigateToSection('catalog');
                        }}
                        className={`text-left px-3 py-2 rounded-xl text-xs font-medium transition-all duration-200 flex items-center justify-between group ${
                          selectedCategory === cat.name
                            ? 'bg-pink-100 text-rose-800 font-bold border border-pink-300'
                            : 'hover:bg-pink-50 text-neutral-700 hover:text-pink-700'
                        }`}
                      >
                        <span>{cat.name}</span>
                        <span className="text-[10px] text-pink-600 group-hover:text-rose-700">({cat.count})</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              onClick={() => onNavigateToSection('catalog')}
              className="hover:text-pink-600 transition-colors py-1 relative group"
            >
              Shop All
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-pink-600 group-hover:w-full transition-all duration-300" />
            </button>

            <button
              onClick={() => onNavigateToSection('outfit-builder')}
              className="hover:text-pink-600 transition-colors py-1 relative group flex items-center gap-1.5 text-rose-600 font-bold"
            >
              <Sparkles className="w-3.5 h-3.5 text-pink-600 animate-spin" style={{ animationDuration: '6s' }} />
              3D Style Studio
            </button>

            <button
              onClick={() => onNavigateToSection('about')}
              className="hover:text-pink-600 transition-colors py-1 relative group text-neutral-800"
            >
              Our Heritage
            </button>

            <button
              onClick={() => onNavigateToSection('contact')}
              className="hover:text-white transition-colors py-1 relative group text-pink-100"
            >
              Contact
            </button>
          </nav>

          {/* Right Utilities (Search, Currency, Wishlist, Cart) */}
          <div className="flex items-center gap-2.5 sm:gap-4">
            
            {/* Expanded or Toggle Search */}
            <div className="relative">
              {isSearchOpen ? (
                <motion.div
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 220, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  className="relative"
                >
                  <input
                    type="text"
                    placeholder="Search suits, sarees, shirts..."
                    value={searchQuery}
                    onChange={(e) => {
                      onSearchChange(e.target.value);
                      if (e.target.value.trim() !== '') {
                        onNavigateToSection('catalog');
                      }
                    }}
                    autoFocus
                    className="w-full bg-pink-50 border border-pink-200 rounded-full py-1.5 pl-3.5 pr-8 text-xs text-neutral-900 placeholder-pink-400 focus:outline-none focus:ring-1 focus:ring-pink-500 font-medium"
                  />
                  <button
                    onClick={() => {
                      setIsSearchOpen(false);
                      onSearchChange('');
                    }}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-pink-400 hover:text-pink-600"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </motion.div>
              ) : (
                <button
                  id="search-toggle-btn"
                  onClick={() => setIsSearchOpen(true)}
                  className="p-2 text-neutral-800 hover:text-pink-600 transition-colors rounded-full hover:bg-pink-50"
                  title="Search products"
                >
                  <Search className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Currency Selector */}
            <div className="relative hidden sm:block">
              <button
                onClick={() => setIsCurrencyDropdownOpen(!isCurrencyDropdownOpen)}
                className="flex items-center gap-1.5 text-xs text-neutral-800 hover:text-pink-600 bg-pink-50 hover:bg-pink-100/70 border border-pink-200 px-2.5 py-1.5 rounded-full transition-all font-semibold"
              >
                <Globe className="w-3.5 h-3.5 text-pink-600" />
                <span>{currency.code} ({currency.symbol})</span>
                <ChevronDown className="w-3 h-3 text-pink-400" />
              </button>

              <AnimatePresence>
                {isCurrencyDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    className="absolute right-0 mt-2 w-32 bg-white border border-pink-200 rounded-xl shadow-xl overflow-hidden z-50 py-1"
                  >
                    {CURRENCIES.map((curr) => (
                      <button
                        key={`nav-desktop-curr-${curr.code}`}
                        onClick={() => {
                          onCurrencyChange(curr);
                          setIsCurrencyDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3 py-1.5 text-xs font-medium flex items-center justify-between hover:bg-pink-50 transition-colors ${
                          currency.code === curr.code ? 'text-pink-600 bg-pink-100/70 font-bold' : 'text-neutral-800'
                        }`}
                      >
                        <span>{curr.code}</span>
                        <span className="font-serif">{curr.symbol}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Wishlist Icon with badge */}
            <button
              id="wishlist-btn"
              onClick={onOpenWishlist}
              className="p-2 text-neutral-800 hover:text-pink-600 transition-colors relative rounded-full hover:bg-pink-50"
              title="View Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-1 right-1 bg-pink-600 text-white font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center shadow"
                >
                  {wishlistCount}
                </motion.span>
              )}
            </button>

            {/* Shopping Cart Button */}
            <button
              id="cart-drawer-btn"
              onClick={onOpenCart}
              className="bg-pink-600 hover:bg-pink-700 text-white font-semibold px-3.5 sm:px-4 py-2 rounded-full flex items-center gap-2 shadow-md hover:shadow-lg transition-all transform active:scale-95 text-xs sm:text-sm"
            >
              <ShoppingBag className="w-4 h-4 text-pink-100" />
              <span className="hidden sm:inline font-bold">Cart</span>
              <span className="bg-pink-100 text-pink-900 font-black text-[11px] px-2 py-0.5 rounded-full">
                {cartCount}
              </span>
            </button>

          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-neutral-900/40 backdrop-blur-sm z-50 lg:hidden"
            />

            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-4/5 max-w-xs bg-white border-r border-pink-200 z-50 p-6 flex flex-col justify-between overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-pink-100">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-md bg-rose-600 flex items-center justify-center text-white font-serif font-black">
                      AG
                    </div>
                    <div>
                      <span className="font-serif font-bold text-base text-neutral-900 block leading-none">ASHOKA GARMENTS</span>
                      <span className="text-[10px] block text-rose-600 tracking-wider font-serif italic font-extrabold mt-0.5">Style That Defines You</span>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-neutral-500 hover:text-neutral-900 p-1"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="py-6 space-y-4 text-neutral-800">
                  <button
                    onClick={() => {
                      onNavigateToSection('hero');
                      setIsMobileMenuOpen(false);
                    }}
                    className="block w-full text-left py-2 font-semibold hover:text-rose-600"
                  >
                    Home
                  </button>

                  <button
                    onClick={() => {
                      onNavigateToSection('catalog');
                      setIsMobileMenuOpen(false);
                    }}
                    className="block w-full text-left py-2 font-semibold hover:text-rose-600"
                  >
                    Shop All Collection
                  </button>

                  <button
                    onClick={() => {
                      onNavigateToSection('outfit-builder');
                      setIsMobileMenuOpen(false);
                    }}
                    className="block w-full text-left py-2 font-bold text-rose-600 flex items-center gap-2"
                  >
                    <Sparkles className="w-4 h-4" /> 3D Style Studio
                  </button>

                  <div className="pt-2 pb-2">
                    <span className="text-xs uppercase text-rose-600 tracking-wider font-bold block mb-3">
                      Categories
                    </span>
                    <div className="grid grid-cols-1 gap-1.5 pl-2">
                      {CATEGORIES_DATA.map((cat) => (
                        <button
                          key={`nav-mobile-cat-${cat.name}`}
                          onClick={() => {
                            onSelectCategory(cat.name);
                            onNavigateToSection('catalog');
                            setIsMobileMenuOpen(false);
                          }}
                          className={`text-left text-xs py-1.5 px-2.5 rounded-lg flex items-center justify-between ${
                            selectedCategory === cat.name ? 'text-rose-700 bg-pink-100 font-bold' : 'text-neutral-600 hover:text-neutral-900'
                          }`}
                        >
                          <span>{cat.name}</span>
                          <span className="text-[10px] text-neutral-400">({cat.count})</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      onNavigateToSection('about');
                      setIsMobileMenuOpen(false);
                    }}
                    className="block w-full text-left py-2 font-semibold hover:text-rose-600"
                  >
                    Our Heritage
                  </button>

                  <button
                    onClick={() => {
                      onNavigateToSection('contact');
                      setIsMobileMenuOpen(false);
                    }}
                    className="block w-full text-left py-2 font-semibold hover:text-rose-600"
                  >
                    Contact Us
                  </button>
                </div>
              </div>

              {/* Currency Selector in Mobile Menu */}
              <div className="pt-4 border-t border-pink-100">
                <span className="text-xs text-neutral-500 block mb-2">Select Currency:</span>
                <div className="flex gap-2">
                  {CURRENCIES.map((curr) => (
                    <button
                      key={`nav-mobile-curr-${curr.code}`}
                      onClick={() => onCurrencyChange(curr)}
                      className={`flex-1 py-1.5 text-xs rounded-lg border text-center transition-colors ${
                        currency.code === curr.code
                          ? 'border-rose-500 bg-pink-100 text-rose-700 font-bold'
                          : 'border-pink-200 text-neutral-600 hover:text-neutral-900'
                      }`}
                    >
                      {curr.code} ({curr.symbol})
                    </button>
                  ))}
                </div>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
