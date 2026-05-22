import { Outfit } from './types';

export const SAMPLE_OUTFITS: Outfit[] = [
  // Tops (Women)
  {
    id: 'top-1',
    title: 'Minimalist Ivory Knit Top',
    category: 'Tops',
    image_url: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=600',
    tags: ['Minimalist', 'Summer', 'Knit', 'Casual'],
    gender: 'Women',
    brand: 'Studio M',
    description: 'A finely stitched ribbed ivory top made from 100% organic cotton, featuring a seamless crew neck.'
  },
  {
    id: 'top-2',
    title: 'Classic Noir Silk Blouse',
    category: 'Tops',
    image_url: 'https://images.unsplash.com/photo-1548624149-f5504092455a?auto=format&fit=crop&q=80&w=600',
    tags: ['Classic', 'Elegant', 'Silk', 'Formal'],
    gender: 'Women',
    brand: 'Atelier Noir',
    description: 'Premium heavy silk crepe blouse with delicate mother-of-pearl buttons and draped long sleeves.'
  },
  {
    id: 'top-3',
    title: 'Sage Green Cropped Blazer',
    category: 'Tops',
    image_url: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=600',
    tags: ['Tailored', 'Contemporary', 'Sage', 'Smart-Casual'],
    gender: 'Women',
    brand: 'Linear Paris',
    description: 'Cropped, structural double-breasted linen blazer in neutral sage green, ideal for smart-casual wear.'
  },

  // Bottoms (Women)
  {
    id: 'bot-1',
    title: 'Tailored Cream Wide-Leg Trousers',
    category: 'Bottoms',
    image_url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=600',
    tags: ['Tailored', 'Warm', 'Wide-Leg', 'Sophisticated'],
    gender: 'Women',
    brand: 'Maison Linen',
    description: 'High-waisted pleated wide-leg trousers crafted in lightweight Italian linen blend with clean invisible zipper.'
  },
  {
    id: 'bot-2',
    title: 'Raw Edge Denim Maxi Skirt',
    category: 'Bottoms',
    image_url: 'https://images.unsplash.com/photo-1618244972963-dbee1a7edc95?auto=format&fit=crop&q=80&w=600',
    tags: ['Denim', 'Streetwear', 'Raw-Edge', 'Trendy'],
    gender: 'Women',
    brand: 'Indigo Indigo',
    description: 'Structured midweight denim skirt featuring an elegant high front-split and vintage faded wash.'
  },

  // Dresses (Women)
  {
    id: 'dress-1',
    title: 'Terracotta Linen Wrap Dress',
    category: 'Dresses',
    image_url: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=600',
    tags: ['Bohemian', 'Wrap', 'Linen', 'Summer'],
    gender: 'Women',
    brand: 'Sienna & Co.',
    description: 'Breathable utility-style wrap dress in rich terracotta, with soft tie belt and tailored pockets.'
  },
  {
    id: 'dress-2',
    title: 'Midnight Velvet Cocktail Slip',
    category: 'Dresses',
    image_url: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&q=80&w=600',
    tags: ['Cocktail', 'Velvet', 'Midnight', 'Minimalist'],
    gender: 'Women',
    brand: 'Atelier Luxe',
    description: 'Lustrous deep blue velvet slip dress with adjustable spaghetti straps and thigh-high side slit.'
  },

  // Tops (Men)
  {
    id: 'top-m1',
    title: 'Overboard Sand Linen Shirt',
    category: 'Tops',
    image_url: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&q=80&w=600',
    tags: ['Linen', 'Summer', 'Relaxed', 'Sand'],
    gender: 'Men',
    brand: 'Acre Studio',
    description: 'Breathable linen-cotton blended shirt in warm sand, styled with relaxed grandad collar.'
  },
  {
    id: 'top-m2',
    title: 'Heavyweight Charcoal Hoodie',
    category: 'Tops',
    image_url: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=600',
    tags: ['Streetwear', 'Heavyweight', 'Comfort', 'Charcoal'],
    gender: 'Men',
    brand: 'Acre Studio',
    description: '450GSM loopback cotton boxy hoodie with dropped shoulders and double-lined hood.'
  },

  // Bottoms (Men)
  {
    id: 'bot-m1',
    title: 'Pleated Truffle Chinos',
    category: 'Bottoms',
    image_url: 'https://images.unsplash.com/photo-1479064555552-3ef4979f8908?auto=format&fit=crop&q=80&w=600',
    tags: ['Tapered', 'Chino', 'Pleated', 'Versatile'],
    gender: 'Men',
    brand: 'Linear Paris',
    description: 'Slightly tapered pants crafted in durable heavyweight twill, detailing single elegant front pleats.'
  },

  // Shoes
  {
    id: 'shoe-1',
    title: 'Modernist Tubular Leather Boot',
    category: 'Shoes',
    image_url: 'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&q=80&w=600',
    tags: ['Leather', 'Chunky', 'Minimalist', 'Avant-Garde'],
    gender: 'Unisex',
    brand: 'Vertex',
    description: 'Buttery-soft full grain sheepskin leather boots resting on a structural lightweight composite sole.'
  },
  {
    id: 'shoe-2',
    title: 'Minimal Retro Court Sneakers',
    category: 'Shoes',
    image_url: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=600',
    tags: ['Retro', 'Sneaker', 'Leather', 'Off-White'],
    gender: 'Unisex',
    brand: 'Standard Goods',
    description: 'Creamy calfskin leather sneakers with custom gum rubber cupsole and vintage micro-perforations.'
  },

  // Accessories
  {
    id: 'acc-1',
    title: 'Asymmetrical Silver Ear Cuff',
    category: 'Accessories',
    image_url: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=600',
    tags: ['Silver', 'Sculptural', 'Minimalist', 'Statement'],
    gender: 'Unisex',
    brand: 'Vary Jewels',
    description: 'Glossy hand-polished 925 sterling silver ear cuffs engineered to stay secured comfortably.'
  },
  {
    id: 'acc-2',
    title: 'Trapeze Leather Shoulder Bag',
    category: 'Accessories',
    image_url: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=600',
    tags: ['Leather', 'Trapeze', 'Sleek', 'Tan'],
    gender: 'Women',
    brand: 'Vary Jewels',
    description: 'Structured vegetable-tanned shoulder bag featuring clean trapeze lines and custom brushed brass hardware.'
  }
];

