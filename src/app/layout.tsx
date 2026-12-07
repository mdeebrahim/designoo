import type { Metadata, Viewport } from "next";
import {
  Archivo,
  Space_Grotesk,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
  IBM_Plex_Sans_Arabic,
} from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display-en",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans-en",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-en",
  display: "swap",
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Designoo — Google Maps Ranking & 24/7 WhatsApp AI Booking Systems",
  description:
    "Capture every local customer where Gulf buyers actually search: Google Maps & WhatsApp. In 48 hours, get a bilingual Maps overhaul, automated 5-star reviews, and a 24/7 WhatsApp AI booking assistant.",
  openGraph: {
    title: "Designoo — Google Maps Ranking & 24/7 WhatsApp AI Booking Systems",
    description:
      "In 48 hours, we rebuild your Google Maps ranking in Arabic & English, automate 5-star reviews, and deploy a 24/7 WhatsApp AI assistant that books appointments in under 5 seconds.",
    type: "website",
    url: "https://designoo.xyz",
  },
};

export const viewport: Viewport = {
  themeColor: "#F3F1EC",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${archivo.variable} ${spaceGrotesk.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} ${ibmPlexArabic.variable}`}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  );
}
