"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, MapPin, Phone } from "lucide-react";
import { gsap, useGSAP, registerGsapPlugins } from "@/lib/gsap";
import { BUSINESS_INFO } from "@/data/business";
import { MagneticButton } from "@/components/animations/MagneticButton";

const FOOTER_LINKS = [
  { label: "Home", href: "/" },
  { label: "Experience", href: "/experience" },
  { label: "Menu", href: "/menu" },
  { label: "Events", href: "/events" },
  { label: "Gallery", href: "/gallery" },
  { label: "Reservations", href: "/reservations" },
  { label: "Contact", href: "/contact" },
] as const;

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const ctaLabelRef = useRef<HTMLParagraphElement>(null);
  const ctaLine1Ref = useRef<HTMLSpanElement>(null);
  const ctaLine2Ref = useRef<HTMLSpanElement>(null);
  const ornamentRef = useRef<HTMLDivElement>(null);
  const wordmarkParallaxRef = useRef<HTMLDivElement>(null);
  const wordmarkTheRef = useRef<HTMLSpanElement>(null);
  const wordmarkMythRef = useRef<HTMLSpanElement>(null);
  const wordmarkSubRef = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      if (!footerRef.current) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop:
            "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
          isMobile:
            "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        },
        (context) => {
          const { isDesktop } = context.conditions as {
            isDesktop: boolean;
            isMobile: boolean;
          };

          // Part A: Closing CTA Reveal
          const ctaTl = gsap.timeline({
            scrollTrigger: {
              trigger: ctaLabelRef.current,
              start: "top 85%",
              once: true,
            },
          });

          ctaTl
            .from(ctaLabelRef.current, {
              opacity: 0,
              x: -20,
              duration: 0.6,
              ease: "power3.out",
            })
            .from(
              [ctaLine1Ref.current, ctaLine2Ref.current],
              {
                yPercent: 105,
                opacity: 0,
                stagger: 0.12,
                duration: 0.9,
                ease: "power4.out",
              },
              "-=0.35"
            );

          // Part C: Ornament & Monumental Wordmark Reveal
          if (ornamentRef.current) {
            gsap.from(ornamentRef.current, {
              scaleX: 0,
              opacity: 0,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: {
                trigger: ornamentRef.current,
                start: "top 90%",
                once: true,
              },
            });
          }

          const wordmarkTl = gsap.timeline({
            scrollTrigger: {
              trigger: wordmarkParallaxRef.current,
              start: "top 88%",
              once: true,
            },
          });

          wordmarkTl
            .from(wordmarkTheRef.current, {
              yPercent: 105,
              opacity: 0,
              duration: 0.7,
              ease: "power4.out",
            })
            .from(
              wordmarkMythRef.current,
              {
                yPercent: 105,
                opacity: 0,
                duration: 0.9,
                ease: "power4.out",
              },
              "-=0.5"
            )
            .from(
              wordmarkSubRef.current,
              {
                opacity: 0,
                y: 10,
                duration: 0.6,
                ease: "power3.out",
              },
              "-=0.4"
            );

          // Subtle Wordmark Parallax on Desktop
          if (isDesktop && wordmarkParallaxRef.current) {
            gsap.fromTo(
              wordmarkParallaxRef.current,
              { y: 20 },
              {
                y: -30,
                ease: "none",
                scrollTrigger: {
                  trigger: wordmarkParallaxRef.current,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.8,
                },
              }
            );
          }
        }
      );

      return () => mm.revert();
    },
    { scope: footerRef }
  );

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      ref={footerRef}
      className="relative overflow-x-clip border-t border-[var(--border-subtle)] bg-[#080809] pt-24 pb-10 md:pt-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16">
        {/* PART A — CINEMATIC CLOSING CTA */}
        <div className="flex flex-col justify-between gap-10 border-b border-[var(--border-subtle)] pb-20 lg:flex-row lg:items-end">
          <div>
            <p
              ref={ctaLabelRef}
              className="text-xs font-medium uppercase tracking-[0.28em] text-primary"
            >
              UNTIL THE NEXT NIGHT
            </p>

            <h2 className="mt-5 font-serif text-[clamp(2.75rem,6vw,5.5rem)] font-normal leading-[1.02] tracking-[-0.02em] text-foreground">
              <span className="block overflow-hidden pb-1">
                <span ref={ctaLine1Ref} className="block will-change-transform">
                  THE NIGHT
                </span>
              </span>
              <span className="block overflow-hidden pb-2">
                <span
                  ref={ctaLine2Ref}
                  className="block italic text-primary will-change-transform"
                >
                  NEVER ENDS.
                </span>
              </span>
            </h2>

            <p className="mt-5 text-sm text-[var(--foreground-secondary)]">
              &ldquo;{BUSINESS_INFO.tagline}&rdquo;
            </p>
          </div>

          <MagneticButton strength={0.22}>
            <Link
              href="/reservations"
              aria-label="Reserve a table"
              className="group flex h-24 w-24 flex-col items-center justify-center gap-1 rounded-full border border-[#C7A46B]/80 bg-transparent text-[#F0E9DD] transition-all duration-500 hover:border-[#C7A46B] hover:bg-[#C7A46B] hover:text-[#080809] lg:h-32 lg:w-32"
            >
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 lg:h-5 lg:w-5"
                strokeWidth={1.5}
              />
              <span className="text-[10px] font-medium uppercase tracking-[0.22em]">
                Reserve
              </span>
            </Link>
          </MagneticButton>
        </div>

        {/* PART B — EDITORIAL FOOTER NAVIGATION */}
        <div className="grid grid-cols-1 gap-12 py-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-primary">
              EXPLORE.
            </p>
            <nav
              aria-label="Footer Navigation"
              className="mt-6 flex flex-col gap-3"
            >
              {FOOTER_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="group relative inline-flex w-fit items-center gap-2 text-sm uppercase tracking-[0.18em] text-[var(--foreground-secondary)] transition-all duration-300 hover:translate-x-1.5 hover:text-primary"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    strokeWidth={1.5}
                  />
                </Link>
              ))}
            </nav>
          </div>

          <div className="md:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-primary">
              FIND US.
            </p>
            <div className="mt-6 space-y-3 text-sm leading-relaxed text-[var(--foreground-secondary)]">
              <p className="font-medium text-foreground">
                {BUSINESS_INFO.name}
              </p>
              <p>{BUSINESS_INFO.address.full}</p>
              <p>{BUSINESS_INFO.hours.display}</p>
              <p>
                <a
                  href={BUSINESS_INFO.phone.href}
                  className="text-foreground transition-colors hover:text-primary"
                >
                  {BUSINESS_INFO.phone.display}
                </a>
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start gap-4 md:col-span-3 md:items-end">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-primary">
              CONNECT.
            </p>
            <div className="mt-2 flex items-center gap-3">
              <a
                href={BUSINESS_INFO.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </a>
              <a
                href={BUSINESS_INFO.phone.href}
                aria-label="Call The Myth Sky Lounge"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Phone className="h-4 w-4" strokeWidth={1.5} />
              </a>
              <a
                href={BUSINESS_INFO.maps.searchUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open in Google Maps"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <MapPin className="h-4 w-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>

        {/* PART C — EGYPTIAN GEOMETRIC ORNAMENT & MONUMENTAL WORDMARK */}
        <div
          ref={ornamentRef}
          aria-hidden="true"
          className="mx-auto my-8 flex w-full max-w-md items-center gap-4"
        >
          <span className="h-px flex-1 bg-[var(--border-strong)]" />
          <span className="h-2 w-2 rotate-45 border border-[#C7A46B]" />
          <span className="h-px flex-1 bg-[var(--border-strong)]" />
        </div>

        <div
          ref={wordmarkParallaxRef}
          className="py-10 text-center will-change-transform"
        >
          <div
            aria-label="THE MYTH."
            className="font-serif font-normal uppercase leading-[0.88] tracking-[-0.02em]"
          >
            <span className="block overflow-hidden">
              <span
                ref={wordmarkTheRef}
                className="inline-block pr-4 text-[clamp(2.5rem,7vw,6.5rem)] italic text-[#C7A46B] will-change-transform"
              >
                THE
              </span>
            </span>
            <span className="block overflow-hidden">
              <span
                ref={wordmarkMythRef}
                className="inline-block text-[clamp(4rem,16vw,15rem)] text-[#F0E9DD] will-change-transform"
              >
                MYTH<span className="text-[#C7A46B]">.</span>
              </span>
            </span>
          </div>

          <p
            ref={wordmarkSubRef}
            className="mt-4 text-xs font-medium uppercase tracking-[0.32em] text-[var(--foreground-muted)]"
          >
            SKY LOUNGE — VARANASI
          </p>
        </div>

        {/* PART D — COPYRIGHT & BACK TO TOP */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--foreground-muted)]">
          <p>&copy; {new Date().getFullYear()} The Myth Sky Lounge.</p>

          <button
            type="button"
            onClick={handleBackToTop}
            className="group inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--foreground-secondary)] transition-colors hover:text-primary"
          >
            <span>BACK TO TOP</span>
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
              strokeWidth={1.5}
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
