import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Star, Quote, CheckCircle2, Send, Sparkles } from 'lucide-react';
import { Review } from '../types';
import { REVIEWS_DATA } from '../data/products';

export const ReviewsSection: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>(REVIEWS_DATA);
  const [newComment, setNewComment] = useState('');
  const [newName, setNewName] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [showSubmitSuccess, setShowSubmitSuccess] = useState(false);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newComment) return;

    const created: Review = {
      id: 'rev-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7),
      userName: newName,
      rating: newRating,
      comment: newComment,
      date: 'Just now',
      verifiedPurchase: true,
      userAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=150&auto=format&fit=crop'
    };

    setReviews([created, ...reviews]);
    setNewName('');
    setNewComment('');
    setShowSubmitSuccess(true);
    setTimeout(() => setShowSubmitSuccess(false), 3000);
  };

  return (
    <section id="reviews-section" className="py-20 bg-gradient-to-b from-white via-pink-50/50 to-white text-neutral-900 relative overflow-hidden border-t border-pink-200">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-rose-700 text-xs font-bold uppercase tracking-widest mb-2 bg-pink-100 border border-pink-200 px-3.5 py-1.5 rounded-full shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-pink-600" />
            <span>Patron Experiences</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-black tracking-tight text-neutral-900 uppercase">
            What Our <span className="text-rose-600 font-serif">Patrons Say</span>
          </h2>
          <p className="text-neutral-700 text-sm mt-2 font-medium">
            Read authentic reviews from gentlemen and women of style who wear Ashoka Garments worldwide.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {reviews.map((rev) => (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white border border-pink-200 rounded-2xl p-6 flex flex-col justify-between shadow-sm text-neutral-900"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={`rev-star-${rev.id}-${i}`} className={`w-4 h-4 ${i < rev.rating ? 'fill-current' : 'text-neutral-200'}`} />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-pink-400" />
                </div>

                <p className="text-xs text-neutral-700 italic leading-relaxed font-medium">
                  "{rev.comment}"
                </p>
              </div>

              <div className="pt-4 border-t border-pink-100 flex items-center gap-3 mt-4">
                {rev.userAvatar && (
                  <img src={rev.userAvatar} alt={rev.userName} className="w-9 h-9 rounded-full object-cover border border-pink-300" />
                )}
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-xs text-neutral-900">{rev.userName}</span>
                    {rev.verifiedPurchase && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-pink-600" title="Verified Buyer" />
                    )}
                  </div>
                  <span className="text-[10px] text-neutral-400 block">{rev.date}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Write a Review Form */}
        <div className="max-w-xl mx-auto bg-white border border-pink-200 rounded-3xl p-6 shadow-md text-neutral-900">
          <h3 className="text-sm font-bold text-rose-700 uppercase tracking-wider mb-2 text-center">
            Share Your Ashoka Garments Experience
          </h3>

          <form onSubmit={handleSubmitReview} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Your Full Name"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                required
                className="bg-pink-50/80 border border-pink-200 rounded-xl p-2.5 text-xs text-neutral-900 placeholder-pink-400 focus:outline-none focus:ring-1 focus:ring-pink-500 font-medium"
              />

              <select
                value={newRating}
                onChange={(e) => setNewRating(Number(e.target.value))}
                className="bg-pink-50/80 border border-pink-200 rounded-xl p-2.5 text-xs text-neutral-900 font-bold focus:outline-none focus:ring-1 focus:ring-pink-500"
              >
                <option value={5}>★★★★★ (5 Stars)</option>
                <option value={4}>★★★★☆ (4 Stars)</option>
                <option value={3}>★★★☆☆ (3 Stars)</option>
              </select>
            </div>

            <textarea
              placeholder="Tell us about the fabric quality, fitting, or delivery experience..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              required
              rows={3}
              className="w-full bg-pink-50/80 border border-pink-200 rounded-xl p-2.5 text-xs text-neutral-900 placeholder-pink-400 focus:outline-none focus:ring-1 focus:ring-pink-500 font-medium"
            />

            <button
              type="submit"
              className="w-full py-3 bg-pink-600 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl hover:bg-pink-700 transition-colors flex items-center justify-center gap-2 shadow"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Submit Review</span>
            </button>

            {showSubmitSuccess && (
              <p className="text-xs text-emerald-600 text-center font-bold">
                Thank you! Your review has been published.
              </p>
            )}
          </form>
        </div>

      </div>
    </section>
  );
};
