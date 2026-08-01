export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  images: string[];
  description: string;
  details: string[];
  materials: string[];
  leadTime: string;
  customizable: boolean;
  badge?: string;
  featured?: boolean;
};

export const products: Product[] = [
  {
    id: 'agaseke-basket',
    name: 'Agaseke Woven Basket',
    category: 'Baskets',
    price: 85,
    image: 'https://images.pexels.com/photos/13833733/pexels-photo-13833733.jpeg?auto=compress&cs=tinysrgb&h=900&w=600',
    images: [
      'https://images.pexels.com/photos/13833733/pexels-photo-13833733.jpeg?auto=compress&cs=tinysrgb&h=900&w=600',
      'https://images.pexels.com/photos/38483282/pexels-photo-38483282.jpeg?auto=compress&cs=tinysrgb&h=900&w=600',
      'https://images.pexels.com/photos/30126886/pexels-photo-30126886.jpeg?auto=compress&cs=tinysrgb&h=900&w=600',
    ],
    description:
      'Handwoven from natural sisal and sweetgrass by master weavers in Kigali, the Agaseke basket is a symbol of Rwandan craftsmanship and goodwill. Each piece takes up to a week to complete.',
    details: [
      'Handwoven from natural sisal fibers',
      'Approx. 30cm diameter, 25cm height',
      'Each piece is one-of-a-kind — patterns vary',
      'Fair-trade, made by women cooperatives',
    ],
    materials: ['Natural sisal', 'Sweetgrass', 'Natural dyes'],
    leadTime: '7–10 days',
    customizable: true,
    badge: 'Bestseller',
    featured: true,
  },
  {
    id: 'urugo-ceramic-vase',
    name: 'Urugo Ceramic Vase',
    category: 'Ceramics',
    price: 120,
    image: 'https://images.pexels.com/photos/7663201/pexels-photo-7663201.jpeg?auto=compress&cs=tinysrgb&h=900&w=600',
    images: [
      'https://images.pexels.com/photos/7663201/pexels-photo-7663201.jpeg?auto=compress&cs=tinysrgb&h=900&w=600',
      'https://images.pexels.com/photos/33126633/pexels-photo-33126633.jpeg?auto=compress&cs=tinysrgb&h=900&w=600',
      'https://images.pexels.com/photos/6730029/pexels-photo-6730029.jpeg?auto=compress&cs=tinysrgb&h=900&w=600',
    ],
    description:
      'A wheel-thrown ceramic vase in warm earth tones, finished with a matte glaze. Its soft curves echo the hills of Rwanda and bring quiet sculpture to any shelf or table.',
    details: [
      'Wheel-thrown stoneware',
      'Matte reactive glaze, food-safe',
      'Approx. 28cm tall',
      'Watertight — safe for fresh flowers',
    ],
    materials: ['Stoneware clay', 'Matte glaze'],
    leadTime: '10–14 days',
    customizable: true,
    featured: true,
  },
  {
    id: 'imigongo-stool',
    name: 'Imigongo Wooden Stool',
    category: 'Furniture',
    price: 240,
    image: 'https://images.pexels.com/photos/18580988/pexels-photo-18580988.jpeg?auto=compress&cs=tinysrgb&h=900&w=600',
    images: [
      'https://images.pexels.com/photos/18580988/pexels-photo-18580988.jpeg?auto=compress&cs=tinysrgb&h=900&w=600',
      'https://images.pexels.com/photos/3049121/pexels-photo-3049121.jpeg?auto=compress&cs=tinysrgb&h=900&w=600',
      'https://images.pexels.com/photos/6000696/pexels-photo-6000696.jpeg?auto=compress&cs=tinysrgb&h=900&w=600',
    ],
    description:
      'A solid hardwood stool inspired by the geometric patterns of Imigongo art. Hand-carved and finished with natural oils, it works as seating, a side table, or a sculptural object.',
    details: [
      'Solid local hardwood (umunyinya)',
      'Hand-carved, finished with linseed oil',
      'Approx. 38cm seat height',
      'Weight capacity up to 120kg',
    ],
    materials: ['Solid hardwood', 'Natural linseed oil'],
    leadTime: '14–21 days',
    customizable: true,
    badge: 'Made to order',
    featured: true,
  },
  {
    id: 'inkuri-throw-blanket',
    name: 'Inkuri Cotton Throw',
    category: 'Textiles',
    price: 95,
    image: 'https://images.pexels.com/photos/6123227/pexels-photo-6123227.jpeg?auto=compress&cs=tinysrgb&h=900&w=600',
    images: [
      'https://images.pexels.com/photos/6123227/pexels-photo-6123227.jpeg?auto=compress&cs=tinysrgb&h=900&w=600',
      'https://images.pexels.com/photos/29610590/pexels-photo-29610590.jpeg?auto=compress&cs=tinysrgb&h=900&w=600',
      'https://images.pexels.com/photos/30755772/pexels-photo-30755772.jpeg?auto=compress&cs=tinysrgb&h=900&w=600',
    ],
    description:
      'A hand-loomed cotton throw in natural tones, finished with a hand-knotted fringe. Soft, breathable, and equally at home on a sofa or at the foot of a bed.',
    details: [
      '100% hand-loomed cotton',
      'Hand-knotted fringe edge',
      '130 × 170cm',
      'Machine washable, cold cycle',
    ],
    materials: ['100% cotton', 'Natural dyes'],
    leadTime: '7–10 days',
    customizable: false,
    featured: true,
  },
  {
    id: 'amahoro-candle-holder',
    name: 'Amahoro Brass Candle Holder',
    category: 'Lighting',
    price: 68,
    image: 'https://images.pexels.com/photos/15176431/pexels-photo-15176431.jpeg?auto=compress&cs=tinysrgb&h=900&w=600',
    images: [
      'https://images.pexels.com/photos/15176431/pexels-photo-15176431.jpeg?auto=compress&cs=tinysrgb&h=900&w=600',
      'https://images.pexels.com/photos/15682937/pexels-photo-15682937.jpeg?auto=compress&cs=tinysrgb&h=900&w=600',
      'https://images.pexels.com/photos/12913517/pexels-photo-12913517.jpeg?auto=compress&cs=tinysrgb&h=900&w=600',
    ],
    description:
      'A hand-formed brass candle holder with a soft patina. Designed to hold a single taper, it casts a warm, intimate light — the word amahoro means peace.',
    details: [
      'Hand-formed solid brass',
      'Holds standard taper candles',
      'Approx. 18cm tall',
      'Develops a natural patina over time',
    ],
    materials: ['Solid brass'],
    leadTime: '5–7 days',
    customizable: false,
  },
  {
    id: 'ibumba-wooden-bowl',
    name: 'Ibumba Carved Bowl',
    category: 'Tableware',
    price: 54,
    image: 'https://images.pexels.com/photos/6944927/pexels-photo-6944927.jpeg?auto=compress&cs=tinysrgb&h=900&w=600',
    images: [
      'https://images.pexels.com/photos/6944927/pexels-photo-6944927.jpeg?auto=compress&cs=tinysrgb&h=900&w=600',
      'https://images.pexels.com/photos/6944987/pexels-photo-6944987.jpeg?auto=compress&cs=tinysrgb&h=900&w=600',
      'https://images.pexels.com/photos/20130561/pexels-photo-20130561.jpeg?auto=compress&cs=tinysrgb&h=900&w=600',
    ],
    description:
      'A carved wooden bowl turned from a single block of local hardwood. Perfect for fruit, keys, or simply as a sculptural object on a console table.',
    details: [
      'Turned from a single hardwood block',
      'Food-safe mineral oil finish',
      'Approx. 32cm diameter',
      'Re-apply oil every few months',
    ],
    materials: ['Local hardwood', 'Food-safe mineral oil'],
    leadTime: '7–10 days',
    customizable: false,
  },
  {
    id: 'urutugu-wall-art',
    name: 'Urutugu Framed Print',
    category: 'Wall Art',
    price: 110,
    image: 'https://images.pexels.com/photos/4271612/pexels-photo-4271612.jpeg?auto=compress&cs=tinysrgb&h=900&w=600',
    images: [
      'https://images.pexels.com/photos/4271612/pexels-photo-4271612.jpeg?auto=compress&cs=tinysrgb&h=900&w=600',
      'https://images.pexels.com/photos/9479072/pexels-photo-9479072.jpeg?auto=compress&cs=tinysrgb&h=900&w=600',
      'https://images.pexels.com/photos/7318848/pexels-photo-7318848.jpeg?auto=compress&cs=tinysrgb&h=900&w=600',
    ],
    description:
      'A limited-edition line art print on archival cotton paper, framed in solid oak. Each print is signed and numbered by the artist.',
    details: [
      'Archival cotton rag paper',
      'Solid oak frame included',
      'A2 size (42 × 59cm)',
      'Signed and numbered edition of 50',
    ],
    materials: ['Archival paper', 'Solid oak frame'],
    leadTime: '5–7 days',
    customizable: false,
  },
  {
    id: 'isi-rug',
    name: 'Isi Hand-Woven Rug',
    category: 'Rugs',
    price: 320,
    image: 'https://images.pexels.com/photos/7598666/pexels-photo-7598666.jpeg?auto=compress&cs=tinysrgb&h=900&w=600',
    images: [
      'https://images.pexels.com/photos/7598666/pexels-photo-7598666.jpeg?auto=compress&cs=tinysrgb&h=900&w=600',
      'https://images.pexels.com/photos/8113012/pexels-photo-8113012.jpeg?auto=compress&cs=tinysrgb&h=900&w=600',
      'https://images.pexels.com/photos/7218179/pexels-photo-7218179.jpeg?auto=compress&cs=tinysrgb&h=900&w=600',
    ],
    description:
      'A hand-woven wool rug in warm natural tones, made using traditional loom techniques. Durable, soft underfoot, and large enough to anchor a living room.',
    details: [
      'Hand-woven wool blend',
      'Natural undyed tones',
      '160 × 230cm',
      'Spot clean, professional dry clean',
    ],
    materials: ['Wool blend', 'Cotton warp'],
    leadTime: '14–21 days',
    customizable: true,
    badge: 'Made to order',
  },
  {
    id: 'indobo-leather-pouf',
    name: 'Indobo Leather Pouf',
    category: 'Furniture',
    price: 180,
    image: 'https://images.pexels.com/photos/7563458/pexels-photo-7563458.jpeg?auto=compress&cs=tinysrgb&h=900&w=600',
    images: [
      'https://images.pexels.com/photos/7563458/pexels-photo-7563458.jpeg?auto=compress&cs=tinysrgb&h=900&w=600',
      'https://images.pexels.com/photos/7602902/pexels-photo-7602902.jpeg?auto=compress&cs=tinysrgb&h=900&w=600',
      'https://images.pexels.com/photos/7602899/pexels-photo-7602899.jpeg?auto=compress&cs=tinysrgb&h=900&w=600',
    ],
    description:
      'A hand-stitched leather pouf in warm tan, filled with dense natural fiber. Use it as extra seating, a footrest, or a casual side surface.',
    details: [
      'Full-grain vegetable-tanned leather',
      'Hand-stitched seams',
      'Approx. 45cm diameter, 35cm tall',
      'Filled with natural coconut fiber',
    ],
    materials: ['Full-grain leather', 'Coconut fiber fill'],
    leadTime: '10–14 days',
    customizable: true,
  },
];

export const categories = [
  'All',
  ...Array.from(new Set(products.map((p) => p.category))),
] as string[];

export function getProduct(id: string) {
  return products.find((p) => p.id === id);
}

export function getFeatured() {
  return products.filter((p) => p.featured);
}
