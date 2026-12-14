import heroDosaImg from '../assets/hero-dosa.jpg';
import dishIdliImg from '../assets/dish-idli.jpg';
import dishVadaImg from '../assets/dish-vada.jpg';
import aboutTraditionImg from '../assets/about-tradition.jpg';
import experienceKitchenImg from '../assets/experience-kitchen.jpg';

export type MenuCategory =
  | 'Breakfast'
  | 'Dosa Varieties'
  | 'South Indian Meals'
  | 'Rice Varieties'
  | 'Snacks'
  | 'Beverages';

export interface SignatureDish {
  id: string;
  name: string;
  tamilName: string;
  category: MenuCategory;
  description: string;
  /** Editable placeholder until verified restaurant pricing is supplied */
  price?: string;
  image: string;
  tag: string;
}

export interface MenuItem {
  id: string;
  name: string;
  tamilName: string;
  category: MenuCategory;
  description: string;
  /** Editable placeholder until verified restaurant pricing is supplied */
  price: string;
  image: string;
  isVeg: true;
  badge?: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  'Breakfast',
  'Dosa Varieties',
  'South Indian Meals',
  'Rice Varieties',
  'Snacks',
  'Beverages',
];

/**
 * Signature Food Experience cards (Section 04)
 * Sample dishes & editable placeholders — update with verified menu details.
 */
export const SIGNATURE_DISHES: SignatureDish[] = [
  {
    id: 'sig-idli',
    name: 'Traditional Idli',
    tamilName: 'மல்லிகைப்பூ இட்லி',
    category: 'Breakfast',
    description:
      'Steamed rice-and-lentil cakes, soft as jasmine petals, served with freshly ground coconut chutney, spiced kara chutney, and aromatic sambar.',
    price: 'Menu Price',
    image: dishIdliImg,
    tag: 'Morning Classic',
  },
  {
    id: 'sig-dosa',
    name: 'Crispy Masala Dosa',
    tamilName: 'மொறுமொறு மசாலா தோசை',
    category: 'Dosa Varieties',
    description:
      'Golden fermented crepe roasted to a crisp finish with pure ghee, filled with tempered potato masala and paired with three traditional chutneys.',
    price: 'Menu Price',
    image: heroDosaImg,
    tag: 'House Favourite',
  },
  {
    id: 'sig-pongal',
    name: 'Ven Pongal',
    tamilName: 'நெய் வெண் பொங்கல்',
    category: 'Breakfast',
    description:
      'Slow-simmered rice and split yellow moong dal finished with aromatic ghee, crushed black pepper, cumin, curry leaves, and roasted cashews.',
    price: 'Menu Price',
    image: aboutTraditionImg,
    tag: 'Temple Comfort',
  },
  {
    id: 'sig-vada',
    name: 'Medu Vada',
    tamilName: 'உளுந்து மெது வடை',
    category: 'Snacks',
    description:
      'Crisp golden urad dal fritters with an airy, cloud-soft centre, tempered with cracked peppercorns, ginger, and fresh curry leaves.',
    price: 'Menu Price',
    image: dishVadaImg,
    tag: 'Crisp & Golden',
  },
  {
    id: 'sig-meals',
    name: 'South Indian Meals',
    tamilName: 'பாரம்பரிய வாழை இலை விருந்து',
    category: 'South Indian Meals',
    description:
      'A wholesome vegetarian feast served on fresh banana leaf with steamed rice, sambar, rasam, kootu, poriyal, appalam, curd, and traditional sweet.',
    price: 'Menu Price',
    image: aboutTraditionImg,
    tag: 'Traditional Feast',
  },
  {
    id: 'sig-coffee',
    name: 'Filter Coffee',
    tamilName: 'கும்பகோணம் டிகிரி காபி',
    category: 'Beverages',
    description:
      'Freshly brewed South Indian decoction blended with velvety boiled milk and poured in a traditional gleaming brass davara and tumbler.',
    price: 'Menu Price',
    image: experienceKitchenImg,
    tag: 'Brass Davara',
  },
];

