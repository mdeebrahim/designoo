import type { Metadata } from "next";
import "./maps.css";
import { DesignooLanding } from "@/components/DesignooLanding";

export const metadata: Metadata = {
  title: "Designoo Maps — Be Found First on Google Maps",
  description:
    "48-hour Google Maps & Local SEO visibility studio in Arabic and English for Dubai, Riyadh, Abu Dhabi, Jeddah, and Doha.",
};

export default function MapsProductPage() {
  return <DesignooLanding />;
}
