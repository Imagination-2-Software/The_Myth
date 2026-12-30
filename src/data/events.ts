import type { MythEvent } from "@/types/event";

export const EVENTS_CONTENT = {
  eyebrow: "THE MYTH — AFTER DARK",
  headlineLine1: "THE NIGHT",
  headlineLine2: "HAS A NEW NAME.",
  tagline: "Where every night becomes a story.",
  marqueeText: "AFTER DARK — THE MYTH — VARANASI",
  emptyStateHeading: "Stay tuned for the next night.",
  emptyStateCopy:
    "Follow @themyth_skylounge for upcoming DJ nights, weekend programming, and special celebrations.",
  instagramUrl: "https://www.instagram.com/themyth_skylounge/",
  instagramHandle: "@themyth_skylounge",
  followCta: "FOLLOW THE NIGHT.",
  enquiryPhone: "+91 8948455656",
} as const;

/**
 * Populate only with verified, owner-approved events and local poster assets
 * under public/images/events/ (e.g. event-slug-YYYY-MM-DD.webp).
 */
export const VERIFIED_EVENTS: MythEvent[] = [];
