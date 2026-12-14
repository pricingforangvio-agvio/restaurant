import heroDosaImg from '../assets/hero-dosa.jpg';
import dishIdliImg from '../assets/dish-idli.jpg';
import dishVadaImg from '../assets/dish-vada.jpg';
import aboutTraditionImg from '../assets/about-tradition.jpg';
import experienceKitchenImg from '../assets/experience-kitchen.jpg';

export interface GalleryItem {
  id: string;
  title: string;
  tamilTitle: string;
  category: string;
  image: string;
  aspect: 'tall' | 'wide' | 'square';
  description: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Golden Crispy Masala Dosa',
    tamilTitle: 'மொறுமொறு மசாலா தோசை',
    category: 'Signature Dosa',
    image: heroDosaImg,
    aspect: 'tall',
    description:
      'Served on hammered brass with coconut chutney, spiced red chutney, and steaming sambar.',
  },
  {
    id: 'gal-2',
    title: 'Traditional Banana Leaf Hospitality',
    tamilTitle: 'வாழை இலை விருந்தோம்பல்',
    category: 'Dining Tradition',
    image: aboutTraditionImg,
    aspect: 'wide',
    description:
      'Warm South Indian vegetarian dining served with brass vessels and pure ghee.',
  },
  {
    id: 'gal-3',
    title: 'Malligai Steamed Idli Platter',
    tamilTitle: 'மல்லிகைப்பூ இட்லி',
    category: 'Morning Tiffin',
    image: dishIdliImg,
    aspect: 'square',
    description:
      'Cloud-soft steamed idlis paired with traditional chutneys and aromatic sambar.',
  },
  {
    id: 'gal-4',
    title: 'Seasoned Cast-Iron Tawa Craft',
    tamilTitle: 'தோசைக் கல் கலை',
    category: 'Culinary Craft',
    image: experienceKitchenImg,
    aspect: 'square',
    description:
      'Every dosa is roasted to order on a seasoned iron tawa for authentic crispness.',
  },
  {
    id: 'gal-5',
    title: 'Crisp Golden Medu Vada',
    tamilTitle: 'உளுந்து மெது வடை',
    category: 'Tiffin & Snacks',
    image: dishVadaImg,
    aspect: 'wide',
    description:
      'Crisp urad dal vadas tempered with cracked pepper, ginger, and curry leaves.',
  },
];
