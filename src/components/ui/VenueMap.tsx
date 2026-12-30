"use client";

import { useState } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";

export function VenueMap() {
  const [isInteractive, setIsInteractive] = useState(false);

  return (
    <div className="relative border border-[var(--border-strong)] bg-surface p-2">
      <div className="relative h-[340px] w-full overflow-hidden bg-background md:h-[540px]">
        <iframe
          title="The Myth Sky Lounge, Sigra, Varanasi — Map"
          src={BUSINESS_INFO.maps.embedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className={`h-full w-full border-0 transition-opacity duration-300 ${
            isInteractive ? "pointer-events-auto" : "pointer-events-none"
          }`}
        />

        {!isInteractive && (
          <div className="absolute inset-x-0 bottom-4 flex justify-center px-4">
            <button
              type="button"
              onClick={() => setIsInteractive(true)}
              className="border border-[#C7A46B]/80 bg-[#080809]/85 px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F0E9DD] backdrop-blur-sm transition-colors hover:bg-primary hover:text-background"
            >
              Interact with map
            </button>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 px-2 pt-3 pb-1 text-xs">
        <span className="inline-flex items-center gap-2 text-[var(--foreground-muted)]">
          <MapPin className="h-3.5 w-3.5 text-primary" strokeWidth={1.5} />
          5th Floor, Sigra, Opposite IP Mall, Varanasi
        </span>
        <a
          href={BUSINESS_INFO.maps.searchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-medium uppercase tracking-[0.18em] text-primary transition-colors hover:text-[var(--primary-hover)]"
        >
          <span>Open in Google Maps</span>
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
        </a>
      </div>
    </div>
  );
}
