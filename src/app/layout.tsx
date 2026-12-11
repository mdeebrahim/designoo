import type { Metadata, Viewport } from "next";
import {
  Archivo,
  Playfair_Display,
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

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["italic"],
  variable: "--font-serif-italic",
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
  title: "Designoo — Maps + Design + TikTok for UAE Businesses",
  description:
    "Facebook + Instagram posts, TikTok videos, menus, logos, and Google Maps Top-3 Local SEO built for UAE restaurants, salons, boutiques, and clinics.",
  icons: {
    icon: "/favicon.jpg?v=2",
    shortcut: "/favicon.jpg?v=2",
    apple: "/favicon.jpg?v=2",
  },
  openGraph: {
    title: "Designoo — Maps + Design + TikTok for UAE Businesses",
    description:
      "Monthly Facebook + Instagram design, TikTok videos, and Google Maps Local SEO plans in AED. Delivered in 3 days, no hidden fees.",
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
      className={`${archivo.variable} ${playfair.variable} ${spaceGrotesk.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} ${ibmPlexArabic.variable}`}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  );
}
