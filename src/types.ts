export type CategoryType = 
  | 'All'
  | 'Men'
  | 'Women'
  | 'Kids'
  | 'T-Shirts'
  | 'Shirts'
  | 'Jeans'
  | 'Jackets'
  | 'Traditional Wear'
  | 'New Arrivals'
  | 'Best Sellers';

export interface ColorOption {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  category: CategoryType;
  price: number;
  discountPrice?: number;
  rating: number;
  reviewCount: number;
  isNew?: boolean;
  isBestSeller?: boolean;
  images: string[];
  sizes: string[];
  colors: ColorOption[];
  description: string;
  fabricDetails: string;
  careInstructions: string;
  inStock: boolean;
  tags: string[];
}

export interface CartItem {
  id: string; // unique cart entry id
  product: Product;
  selectedSize: string;
  selectedColor: ColorOption;
  quantity: number;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  verifiedPurchase: boolean;
  userAvatar?: string;
}

export interface FilterState {
  category: CategoryType;
  priceRange: [number, number];
  selectedSizes: string[];
  selectedColors: string[];
  searchQuery: string;
  sortBy: 'featured' | 'price-low' | 'price-high' | 'rating' | 'newest';
}

export interface ShippingAddress {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

export type PaymentMethod = 'upi' | 'card' | 'netbanking' | 'cod';

export interface OrderDetails {
  orderId: string;
  orderDate: string;
  items: CartItem[];
  shippingAddress: ShippingAddress;
  paymentMethod: PaymentMethod;
  subtotal: number;
  discount: number;
  tax: number;
  shippingFee: number;
  total: number;
  status: 'Processing' | 'Confirmed' | 'Shipped' | 'Delivered';
}

export interface Currency {
  code: 'INR' | 'USD' | 'EUR' | 'GBP';
  symbol: string;
  rate: number; // relative to INR
}
