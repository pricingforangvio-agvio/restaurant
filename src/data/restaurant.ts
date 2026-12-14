/**
 * Central Restaurant Configuration
 * ---------------------------------------------------------------------------
 * Update all verified restaurant details, contact info, map links, social
 * handles, and authentic guest reviews here.
 *
 * IMPORTANT: Placeholder values are marked clearly so no fabricated claims,
 * establishment dates, fake contact details, or synthetic reviews are shown.
 */

export interface TestimonialItem {
  id: string;
  customerName: string;
  review: string;
  rating: number;
  visitContext?: string;
  avatarUrl?: string;
}

export interface RestaurantConfig {
  brand: {
    tamilName: string;
    englishName: string;
    shortEnglish: string;
    taglineTamil: string;
    heroTagline: string;
    heroHeading: string;
    heroDescription: string;
    footerDescription: string;
    cuisineType: string;
  };
  contact: {
    isVerified: boolean;
    addressLines: string[];
    cityRegion: string;
    phoneDisplay: string;
    phoneHref: string;
    whatsappNumber: string; // Digits only with country code, e.g. "919876543210"
    whatsappPrefill: string;
    email: string;
    hours: {
      label: string;
      time: string;
    }[];
    googleMapsEmbedUrl: string;
    googleMapsDirectionsUrl: string;
    orderUrl: string;
  };
  social: {
    instagram?: string;
    facebook?: string;
    youtube?: string;
  };
  /**
   * Add only authentic, verified customer reviews here.
   * When empty, the Testimonials section gracefully presents a verified-reviews
   * invitation rather than displaying fabricated testimonials.
   */
  testimonials: TestimonialItem[];
}

export const RESTAURANT_CONFIG: RestaurantConfig = {
  brand: {
    tamilName: 'ஹோட்டல் ஸ்ரீ சரவணபவன் கிளாஸிக்',
    englishName: 'HOTEL SREE SARAVANA BHAVAN CLASSIC',
    shortEnglish: 'Sree Saravana Bhavan Classic',
    taglineTamil: 'சுவையில் பாரம்பரியம்... தரத்தில் தனித்துவம்!',
    heroTagline: 'AUTHENTIC SOUTH INDIAN VEGETARIAN CUISINE',
    heroHeading: 'Tradition Served With Every Bite.',
    heroDescription:
      'Experience the richness of authentic South Indian vegetarian cuisine, crafted with tradition, warmth and passion.',
    footerDescription:
      'Traditional South Indian vegetarian hospitality presented through a contemporary dining experience rooted in authenticity, pure ingredients, and warm service.',
    cuisineType: '100% Pure Vegetarian • South Indian Classic',
  },
  contact: {
    isVerified: false,
    addressLines: [
      'Address Line 1 (Update in src/data/restaurant.ts)',
      'Locality / City, Tamil Nadu',
    ],
    cityRegion: 'Tamil Nadu, India',
    phoneDisplay: 'Update Phone in Config',
    phoneHref: '#contact',
    whatsappNumber: '',
    whatsappPrefill:
      'Vanakkam! I would like to enquire about dining / menu at Hotel Sree Saravana Bhavan Classic.',
    email: 'contact@saravanabhavanclassic.example',
    hours: [
      { label: 'Morning Tiffin', time: 'Update Opening Hours' },
      { label: 'Afternoon Meals', time: 'Update Lunch Hours' },
      { label: 'Evening & Dinner', time: 'Update Dinner Hours' },
    ],
    googleMapsEmbedUrl: '',
    googleMapsDirectionsUrl: '',
    orderUrl: '#menu',
  },
  social: {
    instagram: '',
    facebook: '',
    youtube: '',
  },
  testimonials: [],
};
