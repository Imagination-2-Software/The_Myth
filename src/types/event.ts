export interface MythEvent {
  id: string;
  slug: string;
  title: string;
  description: string;
  /** ISO 8601 timestamp with explicit timezone offset, e.g. 2026-12-31T21:00:00+05:30 */
  startsAt: string;
  endsAt?: string;
  artistName?: string;
  poster: {
    src: string;
    alt: string;
  };
  instagramUrl: string;
  bookingUrl?: string;
  verificationStatus: "verified" | "pending";
  sourceVerifiedAt: string;
}

export function splitEventsByDate(
  events: MythEvent[],
  now: Date = new Date()
): { upcoming: MythEvent[]; past: MythEvent[] } {
  const verified = events.filter((e) => e.verificationStatus === "verified");
  const nowMs = now.getTime();

  const upcoming = verified
    .filter((e) => new Date(e.endsAt ?? e.startsAt).getTime() >= nowMs)
    .sort(
      (a, b) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime()
    );

  const past = verified
    .filter((e) => new Date(e.endsAt ?? e.startsAt).getTime() < nowMs)
    .sort(
      (a, b) => new Date(b.startsAt).getTime() - new Date(a.startsAt).getTime()
    );

  return { upcoming, past };
}
