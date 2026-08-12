import { Product, CategoryType, Review } from '../types';

export const HERO_IMAGE = '/src/assets/images/ashoka_hero_banner_1786295441209.jpg';
export const HERITAGE_IMAGE = '/src/assets/images/ashoka_heritage_banner_1786295460162.jpg';

export const CATEGORIES_DATA: { name: CategoryType; image: string; count: number; desc: string }[] = [
  {
    name: 'Men',
    image: 'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?q=80&w=800&auto=format&fit=crop',
    count: 142,
    desc: 'Tailored suits, crisp shirts & modern streetwear'
  },
  {
    name: 'Women',
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=800&auto=format&fit=crop',
    count: 188,
    desc: 'Ethereal dresses, couture gowns & chic ensembles'
  },
  {
    name: 'Traditional Wear',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800&auto=format&fit=crop',
    count: 96,
    desc: 'Handcrafted Sherwanis, Kurta sets & Silk Sarees'
  },
  {
    name: 'Jackets',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800&auto=format&fit=crop',
    count: 64,
    desc: 'Bespoke blazers, leather jackets & trench coats'
  },
  {
    name: 'Shirts',
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=800&auto=format&fit=crop',
    count: 110,
    desc: 'Pure linen & Egyptian cotton formal & casual shirts'
  },
  {
    name: 'T-Shirts',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop',
    count: 85,
    desc: 'Supima cotton, graphic tees & minimal polos'
  },
  {
    name: 'Jeans',
    image: '/src/assets/images/light_blue_jeans_1786381166069.jpg',
    count: 24,
    desc: 'Light wash relaxed denim & modern wide-leg fits'
  },
  {
    name: 'Kids',
    image: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?q=80&w=800&auto=format&fit=crop',
    count: 50,
    desc: 'Soft organic cotton & festive wear for young icons'
  },
  {
    name: 'New Arrivals',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop',
    count: 45,
    desc: 'Fresh off the runway runway couture'
  },
  {
    name: 'Best Sellers',
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=800&auto=format&fit=crop',
    count: 38,
    desc: 'Iconic silhouettes loved by thousands'
  }
];