/**
 * Full Interactive Menu Items (Section 06)
 * All prices are editable placeholders until verified menu prices are provided.
 */
export const MENU_ITEMS: MenuItem[] = [
  // Breakfast
  {
    id: 'brk-idli',
    name: 'Malligai Idli (2 Pcs)',
    tamilName: 'மல்லிகை இட்லி',
    category: 'Breakfast',
    description:
      'Pillow-soft steamed idlis served with coconut chutney, tomato-onion chutney, and hot tiffin sambar.',
    price: '₹ — (Update)',
    image: dishIdliImg,
    isVeg: true,
    badge: 'Classic',
  },
  {
    id: 'brk-pongal',
    name: 'Ghee Ven Pongal',
    tamilName: 'நெய் வெண் பொங்கல்',
    category: 'Breakfast',
    description:
      'Velvety rice and moong dal tempered with whole black pepper, cumin, ginger, cashews, and pure ghee.',
    price: '₹ — (Update)',
    image: aboutTraditionImg,
    isVeg: true,
    badge: 'Signature',
  },
  {
    id: 'brk-poori',
    name: 'Poori Masala',
    tamilName: 'பூரி மசாலா',
    category: 'Breakfast',
    description:
      'Fluffy golden whole-wheat pooris paired with mildly spiced potato-onion bhaji.',
    price: '₹ — (Update)',
    image: experienceKitchenImg,
    isVeg: true,
  },
  {
    id: 'brk-mini-tiffin',
    name: 'Classic Mini Tiffin',
    tamilName: 'மினி டிபன்',
    category: 'Breakfast',
    description:
      'A curated tasting platter featuring idli, medu vada, ven pongal, mini masala dosa, and sweet kesari.',
    price: '₹ — (Update)',
    image: dishVadaImg,
    isVeg: true,
    badge: 'Popular',
  },

  // Dosa Varieties
  {
    id: 'dos-masala',
    name: 'Ghee Roast Masala Dosa',
    tamilName: 'நெய் மசாலா தோசை',
    category: 'Dosa Varieties',
    description:
      'Crisp golden dosa finished with pure cow ghee and classic turmeric-spiced potato masala.',
    price: '₹ — (Update)',
    image: heroDosaImg,
    isVeg: true,
    badge: 'Signature',
  },
  {
    id: 'dos-paper',
    name: 'Paper Roast Dosa',
    tamilName: 'பேப்பர் ரோஸ்ட்',
    category: 'Dosa Varieties',
    description:
      'Extra-thin, crackling crisp dosa served with sambar and a trio of freshly ground chutneys.',
    price: '₹ — (Update)',
    image: experienceKitchenImg,
    isVeg: true,
  },
  {
    id: 'dos-podi',
    name: 'Idli Podi Ghee Dosa',
    tamilName: 'இட்லி பொடி தோசை',
    category: 'Dosa Varieties',
    description:
      'Crisp dosa generously dusted with house-roasted lentil milagai podi and pure melted ghee.',
    price: '₹ — (Update)',
    image: heroDosaImg,
    isVeg: true,
    badge: 'Chef Special',
  },
  {
    id: 'dos-rava',
    name: 'Onion Rava Roast',
    tamilName: 'வெங்காய ரவா தோசை',
    category: 'Dosa Varieties',
    description:
      'Lacy semolina crepe studded with caramelized shallots, green chillies, cumin, and curry leaves.',
    price: '₹ — (Update)',
    image: experienceKitchenImg,
    isVeg: true,
  },

  // South Indian Meals
  {
    id: 'ml-classic',
    name: 'Traditional Banana Leaf Meals',
    tamilName: 'வாழை இலை சாப்பாடு',
    category: 'South Indian Meals',
    description:
      'Complete vegetarian lunch served with steamed rice, sambar, vatha kuzhambu, rasam, kootu, poriyal, curd, appalam, and payasam.',
    price: '₹ — (Update)',
    image: aboutTraditionImg,
    isVeg: true,
    badge: 'Signature',
  },
  {
    id: 'ml-mini',
    name: 'Executive Mini Meals',
    tamilName: 'மினி மீல்ஸ்',
    category: 'South Indian Meals',
    description:
      'Balanced midday platter featuring sambar rice, curd rice, vegetable poriyal, appalam, and sweet.',
    price: '₹ — (Update)',
    image: aboutTraditionImg,
    isVeg: true,
  },

  // Rice Varieties
  {
    id: 'rc-sambar',
    name: 'Ghee Sambar Sadam',
    tamilName: 'சாம்பார் சாதம்',
    category: 'Rice Varieties',
    description:
      'Comforting slow-cooked lentil and vegetable rice finished with roasted asafoetida and pure ghee.',
    price: '₹ — (Update)',
    image: aboutTraditionImg,
    isVeg: true,
    badge: 'Comfort',
  },
  {
    id: 'rc-curd',
    name: 'Tempered Curd Rice',
    tamilName: 'தாளித்த தயிர் சாதம்',
    category: 'Rice Varieties',
    description:
      'Creamy yogurt rice tempered with mustard seeds, green chillies, curry leaves, and pomegranate.',
    price: '₹ — (Update)',
    image: dishIdliImg,
    isVeg: true,
  },
  {
    id: 'rc-tamarind',
    name: 'Puliyodarai (Tamarind Rice)',
    tamilName: 'புளியோதரை',
    category: 'Rice Varieties',
    description:
      'Tangy temple-style tamarind rice tossed with roasted peanuts, sesame, and aromatic spice blend.',
    price: '₹ — (Update)',
    image: aboutTraditionImg,
    isVeg: true,
  },

  // Snacks
  {
    id: 'snk-vada',
    name: 'Medu Vada (2 Pcs)',
    tamilName: 'மெது வடை',
    category: 'Snacks',
    description:
      'Golden, crisp urad dal doughnuts served piping hot with coconut chutney and sambar.',
    price: '₹ — (Update)',
    image: dishVadaImg,
    isVeg: true,
    badge: 'Classic',
  },
  {
    id: 'snk-sambar-vada',
    name: 'Sambar Vada',
    tamilName: 'சாம்பார் வடை',
    category: 'Snacks',
    description:
      'Crisp medu vada soaked in fragrant, vegetable-rich tiffin sambar, topped with fresh coriander and ghee.',
    price: '₹ — (Update)',
    image: dishVadaImg,
    isVeg: true,
  },
  {
    id: 'snk-bajji',
    name: 'Assorted Evening Bajji',
    tamilName: 'மாலை நேர பஜ்ஜி',
    category: 'Snacks',
    description:
      'Crisp gram-flour fritters of raw banana, onion, and mild chilli served with coconut chutney.',
    price: '₹ — (Update)',
    image: dishVadaImg,
    isVeg: true,
  },

  // Beverages
  {
    id: 'bev-coffee',
    name: 'Madras Filter Coffee',
    tamilName: 'பில்டர் காபி',
    category: 'Beverages',
    description:
      'Slow-dripped chicory-blended roast decoction frothed in a traditional brass davara-tumbler.',
    price: '₹ — (Update)',
    image: experienceKitchenImg,
    isVeg: true,
    badge: 'Signature',
  },
  {
    id: 'bev-badam',
    name: 'Saffron Badam Milk',
    tamilName: 'குங்குமப்பூ பாதாம் பால்',
    category: 'Beverages',
    description:
      'Warm or chilled almond milk infused with cardamom and pure saffron strands.',
    price: '₹ — (Update)',
    image: aboutTraditionImg,
    isVeg: true,
  },
  {
    id: 'bev-buttermilk',
    name: 'Spiced Neer Mor',
    tamilName: 'தாளித்த மோர்',
    category: 'Beverages',
    description:
      'Refreshing churned buttermilk seasoned with crushed ginger, curry leaves, and roasted cumin.',
    price: '₹ — (Update)',
    image: dishIdliImg,
    isVeg: true,
  },
];
