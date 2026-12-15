import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Designoo — Done-For-You Video & Social Media Agency for Car Detailing Studios",
  description:
    "Done-for-you short-form video, Reels editing, and social media management built exclusively for car detailing studios. Turn bay clips into ceramic, correction, and PPF bookings.",
  icons: {
    icon: "/favicon.jpg?v=2",
    shortcut: "/favicon.jpg?v=2",
    apple: "/favicon.jpg?v=2",
  },
  openGraph: {
    title: "Designoo — Done-For-You Car Detailing Marketing Agency",
    description:
      "You film raw bay clips on your phone. We handle editing, hooks, covers, captions, and full done-for-you posting across Reels, TikTok, and Shorts.",
    type: "website",
    url: "https://designoo.xyz",
  },
};

export const viewport: Viewport = {
  themeColor: "#F9F7F7",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={poppins.variable} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
