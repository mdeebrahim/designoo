import type { Metadata } from "next";
import { DesignooLabHome } from "@/components/DesignooLabHome";

export const metadata: Metadata = {
  title: "Designoo — AI growth studio for local businesses",
  description:
    "Designoo is an AI growth studio for local businesses building local visibility engines (Google Maps + WhatsApp AI), AI-native web apps, custom Chrome extensions, and workflow automation.",
};

export default function HomePage() {
  return <DesignooLabHome />;
}
