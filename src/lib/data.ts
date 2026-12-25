import type { Product, Category } from '@/types';

export const categories: Category[] = [
  {
    id: 'cat-1',
    name: 'Electronics',
    slug: 'electronics',
    description: 'Latest gadgets and electronic devices',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800&q=80',
    productCount: 45,
    subcategories: [
      { id: 'sub-1', name: 'Smartphones', slug: 'smartphones', productCount: 12 },
      { id: 'sub-2', name: 'Laptops', slug: 'laptops', productCount: 15 },
      { id: 'sub-3', name: 'Headphones', slug: 'headphones', productCount: 8 },
      { id: 'sub-4', name: 'Cameras', slug: 'cameras', productCount: 5 },
      { id: 'sub-5', name: 'Smart Home', slug: 'smart-home', productCount: 5 },
    ],
  },
  {
    id: 'cat-2',
    name: 'Fashion',
    slug: 'fashion',
    description: 'Trendy clothing and accessories',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80',
    productCount: 62,
    subcategories: [
      { id: 'sub-6', name: 'Men\'s Clothing', slug: 'mens-clothing', productCount: 20 },
      { id: 'sub-7', name: 'Women\'s Clothing', slug: 'womens-clothing', productCount: 25 },
      { id: 'sub-8', name: 'Shoes', slug: 'shoes', productCount: 10 },
      { id: 'sub-9', name: 'Accessories', slug: 'accessories', productCount: 7 },
    ],
  },
  {
    id: 'cat-3',
    name: 'Home & Garden',
    slug: 'home-garden',
    description: 'Furniture, decor, and garden essentials',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
    productCount: 38,
    subcategories: [
      { id: 'sub-10', name: 'Furniture', slug: 'furniture', productCount: 15 },
      { id: 'sub-11', name: 'Decor', slug: 'decor', productCount: 12 },
      { id: 'sub-12', name: 'Kitchen', slug: 'kitchen', productCount: 8 },
      { id: 'sub-13', name: 'Garden', slug: 'garden', productCount: 3 },
    ],
  },
  {
    id: 'cat-4',
    name: 'Sports & Outdoors',
    slug: 'sports-outdoors',
    description: 'Equipment for active lifestyle',
    image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=800&q=80',
    productCount: 29,
    subcategories: [
      { id: 'sub-14', name: 'Fitness', slug: 'fitness', productCount: 10 },
      { id: 'sub-15', name: 'Outdoor', slug: 'outdoor', productCount: 8 },
      { id: 'sub-16', name: 'Cycling', slug: 'cycling', productCount: 6 },
      { id: 'sub-17', name: 'Water Sports', slug: 'water-sports', productCount: 5 },
    ],
  },
  {
    id: 'cat-5',
    name: 'Beauty & Health',
    slug: 'beauty-health',
    description: 'Skincare, makeup, and wellness products',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80',
    productCount: 34,
    subcategories: [
      { id: 'sub-18', name: 'Skincare', slug: 'skincare', productCount: 12 },
      { id: 'sub-19', name: 'Makeup', slug: 'makeup', productCount: 10 },
      { id: 'sub-20', name: 'Hair Care', slug: 'hair-care', productCount: 7 },
      { id: 'sub-21', name: 'Wellness', slug: 'wellness', productCount: 5 },
    ],
  },
  {
    id: 'cat-6',
    name: 'Books & Media',
    slug: 'books-media',
    description: 'Books, movies, music, and games',
    image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=800&q=80',
    productCount: 21,
    subcategories: [
      { id: 'sub-22', name: 'Fiction', slug: 'fiction', productCount: 8 },
      { id: 'sub-23', name: 'Non-Fiction', slug: 'non-fiction', productCount: 7 },
      { id: 'sub-24', name: 'Movies & TV', slug: 'movies-tv', productCount: 3 },
      { id: 'sub-25', name: 'Video Games', slug: 'video-games', productCount: 3 },
    ],
  },
];

