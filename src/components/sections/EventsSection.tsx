"use client";

import { useRef } from "react";
import { ArrowUpRight, Phone } from "lucide-react";
import { gsap, useGSAP, registerGsapPlugins } from "@/lib/gsap";
import { EVENTS_CONTENT, VERIFIED_EVENTS } from "@/data/events";
import { splitEventsByDate } from "@/types/event";
import { MagneticButton } from "@/components/animations/MagneticButton";

export function EventsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const marqueeTrackRef = useRef<HTMLDivElement>(null);

  const { upcoming } = splitEventsByDate(VERIFIED_EVENTS);

  useGSAP(
    () => {
      registerGsapPlugins();
      if (!sectionRef.current) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const introTl = gsap.timeline({
          scrollTrigger: {
            trigger: labelRef.current,
            start: "top 85%",
            once: true,
          },
        });

        introTl
          .from(labelRef.current, {
            opacity: 0,
            x: -20,
            duration: 0.6,
            ease: "power3.out",
          })
          .from(
            [line1Ref.current, line2Ref.current],
            {
              yPercent: 110,
              opacity: 0,
              stagger: 0.12,
              duration: 0.95,
              ease: "power4.out",
            },
            "-=0.35"
          )
          .from(
            dividerRef.current,
            {
              scaleX: 0,
              duration: 0.8,
              ease: "power3.out",
            },
            "-=0.6"
          );

        if (marqueeTrackRef.current) {
          gsap.fromTo(
            marqueeTrackRef.current,
            { xPercent: 0 },
            {
              xPercent: -12,
              ease: "none",
              scrollTrigger: {
                trigger: marqueeTrackRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.8,
              },
            }
          );
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="events"
      ref={sectionRef}
      className="relative scroll-mt-20 overflow-x-clip border-t border-[var(--border-subtle)] bg-background py-24 md:py-32 lg:py-40"
    >
      {/* PART A — CINEMATIC EVENTS INTRO */}
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16">
        <div className="max-w-3xl">
          <p
            ref={labelRef}
            className="text-xs font-medium uppercase tracking-[0.28em] text-primary"
          >
            {EVENTS_CONTENT.eyebrow}
          </p>

          <h2 className="mt-6 font-serif text-[clamp(2.5rem,5.5vw,4.75rem)] font-normal leading-[1.06] tracking-[-0.02em] text-foreground">
            <span className="block overflow-hidden pb-1">
              <span ref={line1Ref} className="block will-change-transform">
                {EVENTS_CONTENT.headlineLine1}
              </span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span
                ref={line2Ref}
                className="block italic text-primary will-change-transform"
              >
                {EVENTS_CONTENT.headlineLine2}
              </span>
            </span>
          </h2>

          <div
            ref={dividerRef}
            className="mt-8 flex w-32 origin-left items-center gap-3"
          >
            <span className="h-px flex-1 bg-[var(--border-strong)]" />
            <span className="h-1.5 w-1.5 rotate-45 border border-[#C7A46B]" />
            <span className="h-px flex-1 bg-[var(--border-strong)]" />
          </div>

          <p className="mt-8 max-w-xl text-base leading-[1.7] text-[var(--foreground-secondary)]">
            &ldquo;{EVENTS_CONTENT.tagline}&rdquo;
          </p>
        </div>

        {/* PART B — FEATURED UPCOMING EVENT OR VERIFIED EMPTY STATE */}
        {upcoming.length === 0 && (
          <div className="mt-16 grid grid-cols-1 items-center gap-10 border border-[var(--border-subtle)] bg-surface p-8 md:mt-24 md:p-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-primary">
                Upcoming Programming
              </p>
              <h3 className="mt-4 font-serif text-[clamp(1.75rem,3.5vw,2.75rem)] font-normal leading-tight text-foreground">
                {EVENTS_CONTENT.emptyStateHeading}
              </h3>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-[var(--foreground-secondary)]">
                {EVENTS_CONTENT.emptyStateCopy}
              </p>
            </div>

            <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end">
              <MagneticButton>
                <a
                  href={EVENTS_CONTENT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 bg-primary px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-background transition-colors hover:bg-[var(--primary-hover)]"
                >
                  <span>{EVENTS_CONTENT.instagramHandle}</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.5}
                  />
                </a>
              </MagneticButton>

              <a
                href="tel:+918948455656"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[var(--foreground-secondary)] transition-colors hover:text-primary"
              >
                <Phone className="h-3.5 w-3.5 text-primary" strokeWidth={1.5} />
                <span>Enquire: {EVENTS_CONTENT.enquiryPhone}</span>
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Bounded Event Marquee */}
      <div className="mt-24 overflow-hidden border-y border-[var(--border-subtle)] py-6 md:mt-32">
        <div
          ref={marqueeTrackRef}
          className="flex w-max whitespace-nowrap will-change-transform"
        >
          <span className="pr-12 font-serif text-2xl tracking-[0.22em] text-[#806044]/70 uppercase md:text-3xl">
            {EVENTS_CONTENT.marqueeText} —
          </span>
          <span
            aria-hidden="true"
            className="pr-12 font-serif text-2xl tracking-[0.22em] text-[#806044]/70 uppercase md:text-3xl"
          >
            {EVENTS_CONTENT.marqueeText} —
          </span>
        </div>
      </div>

      {/* Instagram CTA */}
      <div className="mx-auto mt-16 flex max-w-[1440px] flex-col items-center justify-center gap-3 px-5 text-center">
        <MagneticButton>
          <a
            href={EVENTS_CONTENT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-2.5 pb-1.5 font-serif text-2xl tracking-[0.08em] text-foreground transition-colors hover:text-primary md:text-3xl"
          >
            <span>{EVENTS_CONTENT.followCta}</span>
            <ArrowUpRight
              className="h-5 w-5 text-primary transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.5}
            />
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100"
            />
          </a>
        </MagneticButton>
        <p className="text-xs uppercase tracking-[0.22em] text-[var(--foreground-muted)]">
          {EVENTS_CONTENT.instagramHandle}
        </p>
      </div>
    </section>
  );
}