export const PRODUCTS_DATA: Product[] = [
  {
    id: 'ash-001',
    name: 'Royal Heritage Embroidered Sherwani',
    category: 'Traditional Wear',
    price: 2000,
    discountPrice: 1500,
    rating: 4.9,
    reviewCount: 48,
    isNew: true,
    isBestSeller: true,
    images: [
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800&auto=format&fit=crop'
    ],
    sizes: ['38', '40', '42', '44', '46'],
    colors: [
      { name: 'Royal Ivory', hex: '#FDFBF7' },
      { name: 'Midnight Navy', hex: '#1B263B' },
      { name: 'Imperial Maroon', hex: '#4A0E17' }
    ],
    description: 'Masterfully crafted royal silk sherwani with intricate zardozi hand embroidery. Designed for weddings, festive galas, and momentous celebrations.',
    fabricDetails: '100% Pure Raw Silk with Gold Metallic Thread & Pearl Accents',
    careInstructions: 'Dry clean only. Store in garment bag away from direct sunlight.',
    inStock: true,
    tags: ['Men', 'Traditional Wear', 'New Arrivals', 'Best Sellers', 'Wedding']
  },
  {
    id: 'ash-002',
    name: 'Signature Bespoke Double-Breasted Suit',
    category: 'Men',
    price: 2000,
    discountPrice: 1500,
    rating: 4.8,
    reviewCount: 36,
    isNew: true,
    isBestSeller: true,
    images: [
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?q=80&w=800&auto=format&fit=crop'
    ],
    sizes: ['38', '40', '42', '44'],
    colors: [
      { name: 'Charcoal Grey', hex: '#2C3539' },
      { name: 'Onyx Black', hex: '#000000' },
      { name: 'Classic Navy', hex: '#132238' }
    ],
    description: 'Impeccably tailored double-breasted suit woven from Super 130s Italian wool. Features peak lapels, real horn buttons, and breathable silk lining.',
    fabricDetails: 'Super 130s Merino Wool with Pure Bemberg Silk Lining',
    careInstructions: 'Professional dry clean only. Steam gently.',
    inStock: true,
    tags: ['Men', 'Jackets', 'New Arrivals', 'Best Sellers', 'Formal']
  },
  {
    id: 'ash-003',
    name: 'Ethereal Zari Embroidered Silk Saree',
    category: 'Traditional Wear',
    price: 1500,
    discountPrice: 1100,
    rating: 5.0,
    reviewCount: 62,
    isBestSeller: true,
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=800&auto=format&fit=crop'
    ],
    sizes: ['Free Size'],
    colors: [
      { name: 'Emerald Green', hex: '#0B6623' },
      { name: 'Ruby Crimson', hex: '#800020' },
      { name: 'Royal Gold', hex: '#D4AF37' }
    ],
    description: 'Handwoven Banarasi silk saree featuring antique gold zardozi motifs along the pallu. Includes unstitched blouse piece.',
    fabricDetails: '100% Kanjeevaram Mulberry Silk with Real Silver/Gold Zari Threads',
    careInstructions: 'Dry clean only. Wrap in unbleached muslin cloth.',
    inStock: true,
    tags: ['Women', 'Traditional Wear', 'Best Sellers']
  },
  {
    id: 'ash-004',
    name: 'Luxe Italian Linen Tuxedo Shirt',
    category: 'Shirts',
    price: 1100,
    discountPrice: 888,
    rating: 4.7,
    reviewCount: 29,
    isNew: true,
    images: [
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?q=80&w=800&auto=format&fit=crop'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Pristine White', hex: '#FFFFFF' },
      { name: 'Sky Azure', hex: '#E0F2FE' },
      { name: 'Blush Sand', hex: '#E5D3B3' }
    ],
    description: 'Breathable 100% European flax linen shirt featuring mother-of-pearl buttons, french cuffs, and an updated modern tailored fit.',
    fabricDetails: '100% Organic European Flax Linen',
    careInstructions: 'Machine wash cold on delicate cycle. Warm iron while slightly damp.',
    inStock: true,
    tags: ['Men', 'Shirts', 'New Arrivals']
  },
  {
    id: 'ash-005',
    name: 'Vintage Biker Leather Jacket',
    category: 'Jackets',
    price: 2000,
    discountPrice: 1500,
    rating: 4.9,
    reviewCount: 41,
    isBestSeller: true,
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1520975954732-35dd22299614?q=80&w=800&auto=format&fit=crop'
    ],
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Distressed Espresso', hex: '#3B2F2F' },
      { name: 'Obsidian Black', hex: '#111111' }
    ],
    description: 'Hand-burnished full-grain lambskin leather jacket with antique brass zippers, quilted lining, and ergonomic sleeve articulation.',
    fabricDetails: '100% Full Grain Lambskin Leather',
    careInstructions: 'Specialist leather clean only.',
    inStock: true,
    tags: ['Men', 'Women', 'Jackets', 'Best Sellers']
  },
  {
    id: 'ash-006',
    name: 'Supima Heavyweight Minimalist Tee',
    category: 'T-Shirts',
    price: 999,
    discountPrice: 888,
    rating: 4.6,
    reviewCount: 88,
    isBestSeller: true,
    images: [
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=800&auto=format&fit=crop'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Bone Beige', hex: '#F5F2EB' },
      { name: 'Jet Black', hex: '#0D0D0D' },
      { name: 'Forest Moss', hex: '#2E4033' },
      { name: 'Heather Grey', hex: '#B0B0B0' }
    ],
    description: '240 GSM extra-long staple Supima cotton t-shirt with a structured boxy silhouette, reinforced ribbed collar, and velvet finish.',
    fabricDetails: '100% American Supima Cotton (240 GSM)',
    careInstructions: 'Cold wash inside out. Tumble dry low.',
    inStock: true,
    tags: ['T-Shirts', 'Men', 'Women', 'Best Sellers']
  },
  {
    id: 'ash-008',
    name: 'Couture Pleated Evening Gown',
    category: 'Women',
    price: 2000,
    discountPrice: 1500,
    rating: 4.9,
    reviewCount: 31,
    isNew: true,
    images: [
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop'
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Champagne Gold', hex: '#E6C687' },
      { name: 'Burgundy Velvet', hex: '#58111A' },
      { name: 'Midnight Emerald', hex: '#004B49' }
    ],
    description: 'Floor-sweeping pleated silk chiffon gown featuring a corseted waistline, thigh-high slit, and hand-strung crystal embellishments.',
    fabricDetails: 'Silk Chiffon with Micro Satin Lining',
    careInstructions: 'Dry clean only by eveningwear specialist.',
    inStock: true,
    tags: ['Women', 'New Arrivals', 'Couture']
  },
  {
    id: 'ash-009',
    name: 'Royal Heritage Junior Kurta Pajama Set',
    category: 'Kids',
    price: 1100,
    discountPrice: 888,
    rating: 4.8,
    reviewCount: 22,
    isNew: true,
    images: [
      'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?q=80&w=800&auto=format&fit=crop'
    ],
    sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y', '10-12Y'],
    colors: [
      { name: 'Royal Yellow', hex: '#FFC837' },
      { name: 'Mint Sage', hex: '#9FAF90' },
      { name: 'Sky Coral', hex: '#FF7F50' }
    ],
    description: 'Ultra-soft hypoallergenic silk cotton kurta paired with comfortable elasticated churidar for festive celebrations.',
    fabricDetails: '80% Breathable Cotton, 20% Mulberry Silk',
    careInstructions: 'Gentle hand wash in cold water.',
    inStock: true,
    tags: ['Kids', 'Traditional Wear', 'New Arrivals']
  },
  {
    id: 'ash-010',
    name: 'Artisan Embroidered Handloom Nehru Jacket',
    category: 'Traditional Wear',
    price: 1500,
    discountPrice: 1100,
    rating: 4.9,
    reviewCount: 45,
    isBestSeller: true,
    images: [
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?q=80&w=800&auto=format&fit=crop'
    ],
    sizes: ['38', '40', '42', '44'],
    colors: [
      { name: 'Golden Olive', hex: '#808000' },
      { name: 'Royal Mustard', hex: '#E3A857' },
      { name: 'Navy Blue', hex: '#000080' }
    ],
    description: 'Structure handloom raw silk Nehru waistcoat jacket with brass crest buttons and mandarin collar. Perfect layering piece.',
    fabricDetails: 'Handloom Raw Silk with Cotton Lining',
    careInstructions: 'Dry clean only.',
    inStock: true,
    tags: ['Men', 'Traditional Wear', 'Jackets', 'Best Sellers']
  },
  {
    id: 'ash-011',
    name: 'Overcoat Trench in Cashmere Blend',
    category: 'Jackets',
    price: 2000,
    discountPrice: 1500,
    rating: 4.9,
    reviewCount: 28,
    isNew: true,
    images: [
      'https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Camel Tan', hex: '#C19A6B' },
      { name: 'Charcoal Black', hex: '#1C1C1C' }
    ],
    description: 'Luxurious heavy cashmere-wool blended trench overcoat with storm flap, waist belt, and signature Ashoka satin inner lining.',
    fabricDetails: '70% Fine Virgin Wool, 30% Cashmere',
    careInstructions: 'Dry clean only.',
    inStock: true,
    tags: ['Jackets', 'Men', 'Women', 'New Arrivals']
  },
  {
    id: 'ash-012',
    name: 'Graphic Signature Heritage Tee',
    category: 'T-Shirts',
    price: 999,
    discountPrice: 888,
    rating: 4.5,
    reviewCount: 73,
    images: [
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Off-White', hex: '#FAF9F6' },
      { name: 'Washed Black', hex: '#212121' }
    ],
    description: 'Relaxed drop-shoulder graphic tee with vintage gold crest screenprint on the back.',
    fabricDetails: '100% Organic Combed Cotton',
    careInstructions: 'Machine wash cold.',
    inStock: true,
    tags: ['T-Shirts', 'Men', 'Women']
  },
  {
    id: 'ash-015',
    name: 'Light Wash Relaxed Wide-Leg Jeans',
    category: 'Jeans',
    price: 1100,
    discountPrice: 999,
    rating: 4.9,
    reviewCount: 64,
    isNew: true,
    isBestSeller: true,
    images: [
      '/src/assets/images/light_blue_jeans_1786381166069.jpg',
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=800&auto=format&fit=crop'
    ],
    sizes: ['28', '30', '32', '34', '36'],
    colors: [
      { name: 'Sky Blue Wash', hex: '#A4C3E8' },
      { name: 'Light Indigo', hex: '#6382A6' }
    ],
    description: 'Ultra-comfortable light wash relaxed wide-leg denim jeans. Premium cotton weave designed for soft breathability, classic high-rise waist, and an effortlessly modern relaxed fit.',
    fabricDetails: '100% Premium Breathable Cotton Denim',
    careInstructions: 'Machine wash cold with like colors. Tumble dry low or hang dry.',
    inStock: true,
    tags: ['Jeans', 'Men', 'Women', 'New Arrivals', 'Best Sellers']
  },
  {
    id: 'ash-016',
    name: "Men's Washed Charcoal Wide-Leg Denim",
    category: 'Jeans',
    price: 1500,
    discountPrice: 1500,
    rating: 5.0,
    reviewCount: 42,
    isNew: true,
    isBestSeller: true,
    images: [
      '/src/assets/images/washed_charcoal_jeans_1786382048713.jpg',
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=800&auto=format&fit=crop'
    ],
    sizes: ['30', '32', '34', '36', '38'],
    colors: [
      { name: 'Washed Charcoal Black', hex: '#2C2C2E' },
      { name: 'Vintage Washed Gray', hex: '#4A4A4D' }
    ],
    description: "Men's premium washed charcoal relaxed wide-leg denim jeans. Heavyweight cotton weave with subtle whiskering and vintage fade finish for street-ready elegance.",
    fabricDetails: '100% Heavyweight Vintage Denim Cotton',
    careInstructions: 'Wash cold inside out. Tumble dry low or line dry.',
    inStock: true,
    tags: ['Jeans', 'Men', 'New Arrivals', 'Best Sellers']
  }
];

