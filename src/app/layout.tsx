import type { Metadata, Viewport } from "next";
import { Amiri, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const amiri = Amiri({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Designoo Studio — Specialized Creative & Advertising Studio for Hajj & Umrah Agencies",
  description:
    "Premium advertising creatives, promotional videos, package designs and social media content exclusively for Hajj & Umrah agencies. English & Arabic · Worldwide Service.",
  icons: {
    icon: "/favicon.jpg?v=2",
    shortcut: "/favicon.jpg?v=2",
    apple: "/favicon.jpg?v=2",
  },
  openGraph: {
    title: "Designoo Studio — Specialized Creative & Advertising Studio for Hajj & Umrah Agencies",
    description:
      "We create premium advertising creatives, promotional videos, package designs and social media content exclusively for Hajj & Umrah agencies.",
    type: "website",
    url: "https://designoo.xyz",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Designoo Studio",
    url: "https://designoo.xyz",
    email: "hello@designoo.xyz",
    description:
      "Specialized creative and advertising production studio serving Hajj and Umrah agencies worldwide.",
    areaServed: "Worldwide",
    serviceType: [
      "Advertising & Campaign Creatives",
      "Video & Reels Production",
      "Package & Promotional Design",
      "Brand Identity & Social Media",
      "Marketing & Sales Materials",
    ],
  };

  return (
    <html lang="en" className={`${inter.variable} ${amiri.variable}`} suppressHydrationWarning>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
