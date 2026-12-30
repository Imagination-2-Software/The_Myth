import type { Metadata } from "next";
import { InnerPageHero } from "@/components/sections/InnerPageHero";
import { ReservationsSection } from "@/components/sections/ReservationsSection";

export const metadata: Metadata = {
  title: "Table Reservations | The Myth Sky Lounge",
  description:
    "Request a table reservation at The Myth Sky Lounge, Sigra, Varanasi. Open daily 3 PM to 12 AM.",
};

export default function ReservationsPage() {
  return (
    <>
      <InnerPageHero
        eyebrow="RESERVATIONS"
        line1="CLAIM YOUR"
        line2="THRONE."
        subtitle="Make the night yours."
        imageSrc="/images/menu/bar-cocktail.jpg"
        imageAlt="The Myth Sky Lounge bar and evening hospitality"
      />
      <ReservationsSection />
    </>
  );
}
