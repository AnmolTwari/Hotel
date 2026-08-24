import type { Metadata, Viewport } from "next";
import "./globals.css";
import { HOTEL_CONFIG } from "@/config/hotelData";
import { Providers } from "./providers";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#064e3b",
};

export const metadata: Metadata = {
  title: `${HOTEL_CONFIG.hotel.name} | Official Website - Best Direct WhatsApp Rates`,
  description: `${HOTEL_CONFIG.hotel.tagline}. Book directly via WhatsApp to get guaranteed lowest rates, zero OTA commission, and instant confirmation for rooms & banquets in ${HOTEL_CONFIG.hotel.city}.`,
  keywords: [
    HOTEL_CONFIG.hotel.name,
    `Boutique Hotel in ${HOTEL_CONFIG.hotel.city}`,
    "Direct Hotel Booking WhatsApp",
    "Zero Commission Hotel Room",
    "Banquet Hall in Jaipur",
    "Marriage Lawn Jaipur",
    "Luxury Hotel Jaipur C-Scheme",
  ],
  authors: [{ name: HOTEL_CONFIG.hotel.name }],
  openGraph: {
    title: `${HOTEL_CONFIG.hotel.name} | Direct WhatsApp Booking & Banquets`,
    description: `Save 20-30% vs OTAs. Direct front desk booking on WhatsApp for luxury boutique rooms & 400-guest marriage lawn in ${HOTEL_CONFIG.hotel.city}.`,
    url: "https://royalemeraldhotel.com",
    siteName: HOTEL_CONFIG.hotel.name,
    images: [
      {
        url: HOTEL_CONFIG.hotel.heroImages[0],
        width: 1200,
        height: 630,
        alt: HOTEL_CONFIG.hotel.name,
      },
    ],
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: HOTEL_CONFIG.hotel.name,
    image: HOTEL_CONFIG.hotel.heroImages[0],
    telephone: HOTEL_CONFIG.hotel.phoneRaw,
    email: HOTEL_CONFIG.hotel.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Plot 42, Heritage Boulevard, C-Scheme",
      addressLocality: "Jaipur",
      addressRegion: "Rajasthan",
      postalCode: "302001",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "26.9124",
      longitude: "75.7873",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: HOTEL_CONFIG.hotel.googleRating.toString(),
      reviewCount: "240",
    },
    priceRange: "₹2,499 - ₹7,999",
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-slate-950 text-white antialiased selection:bg-emerald-500 selection:text-white pb-20 md:pb-0">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