export const REVIEWS_DATA: Review[] = [
  {
    id: 'rev-1',
    userName: 'Vikramaditya S. R.',
    rating: 5,
    comment: 'The Royal Heritage Sherwani was the showstopper at my brother’s wedding. The zardozi work and fabric weight felt like genuine royalty. Unmatched quality from Ashoka Garments!',
    date: 'August 2, 2026',
    verifiedPurchase: true,
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop'
  },
  {
    id: 'rev-2',
    userName: 'Ananya Deshmukh',
    rating: 5,
    comment: 'Ordered the Banarasi Silk Saree for Diwali. The gold luster and rich border were breathtaking. Shipping was lightning fast to Mumbai!',
    date: 'July 28, 2026',
    verifiedPurchase: true,
    userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop'
  },
  {
    id: 'rev-3',
    userName: 'Rohan Mehta',
    rating: 5,
    comment: 'The Bespoke Double Breasted suit fits like a bespoke Savile Row masterpiece right out of the box. Extremely impressed by the stitching accuracy.',
    date: 'July 15, 2026',
    verifiedPurchase: true,
    userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop'
  }
];

export const CURRENCIES = [
  { code: 'INR', symbol: '₹', rate: 1 },
  { code: 'USD', symbol: '$', rate: 0.012 },
  { code: 'EUR', symbol: '€', rate: 0.011 },
  { code: 'GBP', symbol: '£', rate: 0.0094 }
] as const;
