import type { Metadata } from "next";
import { EventsPageContent } from "@/components/events/EventsPageContent";

export const metadata: Metadata = {
  title: "DJ Nights & Events | The Myth Sky Lounge",
  description:
    "Nights in Motion — upcoming DJ nights, weekend parties, and nightlife archive at The Myth Sky Lounge, Varanasi.",
};

export default function EventsPage() {
  return <EventsPageContent />;
}
