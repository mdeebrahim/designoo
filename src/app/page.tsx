import type { Metadata } from "next";
import "./home.css";
import { DesignooAgencyHome } from "@/components/DesignooAgencyHome";

export const metadata: Metadata = {
  title: "Designoo — Maps + Design + TikTok for UAE Businesses",
  description:
    "Facebook + Instagram posts, TikTok videos, menus, logos, and Google Maps Top-3 Local SEO built for UAE businesses.",
};

export default function HomePage() {
  return <DesignooAgencyHome />;
}
