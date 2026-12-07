import type { Metadata } from "next";
import { DesignooLabHome } from "@/components/DesignooLabHome";

export const metadata: Metadata = {
  title: "Designoo — AI Growth & Infrastructure Lab",
  description:
    "Designoo is an AI Growth & Infrastructure Lab building local visibility engines (Google Maps + WhatsApp AI), AI-native web apps, custom Chrome extensions, and workflow automation.",
};

export default function HomePage() {
  return <DesignooLabHome />;
}
