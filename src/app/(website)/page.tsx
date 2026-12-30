import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { MythMosaicSection } from "@/components/sections/MythMosaicSection";

export const metadata: Metadata = {
  title: "The Myth Sky Lounge | Premium Dining & Nightlife in Varanasi",
  description:
    "Where Every Night Becomes a Story. Modern Egyptian luxury, rooftop dining, and underground nightlife in Sigra, Varanasi.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MythMosaicSection />
    </>
  );
}
