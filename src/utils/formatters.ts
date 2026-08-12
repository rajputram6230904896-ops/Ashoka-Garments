import { Currency } from '../types';

export function formatPrice(priceInINR: number, currency: Currency): string {
  const converted = Math.round(priceInINR * currency.rate);
  
  if (currency.code === 'INR') {
    return `${currency.symbol}${converted.toLocaleString('en-IN')}`;
  }
  return `${currency.symbol}${converted.toLocaleString('en-US')}`;
}

export function calculateDiscountPercent(original: number, discounted?: number): number {
  if (!discounted || discounted >= original) return 0;
  return Math.round(((original - discounted) / original) * 100);
}

export function generatePincodeDeliveryEstimate(pincode: string): { valid: boolean; estimate: string; expressAvailable: boolean } {
  if (!/^\d{6}$/.test(pincode)) {
    return { valid: false, estimate: 'Enter a valid 6-digit Indian PIN code', expressAvailable: false };
  }
  const digitsSum = pincode.split('').reduce((acc, curr) => acc + parseInt(curr), 0);
  const days = (digitsSum % 3) + 2; // 2 to 4 days
  return {
    valid: true,
    estimate: `Delivery guaranteed in ${days} to ${days + 1} business days`,
    expressAvailable: digitsSum % 2 === 0
  };
}
