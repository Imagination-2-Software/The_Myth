import type { Metadata } from "next";
import { InnerPageHero } from "@/components/sections/InnerPageHero";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Contact & Location | The Myth Sky Lounge",
  description:
    "Find The Myth Sky Lounge at 5th Floor, Sigra, Opposite IP Mall, Above Big Bazaar, Varanasi. Open daily 3 PM – 12 AM.",
};

export default function ContactPage() {
  return (
    <>
      <InnerPageHero
        eyebrow="FIND US"
        line1="ALL ROADS"
        line2="LEAD TO MYTH."
        subtitle="5th Floor, Sigra, Opposite IP Mall, Above Big Bazaar, Varanasi."
        imageSrc="/images/interior/myth-lounge-interior.jpg"
        imageAlt="The Myth Sky Lounge, Sigra, Varanasi"
      />
      <ContactSection />
    </>
  );
}
