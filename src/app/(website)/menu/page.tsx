import type { Metadata } from "next";
import { MenuHero } from "@/components/menu/MenuHero";
import { CulinarySection } from "@/components/sections/CulinarySection";
import { BarExperienceSection } from "@/components/sections/BarExperienceSection";

export const metadata: Metadata = {
  title: "Food & Drinks | The Myth Sky Lounge",
  description:
    "Explore Indian, Chinese, Tandoor, and Continental kitchens alongside the central bar at The Myth Sky Lounge, Varanasi.",
};

export default function MenuPage() {
  return (
    <>
      <MenuHero />
      <CulinarySection />
      <BarExperienceSection />
    </>
  );
}