export const products: Product[] = [
  {
    id: 'prod-1',
    slug: 'premium-wireless-headphones',
    name: 'Premium Wireless Noise-Canceling Headphones',
    description: 'Experience immersive sound with industry-leading noise cancellation. These premium headphones feature 30-hour battery life, multipoint Bluetooth connectivity, and adaptive sound control that adjusts to your environment. Perfect for travel, work, or pure music enjoyment.',
    shortDescription: 'Industry-leading noise cancellation with 30-hour battery',
    price: 349.99,
    compareAtPrice: 399.99,
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&q=80',
    ],
    category: 'electronics',
    subcategory: 'headphones',
    tags: ['wireless', 'noise-canceling', 'premium', 'bluetooth', 'travel'],
    features: [
      'Industry-leading noise cancellation',
      '30-hour battery life with quick charge',
      'Multipoint Bluetooth 5.2 connectivity',
      'Adaptive sound control',
      'Touch controls & voice assistant',
      'Premium carrying case included',
    ],
    specifications: {
      'Driver Size': '40mm',
      'Frequency Response': '4Hz-40kHz',
      'Battery Life': '30 hours (NC on)',
      'Charge Time': '3 hours (10 min = 5 hours)',
      'Bluetooth Version': '5.2',
      'Weight': '254g',
      'Supported Codecs': 'LDAC, AAC, SBC',
    },
    inStock: true,
    stockCount: 42,
    rating: 4.8,
    reviewCount: 2847,
    isNew: true,
    isFeatured: true,
    isOnSale: true,
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-03-20T14:30:00Z',
  },
  {
    id: 'prod-2',
    slug: 'ultrabook-pro-14',
    name: 'UltraBook Pro 14" - M3 Chip, 16GB RAM, 512GB SSD',
    description: 'The ultimate portable powerhouse. Featuring the latest M3 chip with 8-core CPU and 10-core GPU, this 14-inch laptop delivers exceptional performance in an incredibly thin and light design. Perfect for creative professionals, developers, and power users.',
    shortDescription: 'M3 chip, 14" Retina display, all-day battery',
    price: 1599.00,
    compareAtPrice: 1799.00,
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80',
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&q=80',
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=80',
    ],
    category: 'electronics',
    subcategory: 'laptops',
    tags: ['laptop', 'm3-chip', 'ultrabook', 'creative', 'portable'],
    features: [
      'M3 chip with 8-core CPU, 10-core GPU',
      '14.2" Liquid Retina XDR display',
      '16GB unified memory, 512GB SSD',
      'Up to 22 hours battery life',
      'Three Thunderbolt 4 ports, HDMI, SDXC',
      '1080p FaceTime HD camera',
      'Six-speaker sound system with Spatial Audio',
    ],
    specifications: {
      'Processor': 'Apple M3 (8-core CPU, 10-core GPU)',
      'Memory': '16GB Unified Memory',
      'Storage': '512GB SSD',
      'Display': '14.2" Liquid Retina XDR (3024x1964)',
      'Battery': '70Wh, up to 22 hours',
      'Ports': '3x Thunderbolt 4, HDMI, SDXC, MagSafe 3',
      'Weight': '1.55 kg (3.4 lbs)',
      'OS': 'macOS Sonoma',
    },
    inStock: true,
    stockCount: 18,
    rating: 4.9,
    reviewCount: 1523,
    isNew: true,
    isFeatured: true,
    isOnSale: true,
    createdAt: '2024-02-01T10:00:00Z',
    updatedAt: '2024-03-22T10:15:00Z',
  },
  {
    id: 'prod-3',
    slug: 'smartphone-x-pro-max',
    name: 'Smartphone X Pro Max 256GB - Titanium Blue',
    description: 'The most advanced smartphone yet. Featuring a 6.7" ProMotion XDR display, A18 Pro chip, and a revolutionary triple-camera system with 48MP main sensor. Titanium design makes it lighter and stronger than ever.',
    shortDescription: 'A18 Pro chip, 48MP camera, Titanium design',
    price: 1199.00,
    compareAtPrice: 1299.00,
    images: [
      'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&q=80',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80',
      'https://images.unsplash.com/photo-1585060544858-418c7e5e8b8c?w=800&q=80',
    ],
    category: 'electronics',
    subcategory: 'smartphones',
    tags: ['smartphone', '5g', 'pro-camera', 'titanium', 'flagship'],
    features: [
      'A18 Pro chip with 6-core CPU, 6-core GPU',
      '6.7" Super Retina XDR ProMotion display',
      '48MP Main + 12MP Ultra Wide + 12MP Telephoto',
      '5x optical zoom, 15x digital zoom',
      'Titanium design with Ceramic Shield',
      'USB-C with USB 3 speeds',
      'Up to 29 hours video playback',
    ],
    specifications: {
      'Display': '6.7" Super Retina XDR (2796x1290)',
      'Processor': 'A18 Pro',
      'Storage': '256GB',
      'Rear Cameras': '48MP + 12MP + 12MP',
      'Front Camera': '12MP TrueDepth',
      'Battery': 'Up to 29 hours video',
      'Water Resistance': 'IP68 (6m for 30 min)',
      'Colors': 'Titanium Blue, Black, White, Natural',
    },
    inStock: true,
    stockCount: 56,
    rating: 4.7,
    reviewCount: 3421,
    isNew: true,
    isFeatured: true,
    isOnSale: true,
    createdAt: '2024-01-20T10:00:00Z',
    updatedAt: '2024-03-18T09:00:00Z',
  },
  {
    id: 'prod-4',
    slug: 'minimalist-leather-backpack',
    name: 'Minimalist Leather Backpack - Heritage Brown',
    description: 'Handcrafted from full-grain vegetable-tanned leather, this minimalist backpack ages beautifully over time. Features a padded laptop compartment, multiple organization pockets, and comfortable ergonomic straps.',
    shortDescription: 'Full-grain leather, 15" laptop compartment, lifetime warranty',
    price: 289.00,
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80',
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80',
      'https://images.unsplash.com/photo-1581605405669-fcdf81165afa?w=800&q=80',
    ],
    category: 'fashion',
    subcategory: 'accessories',
    tags: ['leather', 'backpack', 'minimalist', 'handcrafted', 'laptop-bag'],
    features: [
      'Full-grain vegetable-tanned leather',
      'Padded 15" laptop compartment',
      'Internal organization pockets',
      'External quick-access pocket',
      'Ergonomic padded straps',
      'Lifetime warranty',
      'Develops unique patina over time',
    ],
    specifications: {
      'Material': 'Full-grain vegetable-tanned leather',
      'Dimensions': '30 x 42 x 15 cm (11.8 x 16.5 x 5.9 in)',
      'Weight': '1.2 kg (2.6 lbs)',
      'Laptop Fit': 'Up to 15.6"',
      'Capacity': '18L',
      'Straps': 'Adjustable padded shoulder straps',
      'Closure': 'Magnetic snap + drawstring',
      'Origin': 'Handcrafted in Italy',
    },
    inStock: true,
    stockCount: 23,
    rating: 4.9,
    reviewCount: 892,
    isNew: false,
    isFeatured: true,
    isOnSale: false,
    createdAt: '2023-11-10T10:00:00Z',
    updatedAt: '2024-03-15T16:45:00Z',
  },
  {
    id: 'prod-5',
    slug: 'organic-cotton-oversized-hoodie',
    name: 'Organic Cotton Oversized Hoodie - Sage Green',
    description: 'Premium heavyweight organic cotton hoodie with a relaxed, oversized fit. Double-stitched construction, brushed interior for exceptional softness, and subtle embroidered logo. Made responsibly in Portugal.',
    shortDescription: 'GOTS certified organic cotton, heavyweight 450gsm, made in Portugal',
    price: 129.00,
    compareAtPrice: 159.00,
    images: [
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80',
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80',
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80',
    ],
    category: 'fashion',
    subcategory: 'mens-clothing',
    tags: ['organic-cotton', 'oversized', 'hoodie', 'sustainable', 'heavyweight'],
    features: [
      '100% GOTS certified organic cotton',
      'Heavyweight 450gsm brushed fleece',
      'Oversized relaxed fit',
      'Double-stitched seams',
      'Embroidered chest logo',
      'Kangaroo pocket',
      'Pre-shrunk & garment washed',
    ],
    specifications: {
      'Material': '100% Organic Cotton (GOTS Certified)',
      'Weight': '450gsm',
      'Fit': 'Oversized',
      'Care': 'Machine wash cold, tumble dry low',
      'Origin': 'Made in Portugal',
      'Certifications': 'GOTS, OEKO-TEX Standard 100',
      'Sizes': 'XS, S, M, L, XL, XXL',
    },
    inStock: true,
    stockCount: 67,
    rating: 4.8,
    reviewCount: 1234,
    isNew: true,
    isFeatured: false,
    isOnSale: true,
    createdAt: '2024-02-15T10:00:00Z',
    updatedAt: '2024-03-20T11:20:00Z',
  },
  {
    id: 'prod-6',
    slug: 'mid-century-modern-sofa',
    name: 'Mid-Century Modern 3-Seater Sofa - Walnut & Bouclé',
    description: 'Iconic mid-century design meets modern comfort. Solid walnut frame with premium bouclé upholstery. High-resilience foam cushions with feather wrap. A timeless centerpiece for any living space.',
    shortDescription: 'Solid walnut frame, bouclé fabric, feather-wrapped cushions',
    price: 2499.00,
    images: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
      'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80',
    ],
    category: 'home-garden',
    subcategory: 'furniture',
    tags: ['sofa', 'mid-century', 'walnut', 'boucle', 'furniture'],
    features: [
      'Solid American walnut frame',
      'Premium bouclé upholstery (polyester/acrylic)',
      'High-resilience foam with feather wrap',
      'Sinuous spring suspension',
      'Removable cushion covers',
      'Non-marking floor glides',
      'Ships fully assembled',
    ],
    specifications: {
      'Frame': 'Solid American Walnut',
      'Upholstery': 'Bouclé (65% Polyester, 35% Acrylic)',
      'Cushion Fill': 'HR Foam + Feather Wrap',
      'Dimensions': '210 x 85 x 75 cm (82.7 x 33.5 x 29.5 in)',
      'Seat Depth': '58 cm (22.8 in)',
      'Seat Height': '43 cm (16.9 in)',
      'Weight': '68 kg (150 lbs)',
      'Capacity': '3 adults',
      'Warranty': '10-year frame, 5-year cushions',
    },
    inStock: true,
    stockCount: 7,
    rating: 4.9,
    reviewCount: 234,
    isNew: false,
    isFeatured: true,
    isOnSale: false,
    createdAt: '2023-09-01T10:00:00Z',
    updatedAt: '2024-03-10T14:00:00Z',
  },
  {
    id: 'prod-7',
    slug: 'ceramic-planter-set',
    name: 'Set of 3 Ceramic Planters with Drainage - Matte White',
    description: 'Elegant matte white ceramic planters with matching saucers. Each planter features a drainage hole and raised feet for optimal plant health. Perfect for succulents, herbs, or small houseplants.',
    shortDescription: 'Matte ceramic, drainage holes, includes saucers, set of 3',
    price: 68.00,
    compareAtPrice: 89.00,
    images: [
      'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800&q=80',
      'https://images.unsplash.com/photo-1416877592897-528582542b91?w=800&q=80',
      'https://images.unsplash.com/photo-1593691509543-1076d6f9b2e2?w=800&q=80',
    ],
    category: 'home-garden',
    subcategory: 'decor',
    tags: ['planters', 'ceramic', 'plants', 'home-decor', 'set'],
    features: [
      'High-fired matte ceramic',
      'Drainage hole with saucer included',
      'Raised feet for airflow',
      'Set of 3 sizes (6", 8", 10")',
      'Frost-resistant for outdoor use',
      'Neutral matte white finish',
    ],
    specifications: {
      'Material': 'High-fired ceramic',
      'Finish': 'Matte white glaze',
      'Sizes': '6", 8", 10" diameter',
      'Includes': '3 planters + 3 saucers',
      'Drainage': 'Yes, with matching saucers',
      'Indoor/Outdoor': 'Both (frost resistant)',
      'Weight': '4.2 kg (9.3 lbs) total',
    },
    inStock: true,
    stockCount: 89,
    rating: 4.7,
    reviewCount: 567,
    isNew: false,
    isFeatured: false,
    isOnSale: true,
    createdAt: '2023-10-15T10:00:00Z',
    updatedAt: '2024-03-12T09:30:00Z',
  },
  {
    id: 'prod-8',
    slug: 'adjustable-dumbbell-set',
    name: 'Adjustable Dumbbell Set - 5-52.5 lbs (Pair)',
    description: 'Space-saving adjustable dumbbells replace 15 pairs of weights. Quick-turn dial selects weight in 2.5 lb increments. Durable construction with metal plates and ergonomic handle. Includes storage trays.',
    shortDescription: 'Replaces 15 pairs, 2.5lb increments, includes trays',
    price: 429.00,
    images: [
      'https://images.unsplash.com/photo-1584735935682-2f2b69d39687?w=800&q=80',
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
      'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80',
    ],
    category: 'sports-outdoors',
    subcategory: 'fitness',
    tags: ['dumbbells', 'adjustable', 'home-gym', 'strength-training', 'space-saving'],
    features: [
      'Adjustable 5-52.5 lbs per dumbbell',
      '2.5 lb increments up to 25 lbs',
      'Replaces 15 pairs of dumbbells',
      'Quick-turn selection dial',
      'Metal weight plates',
      'Ergonomic knurled handle',
      'Includes 2 storage trays',
    ],
    specifications: {
      'Weight Range': '5-52.5 lbs (2.5-24 kg) each',
      'Increments': '2.5 lbs (1.1 kg)',
      'Materials': 'Metal plates, nylon casing, steel handle',
      'Dimensions': '16.5 x 8 x 9 in (each)',
      'Includes': '2 dumbbells + 2 storage trays',
      'Warranty': '3 years',
      'Replaces': '15 pairs of traditional dumbbells',
    },
    inStock: true,
    stockCount: 31,
    rating: 4.8,
    reviewCount: 1876,
    isNew: false,
    isFeatured: true,
    isOnSale: false,
    createdAt: '2023-08-20T10:00:00Z',
    updatedAt: '2024-03-05T12:00:00Z',
  },
  {
    id: 'prod-9',
    slug: 'vitamin-c-serum',
    name: 'Vitamin C Brightening Serum 30ml',
    description: 'Clinical-strength 20% Vitamin C (L-Ascorbic Acid) with 1% Vitamin E and Ferulic Acid. Brightens dark spots, boosts collagen, and protects against environmental damage. Airless pump preserves potency.',
    shortDescription: '20% L-Ascorbic Acid, 1% Vitamin E, Ferulic Acid, airless pump',
    price: 58.00,
    compareAtPrice: 72.00,
    images: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80',
      'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800&q=80',
      'https://images.unsplash.com/photo-1571781926291-c477ef3f7b3a?w=800&q=80',
    ],
    category: 'beauty-health',
    subcategory: 'skincare',
    tags: ['vitamin-c', 'serum', 'brightening', 'anti-aging', 'skincare'],
    features: [
      '20% L-Ascorbic Acid (Vitamin C)',
      '1% Vitamin E + 0.5% Ferulic Acid',
      'Airless pump preserves stability',
      'Fragrance-free, paraben-free',
      'Suitable for all skin types',
      'Dermatologist tested',
      'Visible results in 4 weeks',
    ],
    specifications: {
      'Key Ingredients': '20% L-Ascorbic Acid, 1% Vitamin E, 0.5% Ferulic Acid',
      'Volume': '30ml (1 fl oz)',
      'Packaging': 'Airless pump bottle',
      'Skin Types': 'All (patch test recommended)',
      'Usage': 'AM after cleansing, before moisturizer',
      'Shelf Life': '12 months after opening',
      'pH': '2.8-3.2',
      'Cruelty Free': 'Yes',
    },
    inStock: true,
    stockCount: 156,
    rating: 4.6,
    reviewCount: 2341,
    isNew: false,
    isFeatured: false,
    isOnSale: true,
    createdAt: '2023-07-10T10:00:00Z',
    updatedAt: '2024-03-18T15:45:00Z',
  },
  {
    id: 'prod-10',
    slug: 'mechanical-keyboard-pro',
    name: 'Mechanical Keyboard Pro - Hot-Swappable, RGB, Aluminum',
    description: 'Premium 75% layout mechanical keyboard with hot-swappable sockets, gasket mount, and per-key RGB. Aluminum case with acoustic foam. Supports QMK/VIA for full customization. Includes premium PBT keycaps.',
    shortDescription: '75% layout, hot-swappable, gasket mount, aluminum case, QMK/VIA',
    price: 199.00,
    images: [
      'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=800&q=80',
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&q=80',
      'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=800&q=80',
    ],
    category: 'electronics',
    subcategory: 'accessories',
    tags: ['mechanical-keyboard', 'hot-swappable', 'rgb', 'gasket-mount', 'qmk', 'via'],
    features: [
      '75% layout (82 keys)',
      'Hot-swappable PCB (3-pin & 5-pin)',
      'Gasket mount with PORON foam',
      'CNC aluminum case',
      'Per-key south-facing RGB',
      'QMK/VIA support',
      'PBT doubleshot keycaps (Cherry profile)',
      'USB-C, 2.4GHz, Bluetooth 5.1',
      '4000mAh battery',
    ],
    specifications: {
      'Layout': '75% (82 keys)',
      'Mount Style': 'Gasket mount',
      'Case': 'CNC Aluminum',
      'PCB': 'Hot-swappable (3/5 pin)',
      'Switches': 'Not included (supports MX-style)',
      'Keycaps': 'PBT Doubleshot, Cherry profile',
      'Connectivity': 'USB-C, 2.4GHz, Bluetooth 5.1',
      'Battery': '4000mAh',
      'Firmware': 'QMK/VIA',
      'Weight': '1.8 kg (4 lbs)',
      'Dimensions': '320 x 140 x 22 mm',
    },
    inStock: true,
    stockCount: 24,
    rating: 4.9,
    reviewCount: 789,
    isNew: true,
    isFeatured: true,
    isOnSale: false,
    createdAt: '2024-03-01T10:00:00Z',
    updatedAt: '2024-03-22T11:00:00Z',
  },
  {
    id: 'prod-11',
    slug: 'premium-yoga-mat',
    name: 'Premium Natural Rubber Yoga Mat - 5mm',
    description: 'Eco-friendly natural rubber yoga mat with superior grip and cushioning. Laser-etched alignment guides. Free from PVC, latex, and harmful chemicals. Includes carrying strap.',
    shortDescription: 'Natural rubber, 5mm, alignment guides, eco-friendly, non-slip',
    price: 98.00,
    compareAtPrice: 128.00,
    images: [
      'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&q=80',
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80',
      'https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?w=800&q=80',
    ],
    category: 'sports-outdoors',
    subcategory: 'fitness',
    tags: ['yoga-mat', 'natural-rubber', 'eco-friendly', 'alignment-guides', 'non-slip'],
    features: [
      '100% natural tree rubber',
      '5mm optimal cushioning',
      'Laser-etched alignment guides',
      'Superior wet/dry grip',
      'PVC-free, latex-free, non-toxic',
      'Biodegradable',
      'Includes carrying strap',
      'Lifetime warranty',
    ],
    specifications: {
      'Material': 'Natural tree rubber',
      'Thickness': '5mm',
      'Dimensions': '183 x 68 cm (72 x 26.8 in)',
      'Weight': '2.6 kg (5.7 lbs)',
      'Alignment': 'Laser-etched guides',
      'Certifications': 'OEKO-TEX, REACH compliant',
      'Warranty': 'Lifetime',
    },
    inStock: true,
    stockCount: 92,
    rating: 4.8,
    reviewCount: 1123,
    isNew: false,
    isFeatured: false,
    isOnSale: true,
    createdAt: '2023-06-15T10:00:00Z',
    updatedAt: '2024-03-14T10:30:00Z',
  },
  {
    id: 'prod-12',
    slug: 'artisan-coffee-beans',
    name: 'Artisan Single-Origin Coffee Beans - Ethiopia Yirgacheffe 340g',
    description: 'Exceptional single-origin coffee from the Yirgacheffe region. Washed process with bright citrus notes, floral aroma, and tea-like body. Roasted in small batches weekly. Specialty grade 87+.',
    shortDescription: 'Single-origin Ethiopia, washed process, citrus & floral notes, specialty grade',
    price: 24.00,
    images: [
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80',
      'https://images.unsplash.com/photo-1447933601403-0c6688de56d7?w=800&q=80',
      'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&q=80',
    ],
    category: 'home-garden',
    subcategory: 'kitchen',
    tags: ['coffee', 'single-origin', 'ethiopia', 'specialty', 'artisan', 'beans'],
    features: [
      'Single-origin: Ethiopia Yirgacheffe',
      'Washed process',
      'Tasting notes: Lemon, Jasmine, Bergamot',
      'Specialty grade 87+',
      'Small batch roasted weekly',
      'Roasted to order',
      '340g (12oz) resealable bag',
      'Best within 30 days of roast',
    ],
    specifications: {
      'Origin': 'Yirgacheffe, Ethiopia',
      'Process': 'Washed',
      'Variety': 'Heirloom',
      'Altitude': '1,900-2,200m',
      'Roast Level': 'Light-Medium',
      'SCA Score': '87.5',
      'Weight': '340g (12oz)',
      'Bag': 'Resealable with degassing valve',
      'Roast Date': 'Printed on bag',
    },
    inStock: true,
    stockCount: 145,
    rating: 4.9,
    reviewCount: 678,
    isNew: false,
    isFeatured: false,
    isOnSale: false,
    createdAt: '2023-11-20T10:00:00Z',
    updatedAt: '2024-03-19T08:00:00Z',
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter(p => p.category === categorySlug || p.subcategory === categorySlug);
}

