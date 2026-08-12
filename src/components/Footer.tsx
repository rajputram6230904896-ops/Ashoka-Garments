import React, { useState } from 'react';
import { 
  Sparkles, 
  Send, 
  ShieldCheck, 
  Heart, 
  Instagram, 
  Facebook, 
  Twitter, 
  Check,
  Phone
} from 'lucide-react';
import { CategoryType } from '../types';

interface FooterProps {
  onSelectCategory: (cat: CategoryType) => void;
  onNavigateToSection: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectCategory,
  onNavigateToSection,
}) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-pink-50/70 text-neutral-900 border-t border-pink-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Newsletter Subscription Box */}
        <div className="bg-gradient-to-r from-pink-600 via-rose-600 to-pink-700 rounded-3xl p-8 mb-16 flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg text-white">
          <div className="space-y-1 text-center md:text-left">
            <span className="text-xs font-bold text-pink-100 uppercase tracking-widest flex items-center justify-center md:justify-start gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ashoka Privilege Club</span>
            </span>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-white">
              Get 15% Off Your First Couture Purchase
            </h3>
            <p className="text-xs text-pink-100">
              Subscribe to receive exclusive lookbook previews, private sale invites, and fashion drop alerts.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="flex w-full md:w-auto max-w-md gap-2">
            {subscribed ? (
              <div className="bg-white/20 backdrop-blur-md border border-white/40 text-white px-6 py-3 rounded-full text-xs font-bold flex items-center gap-2">
                <Check className="w-4 h-4" />
                <span>Code ASHOKA15 Sent To Email!</span>
              </div>
            ) : (
              <>
                <input
                  type="email"
                  placeholder="Enter your email address"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white/95 border border-white/40 rounded-full px-4 py-3 text-xs text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-white flex-1 min-w-[200px] font-medium"
                />
                <button
                  type="submit"
                  className="bg-white text-rose-700 font-extrabold px-6 py-3 rounded-full text-xs uppercase tracking-wider hover:bg-pink-50 transition-colors shrink-0 shadow-md"
                >
                  Join
                </button>
              </>
            )}
          </form>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-pink-200">
          
          {/* Brand Col */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-pink-600 flex items-center justify-center text-white font-serif font-black shadow-sm">
                AG
              </div>
              <div>
                <span className="font-serif font-extrabold text-xl text-neutral-900">ASHOKA GARMENTS</span>
                <span className="text-[9px] text-rose-700 font-extrabold tracking-widest uppercase block">
                  Style That Defines You
                </span>
              </div>
            </div>

            <p className="text-xs text-neutral-600 leading-relaxed font-medium">
              Established in 1994, Ashoka Garments is a premier fashion store located in Rajpura Town, Punjab (PIN 140401), specializing in premium men's, women's, and traditional luxury apparel.
            </p>

            <div className="space-y-1.5 text-xs text-neutral-800 font-medium">
              <p>📍 Main Market, Rajpura Town, Punjab - 140401</p>
              <p>📞 <a href="tel:+916230904896" className="hover:underline font-extrabold text-rose-700">+91 6230904896</a></p>
            </div>

            <div className="flex gap-3 text-neutral-800 pt-2">
              <a 
                href="https://instagram.com/rajputram._17" 
                target="_blank" 
                rel="noopener noreferrer" 
                title="Instagram @rajputram._17"
                className="w-8 h-8 rounded-full bg-white border border-pink-200 flex items-center justify-center hover:text-rose-600 hover:border-pink-400 transition-colors shadow-sm"
              >
                <Instagram className="w-4 h-4 text-pink-600" />
              </a>
              <a 
                href="https://wa.me/916230904896" 
                target="_blank" 
                rel="noopener noreferrer" 
                title="WhatsApp Chat"
                className="w-8 h-8 rounded-full bg-white border border-pink-200 flex items-center justify-center hover:text-emerald-700 hover:border-emerald-400 transition-colors shadow-sm"
              >
                <Phone className="w-4 h-4 text-emerald-600" />
              </a>
            </div>
          </div>

          {/* Quick Categories Col */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-extrabold text-rose-700 uppercase tracking-widest">
              Categories
            </h4>
            <ul className="space-y-2 text-xs text-neutral-600 font-medium">
              {['Traditional Wear', 'Men', 'Women', 'Shirts', 'T-Shirts', 'Jeans', 'Jackets', 'Kids'].map((cat) => (
                <li key={cat}>
                  <button
                    onClick={() => {
                      onSelectCategory(cat as CategoryType);
                      onNavigateToSection('catalog');
                    }}
                    className="hover:text-rose-600 transition-colors"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care Col */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-extrabold text-rose-700 uppercase tracking-widest">
              Customer Care
            </h4>
            <ul className="space-y-2 text-xs text-neutral-600 font-medium">
              <li><a href="#about-section" className="hover:text-rose-600 transition-colors">Our Heritage</a></li>
              <li><a href="#contact-section" className="hover:text-rose-600 transition-colors">Bespoke Size Guide</a></li>
              <li><a href="#reviews-section" className="hover:text-rose-600 transition-colors">Patron Reviews</a></li>
              <li><a href="#contact-section" className="hover:text-rose-600 transition-colors">Store Locator</a></li>
              <li><a href="#contact-section" className="hover:text-rose-600 transition-colors">Shipping & Returns</a></li>
              <li><a href="#contact-section" className="hover:text-rose-600 transition-colors">Track Order</a></li>
            </ul>
          </div>

          {/* Trust Badges */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-extrabold text-rose-700 uppercase tracking-widest">
              Guarantees
            </h4>
            <div className="space-y-2 text-[11px] text-neutral-600 font-medium">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-pink-600 shrink-0" />
                <span>100% Authentic Fabric</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-pink-600 shrink-0" />
                <span>7-Day Easy Returns</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-pink-600 shrink-0" />
                <span>256-Bit SSL Secured</span>
              </div>
            </div>
          </div>

        </div>

        {/* Copyright & Disclaimer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500 gap-4">
          <p>© {new Date().getFullYear()} Ashoka Garments. All rights reserved. “Style That Defines You” is a registered trademark.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline font-mono">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
