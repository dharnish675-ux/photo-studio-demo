export type PortfolioCategory = "Wedding" | "Pre-Wedding" | "Portrait" | "Events";

export const PORTFOLIO_CATEGORIES = [
  "All",
  "Wedding",
  "Pre-Wedding",
  "Portrait",
  "Events"
] as const;

export type FilterCategory = (typeof PORTFOLIO_CATEGORIES)[number];

export interface PortfolioItem {
  id: string;
  image: string; // Primary image URL (easy for client to replace)
  imageUrl: string; // Alias for backward compatibility
  category: PortfolioCategory;
  title: string;
  alt: string; // Meaningful descriptive alt text for accessibility & SEO
  aspectRatio: "portrait" | "landscape" | "square" | "tall";
  aspectRatioClass: string; // Tailwind aspect ratio class for layout stability
  location?: string;
  tag?: string;
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "p1",
    title: "Golden Hour Vows",
    category: "Wedding",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85",
    imageUrl:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85",
    aspectRatio: "tall",
    aspectRatioClass: "aspect-[2/3]",
    alt: "Bride and groom exchanging intimate vows outdoors during a golden hour sunset ceremony",
    location: "Palace Gardens",
    tag: "Ceremony"
  },
  {
    id: "p2",
    title: "Editorial Haute Studio",
    category: "Portrait",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85",
    imageUrl:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85",
    aspectRatio: "portrait",
    aspectRatioClass: "aspect-[3/4]",
    alt: "High-fashion editorial studio portrait of a woman bathed in warm dramatic light",
    location: "Studio Loft",
    tag: "Editorial"
  },
  {
    id: "p3",
    title: "Lakeside Reverie",
    category: "Pre-Wedding",
    image:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=85",
    imageUrl:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=85",
    aspectRatio: "landscape",
    aspectRatioClass: "aspect-[16/10]",
    alt: "Romantic pre-wedding couple standing hand-in-hand overlooking a calm mountain lake",
    location: "Udaipur Lake",
    tag: "Outdoor"
  },
  {
    id: "p4",
    title: "Joyous Celebration Lights",
    category: "Events",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=85",
    imageUrl:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=85",
    aspectRatio: "square",
    aspectRatioClass: "aspect-square",
    alt: "Festive evening anniversary banquet with warm string lights and celebratory toasts",
    location: "Grand Ballroom",
    tag: "Celebration"
  },
  {
    id: "p5",
    title: "The Sacred Rituals",
    category: "Wedding",
    image:
      "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=85",
    imageUrl:
      "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=85",
    aspectRatio: "tall",
    aspectRatioClass: "aspect-[2/3]",
    alt: "Close-up detail shot of traditional wedding ceremony rituals with marigold garlands",
    location: "Heritage Mandap",
    tag: "Tradition"
  },
  {
    id: "p6",
    title: "Monochrome Gaze",
    category: "Portrait",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=85",
    imageUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=85",
    aspectRatio: "portrait",
    aspectRatioClass: "aspect-[3/4]",
    alt: "Classic black and white studio portrait capturing expressive, quiet confidence",
    location: "Studio Minimal",
    tag: "Black & White"
  },
  {
    id: "p7",
    title: "Sunset Coastline Stroll",
    category: "Pre-Wedding",
    image:
      "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1200&q=85",
    imageUrl:
      "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1200&q=85",
    aspectRatio: "landscape",
    aspectRatioClass: "aspect-[16/10]",
    alt: "Couple walking softly along the ocean shore against a pastel pink and orange sky",
    location: "Goa Coast",
    tag: "Destination"
  },
  {
    id: "p8",
    title: "Candlelit Gala Evening",
    category: "Events",
    image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85",
    imageUrl:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85",
    aspectRatio: "square",
    aspectRatioClass: "aspect-square",
    alt: "Elegant private birthday dinner setting illuminated by warm amber candles and fairy lights",
    location: "The Oberoi Villa",
    tag: "Gala"
  },
  {
    id: "p9",
    title: "The First Waltz",
    category: "Wedding",
    image:
      "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=85",
    imageUrl:
      "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=85",
    aspectRatio: "portrait",
    aspectRatioClass: "aspect-[3/4]",
    alt: "Newlywed couple slow dancing gracefully beneath an illuminated crystal chandelier",
    location: "Leela Palace",
    tag: "Reception"
  },
  {
    id: "p10",
    title: "Newborn Serenity",
    category: "Events",
    image:
      "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&w=1200&q=85",
    imageUrl:
      "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&w=1200&q=85",
    aspectRatio: "portrait",
    aspectRatioClass: "aspect-[3/4]",
    alt: "Gentle intimate baby photography capturing a peaceful sleeping newborn wrapped in knit blanket",
    location: "Home Sanctuary",
    tag: "Baby & Family"
  },
  {
    id: "p11",
    title: "Whispering Pines",
    category: "Pre-Wedding",
    image:
      "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1200&q=85",
    imageUrl:
      "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1200&q=85",
    aspectRatio: "tall",
    aspectRatioClass: "aspect-[2/3]",
    alt: "Intimate pre-wedding couple embrace amid morning mist in a sunlit pine forest",
    location: "Coorg Hillside",
    tag: "Nature"
  },
  {
    id: "p12",
    title: "Sunkissed Fine Art",
    category: "Portrait",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=85",
    imageUrl:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=85",
    aspectRatio: "portrait",
    aspectRatioClass: "aspect-[3/4]",
    alt: "Fine-art natural light portrait with soft golden hour highlights and gentle bokeh",
    location: "Botanical Garden",
    tag: "Natural Light"
  },
  {
    id: "p13",
    title: "Bridal Veil Whispers",
    category: "Wedding",
    image:
      "https://images.unsplash.com/photo-1594552072238-b8a33785b261?auto=format&fit=crop&w=1200&q=85",
    imageUrl:
      "https://images.unsplash.com/photo-1594552072238-b8a33785b261?auto=format&fit=crop&w=1200&q=85",
    aspectRatio: "landscape",
    aspectRatioClass: "aspect-[16/10]",
    alt: "Ethereal bridal portrait highlighting delicate lace veil details in soft architectural light",
    location: "Royal Manor",
    tag: "Bridal"
  },
  {
    id: "p14",
    title: "Architectural Symmetry",
    category: "Pre-Wedding",
    image:
      "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=1200&q=85",
    imageUrl:
      "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=1200&q=85",
    aspectRatio: "square",
    aspectRatioClass: "aspect-square",
    alt: "Pre-wedding couple framed by ancient sandstone archways and dramatic geometric shadows",
    location: "Jaipur Haveli",
    tag: "Heritage"
  },
  {
    id: "p15",
    title: "Charcoal & Shadow",
    category: "Portrait",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=85",
    imageUrl:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=85",
    aspectRatio: "tall",
    aspectRatioClass: "aspect-[2/3]",
    alt: "Dramatic low-key moody portrait of a man highlighting textural shadows and soulful eyes",
    location: "Studio Black Box",
    tag: "Low Key"
  },
  {
    id: "p16",
    title: "The Confetti Exit",
    category: "Wedding",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=85",
    imageUrl:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=85",
    aspectRatio: "landscape",
    aspectRatioClass: "aspect-[16/10]",
    alt: "Exuberant newlywed couple walking down aisle showered by rose petals and confetti",
    location: "Cathedral Lawn",
    tag: "Candid"
  },
  {
    id: "p17",
    title: "Golden Hour Family Laughter",
    category: "Events",
    image:
      "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=1200&q=85",
    imageUrl:
      "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=1200&q=85",
    aspectRatio: "portrait",
    aspectRatioClass: "aspect-[3/4]",
    alt: "Warm family portrait outdoor picnic with authentic laughter and genuine joy",
    location: "Cubbon Park",
    tag: "Family"
  },
  {
    id: "p18",
    title: "Twilight Reflections",
    category: "Pre-Wedding",
    image:
      "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1200&q=85",
    imageUrl:
      "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1200&q=85",
    aspectRatio: "tall",
    aspectRatioClass: "aspect-[2/3]",
    alt: "Pre-wedding romantic couple silhouetted at dusk reflecting in a mirror pool",
    location: "Taj Lake Palace",
    tag: "Twilight"
  }
];
