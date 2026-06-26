import type { Metadata } from "next";
import { Bebas_Neue, Oswald, Inter } from "next/font/google";
import "./globals.css";

const bebas = Bebas_Neue({
  weight: "400",
  variable: "--font-bebas",
  subsets: ["latin"],
  display: "swap",
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://gravics.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Gravics — Master Your Body. Build Real Strength.",
    template: "%s | Gravics",
  },
  description:
    "Gravics is a premium calisthenics coaching brand. Transform your body with professional coaching, personalized programs, and expert guidance in bodyweight strength, mobility and nutrition.",
  keywords: [
    "calisthenics coaching",
    "bodyweight training",
    "calisthenics program",
    "muscle up",
    "planche",
    "front lever",
    "online fitness coaching",
    "Gravics",
  ],
  authors: [{ name: "Gravics" }],
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Gravics — Master Your Body. Build Real Strength.",
    description:
      "Premium calisthenics coaching. Personalized programs, expert coaches, and a community built to make you strong.",
    siteName: "Gravics",
    images: [{ url: "/logo.png", width: 1200, height: 630, alt: "Gravics" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gravics — Master Your Body. Build Real Strength.",
    description:
      "Premium calisthenics coaching. Personalized programs, expert coaches, and a community built to make you strong.",
    images: ["/logo.png"],
  },
  icons: {
    icon: "/logo.png",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HealthClub",
  name: "Gravics",
  description:
    "Premium calisthenics coaching brand offering personalized programs, expert coaching and community support.",
  url: siteUrl,
  logo: `${siteUrl}/logo.png`,
  sport: "Calisthenics",
  priceRange: "₹₹",
  telephone: "+91 87997 95821",
  address: {
    "@type": "PostalAddress",
    streetAddress: "C-2/20, C-2 Block, Janakpuri",
    addressLocality: "New Delhi",
    postalCode: "110058",
    addressRegion: "Delhi",
    addressCountry: "IN",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.7",
    reviewCount: "15",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bebas.variable} ${oswald.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-ink text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
