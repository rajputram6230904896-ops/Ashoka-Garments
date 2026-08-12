import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { 
  X, 
  CheckCircle, 
  CreditCard, 
  QrCode, 
  Truck, 
  ShieldCheck, 
  Lock, 
  Sparkles, 
  Building, 
  Check, 
  ShoppingBag,
  Printer
} from 'lucide-react';
import { CartItem, Currency, PaymentMethod, ShippingAddress } from '../types';
import { formatPrice } from '../utils/formatters';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  currency: Currency;
  appliedDiscountPercent: number;
  onClearCart: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  currency,
  appliedDiscountPercent,
  onClearCart,
}) => {
  if (!isOpen) return null;

  const [step, setStep] = useState<'details' | 'payment' | 'confirmation'>('details');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi');

  const [address, setAddress] = useState<ShippingAddress>({
    fullName: 'Rajesh Sharma',
    email: 'rajesh.sharma@example.com',
    phone: '+91 98765 43210',
    address: '42 Heritage Villa, Marine Drive',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400020'
  });

  const [placedOrderId, setPlacedOrderId] = useState<string>('');

  const subtotal = items.reduce((acc, item) => {
    const price = item.product.discountPrice || item.product.price;
    return acc + price * item.quantity;
  }, 0);

  const discountAmount = Math.round(subtotal * (appliedDiscountPercent / 100));
  const freeShippingThreshold = 2000;
  const shippingFee = subtotal >= freeShippingThreshold || subtotal === 0 ? 0 : 150;
  const tax = Math.round((subtotal - discountAmount) * 0.12);
  const finalTotal = subtotal - discountAmount + shippingFee + tax;

  const handlePlaceOrder = () => {
    const randomId = 'AG-' + Math.floor(100000 + Math.random() * 900000);
    setPlacedOrderId(randomId);
    setStep('confirmation');

    // Confetti celebration
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 }
    });

    onClearCart();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6 lg:p-8">
        
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={step === 'confirmation' ? onClose : undefined}
          className="fixed inset-0 bg-neutral-950/90 backdrop-blur-md"
        />

        {/* Modal Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-white border border-pink-200 rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl z-10 my-8 max-h-[90vh] flex flex-col text-neutral-900"
        >
          {/* Header */}
          <div className="bg-pink-50 border-b border-pink-200 p-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-pink-600 flex items-center justify-center text-white font-serif font-black shadow-sm">
                AG
              </div>
              <div>
                <h2 className="text-base font-serif font-bold text-neutral-900">Ashoka Garments Checkout</h2>
                <span className="text-[10px] text-rose-700 font-extrabold uppercase tracking-widest block">
                  Encrypted 256-Bit SSL Payment
                </span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-neutral-400 hover:text-neutral-900 rounded-full hover:bg-pink-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Step Progress Indicators */}
          {step !== 'confirmation' && (
            <div className="bg-pink-50/50 px-6 py-3 border-b border-pink-200 flex items-center justify-around text-xs font-bold uppercase tracking-wider">
              <div className={`flex items-center gap-2 ${step === 'details' ? 'text-rose-700' : 'text-neutral-400'}`}>
                <span className={`w-5 h-5 rounded-full border flex items-center justify-center text-[10px] ${step === 'details' ? 'bg-pink-600 text-white border-pink-600' : 'bg-white text-neutral-400 border-neutral-300'}`}>1</span>
                <span>Shipping Details</span>
              </div>
              <div className="w-12 h-[1px] bg-pink-200" />
              <div className={`flex items-center gap-2 ${step === 'payment' ? 'text-rose-700' : 'text-neutral-400'}`}>
                <span className={`w-5 h-5 rounded-full border flex items-center justify-center text-[10px] ${step === 'payment' ? 'bg-pink-600 text-white border-pink-600' : 'bg-white text-neutral-400 border-neutral-300'}`}>2</span>
                <span>Payment Method</span>
              </div>
            </div>
          )}

          {/* Modal Content */}
          <div className="p-6 overflow-y-auto flex-1 text-neutral-900">
            
            {step === 'details' && (
              <div className="space-y-6">
                <h3 className="text-sm font-bold text-rose-700 uppercase tracking-wider">
                  Customer Shipping Address
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block text-neutral-700 font-bold mb-1">Full Name</label>
                    <input
                      type="text"
                      value={address.fullName}
                      onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                      className="w-full bg-pink-50/80 border border-pink-200 rounded-xl p-3 text-neutral-900 focus:outline-none focus:ring-1 focus:ring-pink-500 font-medium placeholder-pink-400"
                    />
                  </div>

                  <div>
                    <label className="block text-neutral-700 font-bold mb-1">Email Address</label>
                    <input
                      type="email"
                      value={address.email}
                      onChange={(e) => setAddress({ ...address, email: e.target.value })}
                      className="w-full bg-pink-50/80 border border-pink-200 rounded-xl p-3 text-neutral-900 focus:outline-none focus:ring-1 focus:ring-pink-500 font-medium placeholder-pink-400"
                    />
                  </div>

                  <div>
                    <label className="block text-neutral-700 font-bold mb-1">Phone Number</label>
                    <input
                      type="text"
                      value={address.phone}
                      onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                      className="w-full bg-pink-50/80 border border-pink-200 rounded-xl p-3 text-neutral-900 focus:outline-none focus:ring-1 focus:ring-pink-500 font-medium placeholder-pink-400"
                    />
                  </div>

                  <div>
                    <label className="block text-neutral-700 font-bold mb-1">PIN Code</label>
                    <input
                      type="text"
                      value={address.pincode}
                      onChange={(e) => setAddress({ ...address, pincode: e.target.value })}
                      className="w-full bg-pink-50/80 border border-pink-200 rounded-xl p-3 text-neutral-900 focus:outline-none focus:ring-1 focus:ring-pink-500 font-medium placeholder-pink-400"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-neutral-700 font-bold mb-1">Street Address</label>
                    <input
                      type="text"
                      value={address.address}
                      onChange={(e) => setAddress({ ...address, address: e.target.value })}
                      className="w-full bg-pink-50/80 border border-pink-200 rounded-xl p-3 text-neutral-900 focus:outline-none focus:ring-1 focus:ring-pink-500 font-medium placeholder-pink-400"
                    />
                  </div>

                  <div>
                    <label className="block text-neutral-700 font-bold mb-1">City</label>
                    <input
                      type="text"
                      value={address.city}
                      onChange={(e) => setAddress({ ...address, city: e.target.value })}
                      className="w-full bg-pink-50/80 border border-pink-200 rounded-xl p-3 text-neutral-900 focus:outline-none focus:ring-1 focus:ring-pink-500 font-medium placeholder-pink-400"
                    />
                  </div>

                  <div>
                    <label className="block text-neutral-700 font-bold mb-1">State</label>
                    <input
                      type="text"
                      value={address.state}
                      onChange={(e) => setAddress({ ...address, state: e.target.value })}
                      className="w-full bg-pink-50/80 border border-pink-200 rounded-xl p-3 text-neutral-900 focus:outline-none focus:ring-1 focus:ring-pink-500 font-medium placeholder-pink-400"
                    />
                  </div>
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    onClick={() => setStep('payment')}
                    className="bg-pink-600 hover:bg-pink-700 text-white font-extrabold px-6 py-3 rounded-full text-xs uppercase tracking-wider transition-colors shadow"
                  >
                    Continue to Payment
                  </button>
                </div>
              </div>
            )}

            {step === 'payment' && (
              <div className="space-y-6">
                <h3 className="text-sm font-bold text-rose-700 uppercase tracking-wider">
                  Select Preferred Payment Method
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  
                  {/* UPI */}
                  <button
                    onClick={() => setPaymentMethod('upi')}
                    className={`p-4 rounded-2xl border text-left flex items-center gap-3 transition-all ${
                      paymentMethod === 'upi'
                        ? 'border-rose-500 bg-pink-50 text-neutral-900 shadow-sm'
                        : 'border-pink-200 bg-white text-neutral-700 hover:bg-pink-50/40'
                    }`}
                  >
                    <QrCode className="w-6 h-6 text-pink-600 shrink-0" />
                    <div>
                      <span className="font-bold text-xs block text-neutral-900">Instant UPI / QR Code</span>
                      <span className="text-[10px] text-neutral-500">GPay, PhonePe, Paytm, BHIM</span>
                    </div>
                  </button>

                  {/* Card */}
                  <button
                    onClick={() => setPaymentMethod('card')}
                    className={`p-4 rounded-2xl border text-left flex items-center gap-3 transition-all ${
                      paymentMethod === 'card'
                        ? 'border-rose-500 bg-pink-50 text-neutral-900 shadow-sm'
                        : 'border-pink-200 bg-white text-neutral-700 hover:bg-pink-50/40'
                    }`}
                  >
                    <CreditCard className="w-6 h-6 text-pink-600 shrink-0" />
                    <div>
                      <span className="font-bold text-xs block text-neutral-900">Credit / Debit Card</span>
                      <span className="text-[10px] text-neutral-500">Visa, Mastercard, Amex, RuPay</span>
                    </div>
                  </button>

                  {/* NetBanking */}
                  <button
                    onClick={() => setPaymentMethod('netbanking')}
                    className={`p-4 rounded-2xl border text-left flex items-center gap-3 transition-all ${
                      paymentMethod === 'netbanking'
                        ? 'border-rose-500 bg-pink-50 text-neutral-900 shadow-sm'
                        : 'border-pink-200 bg-white text-neutral-700 hover:bg-pink-50/40'
                    }`}
                  >
                    <Building className="w-6 h-6 text-pink-600 shrink-0" />
                    <div>
                      <span className="font-bold text-xs block text-neutral-900">NetBanking</span>
                      <span className="text-[10px] text-neutral-500">All Major Indian Banks</span>
                    </div>
                  </button>

                  {/* COD */}
                  <button
                    onClick={() => setPaymentMethod('cod')}
                    className={`p-4 rounded-2xl border text-left flex items-center gap-3 transition-all ${
                      paymentMethod === 'cod'
                        ? 'border-rose-500 bg-pink-50 text-neutral-900 shadow-sm'
                        : 'border-pink-200 bg-white text-neutral-700 hover:bg-pink-50/40'
                    }`}
                  >
                    <Truck className="w-6 h-6 text-pink-600 shrink-0" />
                    <div>
                      <span className="font-bold text-xs block text-neutral-900">Cash on Delivery</span>
                      <span className="text-[10px] text-neutral-500">Pay cash upon home arrival</span>
                    </div>
                  </button>

                </div>

                {/* Simulated Payment Interface */}
                {paymentMethod === 'upi' && (
                  <div className="bg-pink-50/80 border border-pink-200 p-4 rounded-2xl text-center space-y-2">
                    <QrCode className="w-16 h-16 text-pink-600 mx-auto" />
                    <p className="text-xs text-neutral-700 font-medium">Scan QR Code or enter VPA address: <strong className="text-rose-700">ashoka@upi</strong></p>
                  </div>
                )}

                {/* Order Total summary pill */}
                <div className="bg-pink-50/80 p-4 rounded-2xl border border-pink-200 flex justify-between items-center text-xs font-medium text-neutral-700">
                  <span>Total Amount Payable:</span>
                  <span className="text-rose-700 text-lg font-serif font-black">{formatPrice(finalTotal, currency)}</span>
                </div>

                <div className="flex justify-between items-center pt-2">
                  <button
                    onClick={() => setStep('details')}
                    className="text-xs text-rose-700 hover:text-rose-800 underline font-medium"
                  >
                    ← Back to Address
                  </button>

                  <button
                    onClick={handlePlaceOrder}
                    className="bg-pink-600 hover:bg-pink-700 text-white font-extrabold px-8 py-3.5 rounded-full text-xs uppercase tracking-wider shadow-lg transition-all"
                  >
                    Complete Order & Pay ({formatPrice(finalTotal, currency)})
                  </button>
                </div>
              </div>
            )}

            {step === 'confirmation' && (
              <div className="text-center py-8 space-y-6">
                <CheckCircle className="w-16 h-16 text-emerald-600 mx-auto animate-pulse" />
                
                <div>
                  <h3 className="text-2xl font-serif font-bold text-neutral-900 mb-1">
                    Order Placed Successfully!
                  </h3>
                  <p className="text-xs text-neutral-600 font-medium">
                    Thank you for choosing Ashoka Garments. Your order invoice has been sent to <strong className="text-rose-700">{address.email}</strong>.
                  </p>
                </div>

                {/* Receipt Card */}
                <div className="bg-pink-50/70 border border-pink-200 rounded-2xl p-6 text-left max-w-md mx-auto text-xs space-y-3 shadow-sm text-neutral-800">
                  <div className="flex justify-between border-b border-pink-200 pb-2">
                    <span className="text-neutral-500">Order ID:</span>
                    <span className="font-bold text-rose-700">{placedOrderId}</span>
                  </div>

                  <div className="flex justify-between border-b border-pink-200 pb-2">
                    <span className="text-neutral-500">Recipient:</span>
                    <span className="font-semibold text-neutral-900">{address.fullName}</span>
                  </div>

                  <div className="flex justify-between border-b border-pink-200 pb-2">
                    <span className="text-neutral-500">Delivery Address:</span>
                    <span className="text-right text-neutral-800 font-medium">{address.address}, {address.city}</span>
                  </div>

                  <div className="flex justify-between pt-1">
                    <span className="text-neutral-500">Amount Paid:</span>
                    <span className="font-extrabold text-rose-700 text-sm">{formatPrice(finalTotal, currency)}</span>
                  </div>
                </div>

                <div className="pt-4 flex justify-center gap-4">
                  <button
                    onClick={onClose}
                    className="bg-pink-600 hover:bg-pink-700 text-white font-bold px-8 py-3 rounded-full text-xs uppercase tracking-wider shadow transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>

              </div>
            )}

          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