export function getFeaturedProducts(limit = 8): Product[] {
  return products.filter(p => p.isFeatured).slice(0, limit);
}

export function getNewProducts(limit = 8): Product[] {
  return products.filter(p => p.isNew).slice(0, limit);
}

export function getOnSaleProducts(limit = 8): Product[] {
  return products.filter(p => p.isOnSale).slice(0, limit);
}

export function getRelatedProducts(productId: string, limit = 4): Product[] {
  const product = products.find(p => p.id === productId);
  if (!product) return [];
  return products
    .filter(p => p.id !== productId && (p.category === product.category || p.subcategory === product.subcategory))
    .slice(0, limit);
}

export function searchProducts(query: string): Product[] {
  const lowerQuery = query.toLowerCase();
  return products.filter(p =>
    p.name.toLowerCase().includes(lowerQuery) ||
    p.description.toLowerCase().includes(lowerQuery) ||
    p.tags.some(t => t.toLowerCase().includes(lowerQuery)) ||
    p.category.toLowerCase().includes(lowerQuery)
  );
}

export function filterProducts(
  products: Product[],
  filters: {
    categories?: string[];
    priceRange?: [number, number];
    rating?: number;
    tags?: string[];
    inStock?: boolean;
    onSale?: boolean;
    sortBy?: 'relevance' | 'price_asc' | 'price_desc' | 'newest' | 'rating' | 'popularity';
  }
): Product[] {
  let filtered = [...products];

  if (filters.categories && filters.categories.length > 0) {
    filtered = filtered.filter(p => filters.categories!.includes(p.category) || (p.subcategory && filters.categories!.includes(p.subcategory)));
  }

  if (filters.priceRange) {
    const [min, max] = filters.priceRange;
    filtered = filtered.filter(p => p.price >= min && p.price <= max);
  }

  if (filters.rating && filters.rating > 0) {
    filtered = filtered.filter(p => p.rating >= filters.rating!);
  }

  if (filters.tags && filters.tags.length > 0) {
    filtered = filtered.filter(p => filters.tags!.some(t => p.tags.includes(t)));
  }

  if (filters.inStock) {
    filtered = filtered.filter(p => p.inStock);
  }

  if (filters.onSale) {
    filtered = filtered.filter(p => p.isOnSale);
  }

  // Sort
  switch (filters.sortBy) {
    case 'price_asc':
      filtered.sort((a, b) => a.price - b.price);
      break;
    case 'price_desc':
      filtered.sort((a, b) => b.price - a.price);
      break;
    case 'newest':
      filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      break;
    case 'rating':
      filtered.sort((a, b) => b.rating - a.rating);
      break;
    case 'popularity':
      filtered.sort((a, b) => b.reviewCount - a.reviewCount);
      break;
    default:
      // relevance - keep original order
      break;
  }

  return filtered;
}