import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { STUDIO_CONFIG } from "@/data/studio";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap"
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap"
});

export const viewport: Viewport = {
  themeColor: "#0c0a09",
  width: "device-width",
  initialScale: 1
};

export const metadata: Metadata = {
  metadataBase: new URL(STUDIO_CONFIG.siteUrl),
  title: STUDIO_CONFIG.metaTitle,
  description: STUDIO_CONFIG.metaDescription,
  keywords: STUDIO_CONFIG.keywords,
  authors: [{ name: STUDIO_CONFIG.name }],
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: STUDIO_CONFIG.metaTitle,
    description: STUDIO_CONFIG.metaDescription,
    url: STUDIO_CONFIG.siteUrl,
    siteName: STUDIO_CONFIG.name,
    images: [
      {
        url: STUDIO_CONFIG.ogImage,
        width: 1200,
        height: 630,
        alt: `${STUDIO_CONFIG.name} — Professional Photography Portfolio`
      }
    ],
    locale: "en_IN",
    type: "website"
  },
  icons: {
    icon: "/favicon.ico"
  },
  twitter: {

    card: "summary_large_image",
    title: STUDIO_CONFIG.metaTitle,
    description: STUDIO_CONFIG.metaDescription,
    images: [STUDIO_CONFIG.ogImage]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Schema.org LocalBusiness / PhotographyBusiness structured data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "PhotographyBusiness",
    name: STUDIO_CONFIG.name,
    description: STUDIO_CONFIG.metaDescription,
    url: STUDIO_CONFIG.siteUrl,
    telephone: STUDIO_CONFIG.phone,
    email: STUDIO_CONFIG.email,
    image: STUDIO_CONFIG.ogImage,
    priceRange: STUDIO_CONFIG.priceRange,
    address: {
      "@type": "PostalAddress",
      streetAddress: STUDIO_CONFIG.address,
      addressLocality: STUDIO_CONFIG.city,
      addressRegion: STUDIO_CONFIG.state,
      postalCode: STUDIO_CONFIG.postalCode,
      addressCountry: STUDIO_CONFIG.country
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: STUDIO_CONFIG.geo.latitude,
      longitude: STUDIO_CONFIG.geo.longitude
    },
    openingHours: STUDIO_CONFIG.openingHours,
    sameAs: [STUDIO_CONFIG.instagramUrl]
  };

  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} scroll-smooth dark`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-stone-950 text-stone-100 font-body antialiased selection:bg-amber-400/30 selection:text-amber-200 min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}

