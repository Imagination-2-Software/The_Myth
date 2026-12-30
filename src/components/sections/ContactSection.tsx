"use client";

import { useRef } from "react";
import { ArrowUpRight, Clock, MapPin, Navigation, Phone } from "lucide-react";
import { gsap, useGSAP, registerGsapPlugins } from "@/lib/gsap";
import { BUSINESS_INFO } from "@/data/business";
import { VenueMap } from "@/components/ui/VenueMap";
import { MagneticButton } from "@/components/animations/MagneticButton";

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      if (!sectionRef.current) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: labelRef.current,
            start: "top 85%",
            once: true,
          },
        });

        tl.from(labelRef.current, {
          opacity: 0,
          x: -20,
          duration: 0.6,
          ease: "power3.out",
        }).from(
          [line1Ref.current, line2Ref.current],
          {
            yPercent: 105,
            opacity: 0,
            stagger: 0.12,
            duration: 0.9,
            ease: "power4.out",
          },
          "-=0.35"
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative scroll-mt-20 overflow-x-clip border-t border-[var(--border-subtle)] bg-surface py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Verified Address, Hours, Contact & Directions */}
          <div className="lg:col-span-5">
            <p
              ref={labelRef}
              className="text-xs font-medium uppercase tracking-[0.28em] text-primary"
            >
              FIND US
            </p>

            <h2 className="mt-5 font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-normal leading-[1.06] tracking-[-0.02em] text-foreground">
              <span className="block overflow-hidden pb-1">
                <span ref={line1Ref} className="block will-change-transform">
                  ALL ROADS
                </span>
              </span>
              <span className="block overflow-hidden pb-2">
                <span
                  ref={line2Ref}
                  className="block italic text-primary will-change-transform"
                >
                  LEAD TO MYTH.
                </span>
              </span>
            </h2>

            <div className="mt-10 space-y-6 border-t border-[var(--border-subtle)] pt-8 text-sm text-[var(--foreground-secondary)]">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  strokeWidth={1.5}
                />
                <div>
                  <p className="font-medium text-foreground">
                    {BUSINESS_INFO.shortName}
                  </p>
                  <p className="mt-1 leading-relaxed">
                    {BUSINESS_INFO.address.full}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  strokeWidth={1.5}
                />
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-primary">
                    {BUSINESS_INFO.hours.label}
                  </p>
                  <p className="mt-1 text-foreground">
                    {BUSINESS_INFO.hours.display}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  strokeWidth={1.5}
                />
                <a
                  href={BUSINESS_INFO.phone.href}
                  className="text-foreground transition-colors hover:text-primary"
                >
                  {BUSINESS_INFO.phone.display}
                </a>
              </div>

              <div className="pt-1">
                <a
                  href={BUSINESS_INFO.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.2em] text-primary transition-colors hover:text-[var(--primary-hover)]"
                >
                  <span>{BUSINESS_INFO.instagram.handle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </a>
              </div>
            </div>

            <div className="mt-10">
              <MagneticButton>
                <a
                  href={BUSINESS_INFO.maps.searchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 border border-[var(--border-strong)] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-foreground transition-colors duration-300 hover:border-primary hover:bg-primary hover:text-background"
                >
                  <Navigation className="h-4 w-4" strokeWidth={1.5} />
                  <span>GET DIRECTIONS</span>
                </a>
              </MagneticButton>
            </div>
          </div>

          {/* Right: Google Maps Integration */}
          <div className="lg:col-span-7">
            <VenueMap />
          </div>
        </div>

        {/* Closing Editorial Composition */}
        <div className="mt-24 flex flex-col items-center border-t border-[var(--border-subtle)] pt-20 text-center md:mt-32">
          <h3 className="font-serif text-[clamp(2.25rem,5vw,4.25rem)] font-normal leading-tight text-foreground">
            YOUR NIGHT{" "}
            <span className="italic text-primary">STARTS HERE.</span>
          </h3>

          <div className="mt-8">
            <MagneticButton>
              <a
                href="#reservations"
                className="group inline-flex items-center gap-2.5 bg-primary px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] text-background transition-colors hover:bg-[var(--primary-hover)]"
              >
                <span>RESERVE YOUR NIGHT</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.5}
                />
              </a>
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
