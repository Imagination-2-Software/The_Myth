import type { Metadata } from "next";
import { ExperienceHero } from "@/components/experience/ExperienceHero";
import { ExperienceSection } from "@/components/sections/ExperienceSection";

export const metadata: Metadata = {
  title: "The Experience | The Myth Sky Lounge",
  description:
    "Step beyond the ordinary at The Myth Sky Lounge, Sigra, Varanasi. Architectural shadow, warm golden light, and nocturnal sound.",
};

export default function ExperiencePage() {
  return (
    <>
      <ExperienceHero />
      <ExperienceSection />
    </>
  );
}
