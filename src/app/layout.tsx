import type { Metadata, Viewport } from "next";
import { Archivo_Black, Inter_Tight } from "next/font/google";
import "./globals.css";

const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-archivo-black",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-inter-tight",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Designoo — Detail in Motion | NZ Detailing Reels Studio",
  description:
    "We make detailing un-skippable. Send raw phone clips, get 12 ready-to-post Reels in 7 days for NZ detailing studios.",
  icons: {
    icon: "/favicon.jpg?v=2",
    shortcut: "/favicon.jpg?v=2",
    apple: "/favicon.jpg?v=2",
  },
  openGraph: {
    title: "Designoo — Detail in Motion",
    description:
      "You send phone clips. We turn them into 12 Reels in 7 days. No login needed.",
    type: "website",
    url: "https://designoo.xyz",
  },
};

export const viewport: Viewport = {
  themeColor: "#FFF8EC",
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
      className={`${archivoBlack.variable} ${interTight.variable}`}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  );
}
