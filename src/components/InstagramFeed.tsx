import React from 'react';
import { motion } from 'motion/react';
import { Instagram, Heart, Sparkles } from 'lucide-react';

const INSTA_POSTS = [
  {
    id: '1',
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=600&auto=format&fit=crop',
    tag: '#AshokaStyle',
    likes: '2.4k'
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=600&auto=format&fit=crop',
    tag: '#BespokeSuits',
    likes: '4.1k'
  },
  {
    id: '3',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=600&auto=format&fit=crop',
    tag: '#FestiveCouture',
    likes: '3.8k'
  },
  {
    id: '4',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=600&auto=format&fit=crop',
    tag: '#LeatherBiker',
    likes: '1.9k'
  }
];

export const InstagramFeed: React.FC = () => {
  return (
    <section className="py-16 bg-pink-50/50 text-neutral-900 border-t border-pink-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <div className="inline-flex items-center gap-2 text-rose-700 text-xs font-bold uppercase tracking-widest mb-2 bg-pink-100 px-3.5 py-1.5 rounded-full border border-pink-200 shadow-sm">
          <Instagram className="w-4 h-4 text-pink-600" />
          <a 
            href="https://instagram.com/rajputram._17" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:underline font-extrabold text-rose-800"
          >
            Follow @rajputram._17
          </a>
        </div>

        <h2 className="text-2xl sm:text-4xl font-serif font-black text-neutral-900 uppercase mb-8">
          Tagged On Instagram <span className="text-rose-600 font-serif">@rajputram._17</span>
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {INSTA_POSTS.map((post) => (
            <motion.a
              key={post.id}
              href="https://instagram.com/rajputram._17"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              className="group relative aspect-square rounded-2xl overflow-hidden border border-pink-200 cursor-pointer shadow-sm block"
            >
              <img
                src={post.image}
                alt="Ashoka Garments Instagram Look"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />

              <div className="absolute inset-0 bg-neutral-950/75 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-4">
                <Instagram className="w-8 h-8 text-pink-300 mb-2" />
                <span className="text-xs font-bold text-white mb-1">@rajputram._17</span>
                <span className="text-[10px] text-pink-200 flex items-center gap-1 font-bold">
                  <Heart className="w-3 h-3 fill-current text-pink-400" /> {post.likes}
                </span>
              </div>
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  );
};
