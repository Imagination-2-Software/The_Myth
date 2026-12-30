"use client";

import { useRef } from "react";
import { gsap, useGSAP, registerGsapPlugins } from "@/lib/gsap";
import { MOSAIC_TILES } from "@/data/homeMosaic";
import { MosaicImageLink } from "@/components/ui/MosaicImageLink";

export function MythMosaicSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const ivoryRef = useRef<HTMLSpanElement>(null);
  const goldRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      if (!sectionRef.current) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from([ivoryRef.current, goldRef.current], {
          yPercent: 105,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power4.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative overflow-x-clip border-t border-[var(--border-subtle)] bg-[#080809] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 md:px-10 lg:px-16">
        <h2 className="mb-10 font-serif text-[clamp(2.5rem,9vw,4rem)] font-normal leading-[1.05] tracking-[-0.02em] lg:mb-14 lg:text-[clamp(3rem,6vw,6.5rem)]">
          <span className="inline-block overflow-hidden pb-1">
            <span
              ref={ivoryRef}
              className="inline-block pr-3 text-[#F0E9DD] will-change-transform"
            >
              A night at
            </span>
          </span>
          <span className="inline-block overflow-hidden pb-1">
            <span
              ref={goldRef}
              className="inline-block pr-3 italic text-[#C7A46B] will-change-transform"
            >
              Myth.
            </span>
          </span>
        </h2>

        <div className="grid grid-cols-2 gap-3 md:gap-4 lg:h-[620px] lg:grid-cols-12 lg:grid-rows-2">
          {MOSAIC_TILES.map((tile, idx) => (
            <MosaicImageLink key={tile.id} tile={tile} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
