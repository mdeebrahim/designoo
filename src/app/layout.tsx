import type { Metadata, Viewport } from "next";
import { Amiri, Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const amiri = Amiri({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Designoo — Creative Video & Design Agency for Hajj & Umrah Agencies",
  description:
    "Dedicated creative studio for Hajj & Umrah travel agencies. Done-for-you short-form Reels, package posters, hotel walkthrough edits, and seasonal campaign visuals.",
  icons: {
    icon: "/favicon.jpg?v=2",
    shortcut: "/favicon.jpg?v=2",
    apple: "/favicon.jpg?v=2",
  },
  openGraph: {
    title: "Designoo — Creative Studio for Hajj & Umrah Agencies",
    description:
      "Turn pilgrimage clips and package details into high-trust Hajj & Umrah Reels, posters, and full social campaigns.",
    type: "website",
    url: "https://designoo.xyz",
  },
};

export const viewport: Viewport = {
  themeColor: "#081C15",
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
      className={`${cormorant.variable} ${jakarta.variable} ${amiri.variable}`}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  );
}
