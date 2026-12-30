import type { Metadata } from "next";
import { InnerPageHero } from "@/components/sections/InnerPageHero";
import { InstagramGallerySection } from "@/components/sections/InstagramGallerySection";

export const metadata: Metadata = {
  title: "Gallery | The Myth Sky Lounge",
  description:
    "Real nights and unforgettable moments from @themyth_skylounge in Sigra, Varanasi.",
};

export default function GalleryPage() {
  return (
    <>
      <InnerPageHero
        eyebrow="SOCIAL EXPERIENCE"
        line1="THE MYTH."
        line2="UNFILTERED."
        subtitle="Real nights. Unforgettable moments."
        imageSrc="/images/hero/myth-club-hero.jpg"
        imageAlt="Nightlife atmosphere at The Myth Sky Lounge"
      />
      <InstagramGallerySection />
    </>
  );
}
