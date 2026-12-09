import type { Metadata } from "next";
import "./home.css";
import { DesignooAgencyHome } from "@/components/DesignooAgencyHome";

export const metadata: Metadata = {
  title: "Designoo — Graphic Design & Brand Identity Agency",
  description:
    "Build your identity and craft your visual world. Custom logos, 3D illustrations, packaging, and brand systems.",
};

export default function HomePage() {
  return <DesignooAgencyHome />;
}
