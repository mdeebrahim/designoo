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
  title: "Designoo — Creative Video, Reels & Poster Studio for Hajj & Umrah Agencies",
  description:
    "All-inclusive creative marketing, short-form Reels editing, package posters, and Ramadan/Hajj launch campaigns built exclusively for Hajj & Umrah agencies.",
  icons: {
    icon: "/favicon.jpg?v=2",
    shortcut: "/favicon.jpg?v=2",
    apple: "/favicon.jpg?v=2",
  },
  openGraph: {
    title: "Designoo — Hajj & Umrah Creative Agency",
    description:
      "Dignified short-form Reels, WhatsApp package flyers, and full campaign design built exclusively for Hajj & Umrah tour operators.",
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
  return (
    <html lang="en" className={`${inter.variable} ${amiri.variable}`} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
