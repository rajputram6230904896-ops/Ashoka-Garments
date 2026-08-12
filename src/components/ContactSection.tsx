import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send, MessageSquare, Sparkles, Instagram, ExternalLink } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <section id="contact-section" className="py-20 bg-pink-50/60 text-neutral-900 relative overflow-hidden border-t border-pink-200">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-rose-700 text-xs font-bold uppercase tracking-widest mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Personal Stylist Concierge</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-black tracking-tight text-neutral-900 uppercase">
            Visit Our <span className="text-rose-700 font-serif">Boutique</span>
          </h2>
          <p className="text-neutral-600 text-sm mt-2 font-medium">
            Have questions about custom sizing, orders, or delivery timing? Reach out to our team or visit us in store.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          
          {/* Contact Cards */}
          <div className="lg:col-span-5 space-y-4">
            
            <div className="bg-white border border-pink-200 rounded-2xl p-5 flex items-start gap-4 shadow-sm hover:shadow-md transition-all">
              <div className="w-10 h-10 rounded-xl bg-pink-100 border border-pink-200 flex items-center justify-center text-rose-700 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-neutral-900 uppercase">Ashoka Garments Store</h4>
                <p className="text-xs text-neutral-600 mt-0.5 font-medium">
                  Main Market, Rajpura Town, Punjab - PIN Code 140401
                </p>
              </div>
            </div>

            <div className="bg-white border border-pink-200 rounded-2xl p-5 flex items-start gap-4 shadow-sm hover:shadow-md transition-all">
              <div className="w-10 h-10 rounded-xl bg-pink-100 border border-pink-200 flex items-center justify-center text-rose-700 shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-neutral-900 uppercase">Helpline & Hotline</h4>
                <a 
                  href="tel:+916230904896" 
                  className="text-xs font-bold text-rose-700 hover:text-rose-900 hover:underline mt-0.5 block"
                >
                  +91 6230904896
                </a>
              </div>
            </div>

            <div className="bg-white border border-pink-200 rounded-2xl p-5 flex items-start gap-4 shadow-sm hover:shadow-md transition-all">
              <div className="w-10 h-10 rounded-xl bg-pink-100 border border-pink-200 flex items-center justify-center text-rose-700 shrink-0">
                <Instagram className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-neutral-900 uppercase">Instagram Profile</h4>
                <a 
                  href="https://instagram.com/rajputram._17" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-rose-700 hover:text-rose-900 hover:underline mt-0.5 flex items-center gap-1"
                >
                  <span>@rajputram._17</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            <div className="bg-white border border-pink-200 rounded-2xl p-5 flex items-start gap-4 shadow-sm hover:shadow-md transition-all">
              <div className="w-10 h-10 rounded-xl bg-pink-100 border border-pink-200 flex items-center justify-center text-rose-700 shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-neutral-900 uppercase">Boutique Operating Hours</h4>
                <p className="text-xs text-neutral-600 mt-0.5 font-medium">Monday - Sunday: 10:00 AM – 8:30 PM IST</p>
              </div>
            </div>

            {/* WhatsApp Direct Order Button */}
            <a
              href="https://wa.me/916230904896?text=Hello%20Ashoka%20Garments,%20I%20would%20like%20to%20inquire%20about%20an%20order."
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider rounded-2xl text-center shadow transition-all hover:shadow-lg flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Chat Directly on WhatsApp (+91 6230904896)</span>
            </a>

          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white border border-pink-200 rounded-3xl p-6 sm:p-8 shadow-md flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-serif font-bold text-neutral-900 mb-2">
                Send Us a Message
              </h3>
              <p className="text-xs text-neutral-600 mb-6 font-medium">
                Need custom specs, size assistance, or delivery updates? Fill out the form below.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-neutral-800 font-bold mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Enter full name"
                      className="w-full bg-pink-50/50 border border-pink-200 rounded-xl p-3 text-neutral-900 focus:outline-none focus:ring-1 focus:ring-rose-500 font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-neutral-800 font-bold mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@example.com"
                      className="w-full bg-pink-50/50 border border-pink-200 rounded-xl p-3 text-neutral-900 focus:outline-none focus:ring-1 focus:ring-rose-500 font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-neutral-800 font-bold mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 6230904896"
                    className="w-full bg-pink-50/50 border border-pink-200 rounded-xl p-3 text-neutral-900 focus:outline-none focus:ring-1 focus:ring-rose-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-neutral-800 font-bold mb-1">Inquiry / Custom Message</label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about what you're looking for..."
                    className="w-full bg-pink-50/50 border border-pink-200 rounded-xl p-3 text-neutral-900 focus:outline-none focus:ring-1 focus:ring-rose-500 font-medium"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-pink-600 hover:bg-pink-700 text-white font-extrabold uppercase tracking-wider rounded-xl shadow transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>

                {submitted && (
                  <p className="text-xs text-emerald-600 text-center font-bold">
                    Your message has been sent! We will contact you at {formData.phone || formData.email} shortly.
                  </p>
                )}
              </form>
            </div>
          </div>

        </div>

        {/* Embedded Interactive Map for PIN Code 140401 */}
        <div className="bg-white border border-pink-200 rounded-3xl overflow-hidden shadow-md">
          <div className="p-4 sm:p-6 bg-rose-700 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-pink-200 text-xs font-bold uppercase tracking-wider mb-1">
                <MapPin className="w-4 h-4 text-pink-200" />
                <span>Store Location Map</span>
              </div>
              <h3 className="text-lg font-serif font-bold text-white">
                Ashoka Garments • Rajpura Town, Punjab (140401)
              </h3>
              <p className="text-xs text-pink-100 mt-0.5">
                Main Market, Rajpura Town, District Patiala, Punjab - PIN 140401
              </p>
            </div>

            <a
              href="https://maps.google.com/?q=Rajpura+Town+140401+Punjab"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-white text-rose-800 hover:bg-pink-50 font-bold text-xs rounded-xl transition-all shadow shrink-0 flex items-center gap-1.5"
            >
              <ExternalLink className="w-3.5 h-3.5 text-rose-700" />
              <span>Open in Google Maps</span>
            </a>
          </div>

          <div className="w-full h-80 sm:h-96 relative bg-pink-50">
            <iframe
              title="Store Map Location - Rajpura Town 140401"
              width="100%"
              height="100%"
              frameBorder="0"
              scrolling="no"
              marginHeight={0}
              marginWidth={0}
              src="https://maps.google.com/maps?q=Rajpura%20Town%20140401%20Punjab&t=&z=14&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

