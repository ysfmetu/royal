import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileContactBar from "@/components/layout/MobileContactBar";

import { siteConfig } from "@/config/site";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.name} | ${siteConfig.city} Peyzaj Tasarım ve Uygulama`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "peyzaj",
    "peyzaj tasarım",
    "bahçe düzenleme",
    "rulo çim",
    "otomatik sulama",
    "bahçe bakımı",
    `${siteConfig.city} peyzaj`,
    "peyzaj uygulaması",
    "doğal taş",
    "sert zemin",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.siteUrl,
    siteName: siteConfig.name,
    title: `${siteConfig.name} | ${siteConfig.city} Peyzaj Tasarım ve Uygulama`,
    description: siteConfig.description,
    images: [
      {
        url: "/images/hero-poster.jpg",
        width: 1920,
        height: 1080,
        alt: `${siteConfig.name} — ${siteConfig.city} Peyzaj Tasarım`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | ${siteConfig.city} Peyzaj Tasarım ve Uygulama`,
    description: siteConfig.description,
    images: ["/images/hero-poster.jpg"],
  },
  alternates: {
    canonical: siteConfig.siteUrl,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

// LocalBusiness JSON-LD — only known factual information
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: siteConfig.name,
  description: siteConfig.description,
  telephone: siteConfig.phoneE164,
  address: {
    "@type": "PostalAddress",
    addressLocality: siteConfig.city,
    addressCountry: siteConfig.country,
  },
  areaServed: {
    "@type": "City",
    name: siteConfig.city,
  },
  url: siteConfig.siteUrl,
  sameAs: [`https://wa.me/${siteConfig.whatsappNumber}`],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.className} antialiased`}>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        {/* Extra padding for mobile contact bar */}
        <div className="h-14 lg:hidden" aria-hidden="true" />
        <MobileContactBar />
      </body>
    </html>
  );
}