// Aesthetic mock model templates (before / after pictures for model display)
export const EXAMPLE_TRY_ON_PREVIEWS = [
  {
    id: 'preview-1',
    user_image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600',
    clothing_image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=600',
    result_image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=600',
    title: 'Minimalist Knit',
    category: 'Tops'
  },
  {
    id: 'preview-2',
    user_image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600',
    clothing_image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&q=80&w=600',
    result_image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=600',
    title: 'Overboard Sand Linen',
    category: 'Tops'
  },
  {
    id: 'preview-3',
    user_image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=600',
    clothing_image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=600',
    result_image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=600',
    title: 'Linen Wrap Dress',
    category: 'Dresses'
  }
];

// Real-looking virtual try-on outcomes for sandbox mock try-ons
export const MOCK_AI_TRYON_RESULTS = {
  'top-1': 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=600', // Women knit
  'top-2': 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600', // Women noir slip
  'top-3': 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=600', // Women blazer
  'dress-1': 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=600',
  'dress-2': 'https://images.unsplash.com/photo-1496440737103-cd596325d314?auto=format&fit=crop&q=80&w=600',
  'top-m1': 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=600', // Linen shirt
  'top-m2': 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=600', // Hoodie man
  'default-w': 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600',
  'default-m': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600',
};

export const AI_STYLIZED_RECOMMENDATIONS = [
  {
    id: 'rec-1',
    outfitIds: ['top-1', 'bot-1'],
    styleNote: 'A tonal ivory look captures supreme modern minimalism. Roll up the knit fabric softly over wide-leg linen pants.'
  },
  {
    id: 'rec-2',
    outfitIds: ['top-2', 'bot-2'],
    styleNote: 'A high-contrast luxury streetwear outfit pairing raw selvage with shiny silk crepe elements.'
  },
  {
    id: 'rec-3',
    outfitIds: ['top-m1', 'bot-m1'],
    styleNote: 'A warm Mediterranean summer silhouette matching relaxed sand linen and pleated truffle chinos.'
  }
];
