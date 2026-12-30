"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP, registerGsapPlugins } from "@/lib/gsap";

export function SunsetToMidnightSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const crimsonLayerRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const leftPanelRef = useRef<HTMLAnchorElement>(null);
  const rightPanelRef = useRef<HTMLAnchorElement>(null);
  const leftParallaxRef = useRef<HTMLDivElement>(null);
  const rightParallaxRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      if (!sectionRef.current) return;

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

          // Headline reveal
          gsap.from([line1Ref.current, line2Ref.current], {
            yPercent: 105,
            opacity: 0,
            stagger: 0.12,
            duration: 0.9,
            ease: "power4.out",
            scrollTrigger: {
              trigger: line1Ref.current,
              start: "top 85%",
              once: true,
            },
          });

          // Split geometric mask reveals
          if (leftPanelRef.current) {
            gsap.from(leftPanelRef.current, {
              clipPath: "inset(0% 100% 0% 0%)",
              opacity: 0,
              duration: 1.05,
              ease: "power3.out",
              scrollTrigger: {
                trigger: leftPanelRef.current,
                start: "top 82%",
                once: true,
              },
            });
          }

          if (rightPanelRef.current) {
            gsap.from(rightPanelRef.current, {
              clipPath: "inset(0% 0% 0% 100%)",
              opacity: 0,
              duration: 1.05,
              delay: 0.12,
              ease: "power3.out",
              scrollTrigger: {
                trigger: rightPanelRef.current,
                start: "top 82%",
                once: true,
              },
            });
          }

          // Subtle ambient mood transition (amber -> deep crimson)
          if (crimsonLayerRef.current) {
            gsap.fromTo(
              crimsonLayerRef.current,
              { opacity: 0 },
              {
                opacity: 0.45,
                ease: "none",
                scrollTrigger: {
                  trigger: sectionRef.current,
                  start: "top center",
                  end: "bottom center",
                  scrub: 0.8,
                },
              }
            );
          }

          // Multi-layer image parallax on desktop
          if (isDesktop && leftParallaxRef.current && rightParallaxRef.current) {
            gsap.fromTo(
              leftParallaxRef.current,
              { y: 20 },
              {
                y: -20,
                ease: "none",
                scrollTrigger: {
                  trigger: sectionRef.current,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.8,
                },
              }
            );

            gsap.fromTo(
              rightParallaxRef.current,
              { y: -20 },
              {
                y: 20,
                ease: "none",
                scrollTrigger: {
                  trigger: sectionRef.current,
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
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative overflow-x-clip border-t border-[var(--border-subtle)] bg-[#080809] py-24 md:py-32"
    >
      {/* Subtle Amber-to-Crimson Ambient Layers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(199,164,107,0.08)_0%,transparent_65%)]"
      />
      <div
        ref={crimsonLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(100,30,43,0.18)_0%,transparent_65%)] opacity-0"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16">
        {/* Minimal Editorial Headline */}
        <h2 className="mb-12 font-serif text-[clamp(2.5rem,5.5vw,4.75rem)] font-normal leading-[1.06] tracking-[-0.02em] text-foreground md:mb-16">
          <span className="block overflow-hidden pb-1">
            <span ref={line1Ref} className="block will-change-transform">
              Two sides.
            </span>
          </span>
          <span className="block overflow-hidden pb-2">
            <span
              ref={line2Ref}
              className="block italic text-primary will-change-transform"
            >
              One Myth.
            </span>
          </span>
        </h2>

        {/* Dual-Experience Split-Screen */}
        <div className="group/grid relative grid grid-cols-1 gap-px bg-[var(--border-strong)] lg:grid-cols-2">
          {/* LEFT PANEL — SUNSET -> /menu */}
          <Link
            ref={leftPanelRef}
            href="/menu"
            className="group relative flex h-[52vh] min-h-[360px] items-end overflow-hidden bg-surface p-8 transition-opacity duration-500 lg:h-[68vh] lg:p-12 lg:group-hover/grid:opacity-75 lg:hover:!opacity-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C7A46B]"
          >
            <div
              ref={leftParallaxRef}
              className="pointer-events-none absolute inset-0 scale-110 will-change-transform"
            >
              <Image
                src="/images/home/myth-sunset.jpg"
                alt="Sunset rooftop dining atmosphere"
                fill
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover object-center transition-transform duration-700 ease-out lg:group-hover:scale-[1.04]"
              />
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080809]/90 via-[#080809]/30 to-transparent"
            />

            <div className="relative z-10">
              <h3 className="font-serif text-[clamp(2.25rem,4vw,3.75rem)] font-normal leading-none tracking-[-0.01em] text-foreground uppercase">
                SUNSET.
              </h3>
              <span className="mt-4 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-primary transition-colors group-hover:text-[var(--primary-hover)]">
                <span>EXPLORE DINING</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.5}
                />
              </span>
            </div>
          </Link>

          {/* RIGHT PANEL — AFTER DARK -> /events */}
          <Link
            ref={rightPanelRef}
            href="/events"
            className="group relative flex h-[52vh] min-h-[360px] items-end overflow-hidden bg-surface p-8 transition-opacity duration-500 lg:h-[68vh] lg:p-12 lg:group-hover/grid:opacity-75 lg:hover:!opacity-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C7A46B]"
          >
            <div
              ref={rightParallaxRef}
              className="pointer-events-none absolute inset-0 scale-110 will-change-transform"
            >
              <Image
                src="/images/home/myth-after-dark.jpg"
                alt="After Dark DJ performance and nightlife crowd"
                fill
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover object-center transition-transform duration-700 ease-out lg:group-hover:scale-[1.04]"
              />
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080809]/90 via-[#080809]/30 to-transparent"
            />

            <div className="relative z-10">
              <h3 className="font-serif text-[clamp(2.25rem,4vw,3.75rem)] font-normal leading-none tracking-[-0.01em] text-foreground uppercase">
                AFTER DARK.
              </h3>
              <span className="mt-4 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-primary transition-colors group-hover:text-[var(--primary-hover)]">
                <span>EXPLORE NIGHTLIFE</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.5}
                />
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
