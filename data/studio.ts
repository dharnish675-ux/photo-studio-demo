export interface StudioConfig {
  name: string;
  tagline: string;
  heroHeadline: string;
  heroSupportingText: string;
  siteUrl: string;
  metaTitle: string;
  metaDescription: string;
  ogImage: string;
  keywords: string[];
  shortAbout: string;
  fullAboutTitle: string;
  fullAboutText: string[];
  phone: string;
  whatsappNumber: string;
  email: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  geo: {
    latitude: number;
    longitude: number;
  };
  priceRange: string;
  googleMapsDirectionsUrl: string;
  instagramUrl: string;
  openingHours: string;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  iconName: "Heart" | "Camera" | "PartyPopper" | "Baby" | "Sun" | "UserCheck";
}

import {
  PortfolioItem,
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  PortfolioCategory,
  FilterCategory
} from "./portfolio";

export type { PortfolioItem, PortfolioCategory, FilterCategory };
export { PORTFOLIO_CATEGORIES, PORTFOLIO_ITEMS };


export interface PackageItem {
  id: string;
  name: string;
  price: string;
  priceNumeric: number;
  featured?: boolean;
  features: string[];
  description: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  location: string;
  rating: number;
  quote: string;
  image?: string;
}

export const STUDIO_CONFIG: StudioConfig = {
  name: "Lens & Light Studio",
  tagline: "Capturing Your Moments, Forever.",
  heroHeadline: "Capturing Your Moments, Forever.",
  heroSupportingText:
    "Professional photography for weddings, celebrations, portraits and every beautiful moment in between.",
  siteUrl: "https://lensandlightstudio.demo",
  metaTitle: "Lens & Light Studio | Professional Photography",
  metaDescription:
    "Lens & Light Studio offers wedding, pre-wedding, birthday, baby, outdoor and professional photography services.",
  ogImage:
    "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&h=630&q=85",
  keywords: [
    "Lens & Light Studio",
    "Photography Studio",
    "Namakkal Photographer",
    "Wedding Photography",
    "Pre-Wedding Shoot",
    "Birthday Photography",
    "Baby Photography",
    "Outdoor Portraits",
    "Passport Photos",
    "Tamil Nadu Photo Studio"
  ],
  shortAbout:
    "At Lens & Light Studio, we believe the best photographs are more than beautiful images — they are memories you can return to.",
  fullAboutTitle: "Memories you can return to.",
  fullAboutText: [
    "At Lens & Light Studio, we believe the best photographs are more than beautiful images — they are memories you can return to.",
    "We specialize in capturing weddings, celebrations, portraits, family moments, and special occasions with natural light and authentic emotion.",
    "Every collection we deliver is individually color-graded and meticulously hand-edited to preserve the true essence of your most cherished days."
  ],

  phone: "+91 98765 43210",
  whatsappNumber: "919876543210", // Raw WhatsApp format without + or spaces
  email: "hello@lensandlightstudio.demo",
  address: "12, Art District Road, Near Gandhi Park, Namakkal, Tamil Nadu 637001",
  city: "Namakkal",
  state: "Tamil Nadu",
  postalCode: "637001",
  country: "IN",
  geo: {
    latitude: 11.2189,
    longitude: 78.1674
  },
  priceRange: "₹₹ - ₹₹₹",
  googleMapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=11.2189,78.1674",
  instagramUrl: "https://instagram.com/lensandlightstudio.demo",
  openingHours: "Monday – Sunday: 9:00 AM – 8:00 PM"
};

export const STUDIO_STATS: StatItem[] = [
  { id: "1", value: "10+", label: "Years Experience" },
  { id: "2", value: "500+", label: "Events Captured" },
  { id: "3", value: "1000+", label: "Happy Clients" }
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "wedding",
    number: "01",
    title: "Wedding Photography",
    description:
      "Authentic emotions, candid moments and timeless portraits from your special day.",
    iconName: "Heart"
  },
  {
    id: "pre-wedding",
    number: "02",
    title: "Pre-Wedding",
    description:
      "Beautifully crafted couple portraits that tell your story before the celebration begins.",
    iconName: "Camera"
  },
  {
    id: "birthday-events",
    number: "03",
    title: "Birthday & Events",
    description:
      "From intimate celebrations to lively gatherings, we capture every moment worth remembering.",
    iconName: "PartyPopper"
  },
  {
    id: "baby-family",
    number: "04",
    title: "Baby & Family",
    description:
      "Gentle, natural photography that preserves the little moments you'll treasure forever.",
    iconName: "Baby"
  },
  {
    id: "outdoor-portraits",
    number: "05",
    title: "Outdoor Portraits",
    description:
      "Natural light, beautiful locations and relaxed portraits that feel genuinely you.",
    iconName: "Sun"
  },
  {
    id: "passport-photos",
    number: "06",
    title: "Passport Photos",
    description:
      "Clean, professional passport and identification photographs for everyday needs.",
    iconName: "UserCheck"
  }
];

export const PACKAGES_DATA: PackageItem[] = [
  {
    id: "essential",
    name: "Essential",
    price: "₹5,000",
    priceNumeric: 5000,
    featured: false,
    description: "For small events and portrait sessions.",
    features: [
      "2 hours coverage",
      "1 photographer",
      "Edited photos",
      "Digital delivery"
    ]
  },
  {
    id: "wedding",
    name: "Wedding",
    price: "₹15,000",
    priceNumeric: 15000,
    featured: true,
    description: "Complete photography coverage for your special day.",
    features: [
      "Full-day coverage",
      "Wedding photography",
      "Candid photography",
      "Edited photos",
      "Online gallery"
    ]
  },
  {
    id: "premium",
    name: "Premium",
    price: "₹25,000",
    priceNumeric: 25000,
    featured: false,
    description:
      "For clients looking for a complete photo and cinematic experience.",
    features: [
      "Full-day coverage",
      "Photography",
      "Video coverage",
      "Cinematic highlights",
      "Premium album",
      "Edited photos"
    ]
  }
];

// NOTE: Demo testimonials. Centralized for easy client customization with real reviews.
export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: "t1",
    name: "Priya & Arun",
    role: "Wedding Couple",
    location: "Namakkal",
    rating: 5,
    quote:
      "The team captured so many moments we didn't even notice on the day. The photos turned out beautiful."
  },
  {
    id: "t2",
    name: "Kavya",
    role: "Portrait Client",
    location: "Salem",
    rating: 5,
    quote: "Very professional from start to finish. We loved the final photos."
  },
  {
    id: "t3",
    name: "Rahul",
    role: "Pre-Wedding Shoot",
    location: "Namakkal",
    rating: 5,
    quote:
      "The outdoor shoot was relaxed and fun, and the pictures came out amazing."
  }
];

