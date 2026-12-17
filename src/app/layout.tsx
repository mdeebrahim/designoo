import type { Metadata, Viewport } from "next";
import { Amiri, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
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
    "Reels, short videos, package posters, and seasonal launch creatives built exclusively for Hajj & Umrah travel agencies.",
  icons: {
    icon: "/favicon.jpg?v=2",
    shortcut: "/favicon.jpg?v=2",
    apple: "/favicon.jpg?v=2",
  },
  openGraph: {
    title: "Designoo — Creative Studio for Hajj & Umrah Agencies",
    description:
      "Turn pilgrimage clips and package details into high-trust Hajj & Umrah Reels, flyers, and social campaigns.",
    type: "website",
    url: "https://designoo.xyz",
  },
};

export const viewport: Viewport = {
  themeColor: "#0F2F24",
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
      className={`${jakarta.variable} ${amiri.variable}`}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  );
}
