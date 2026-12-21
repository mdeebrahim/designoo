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
  title: "Designoo — Hajj & Umrah Creative Agency | Reels, Posters & WhatsApp Flyers",
  description:
    "Creative agency exclusively for Hajj & Umrah agencies. Calm, voice-only reels, English + Arabic package posters, hotel walkthroughs, and WhatsApp flyers. First draft in 24 hours.",
  icons: {
    icon: "/favicon.jpg?v=2",
    shortcut: "/favicon.jpg?v=2",
    apple: "/favicon.jpg?v=2",
  },
  openGraph: {
    title: "Designoo — Hajj & Umrah Creative Agency | Reels, Posters & WhatsApp Flyers",
    description:
      "We create calm, premium reels, posters, and WhatsApp flyers — only for Hajj and Umrah agencies. English + Arabic, voice-only audio, first draft in 24 hours.",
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
      "Creative agency exclusively for Hajj and Umrah travel agencies offering short-form reels, package posters, and WhatsApp flyers in English and Arabic.",
    areaServed: "Worldwide",
    serviceType: [
      "Hajj & Umrah Video Editing",
      "Umrah Package Poster Design",
      "WhatsApp Flyer Design",
      "Social Media Ad Creatives",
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
