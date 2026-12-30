"use client";

import { useRef } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { gsap, useGSAP, registerGsapPlugins } from "@/lib/gsap";

const HEADLINE_WORDS = ["FEEL", "THE", "NIGHT."];

export function ExperienceHero() {
  const heroRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const outlineRef = useRef<HTMLDivElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const orbitPathRef = useRef<SVGEllipseElement>(null);
  const orbitDotRef = useRef<SVGCircleElement>(null);
  const scrollBtnRef = useRef<HTMLAnchorElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      if (!heroRef.current) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop:
            "(min-width: 1024px) and (hover: hover) and (prefers-reduced-motion: no-preference)",
          isMobile:
            "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        },
        (context) => {
          const { isDesktop } = context.conditions as {
            isDesktop: boolean;
            isMobile: boolean;
          };

          const words = wordRefs.current.filter(
            (el): el is HTMLSpanElement => el !== null
          );

          const tl = gsap.timeline();

          // A. Background Image (0.0–0.9s)
          tl.fromTo(
            bgRef.current,
            { scale: 1.065, opacity: 0.7 },
            { scale: 1, opacity: 1, duration: 0.9, ease: "power3.out" },
            0
          )
            // B. Outline NIGHT text (0.1–1.1s)
            .fromTo(
              outlineRef.current,
              { y: 30, opacity: 0 },
              { y: 0, opacity: 1, duration: 1.0, ease: "power3.out" },
              0.1
            )
            // C. Main Headline FEEL THE NIGHT. (0.35–1.25s)
            .fromTo(
              words,
              { yPercent: 105, opacity: 0 },
              {
                yPercent: 0,
                opacity: 1,
                duration: 0.85,
                stagger: 0.08,
                ease: "power4.out",
              },
              0.35
            );

          // D. Golden Orbit stroke draw (0.5–1.8s)
          if (orbitPathRef.current) {
            const len = orbitPathRef.current.getTotalLength();
            gsap.set(orbitPathRef.current, {
              strokeDasharray: len,
              strokeDashoffset: len,
            });
            tl.to(
              orbitPathRef.current,
              { strokeDashoffset: 0, duration: 1.3, ease: "power2.out" },
              0.5
            );
          }

          // E. Golden Light Point (1.1–1.9s)
          if (orbitDotRef.current) {
            tl.fromTo(
              orbitDotRef.current,
              { opacity: 0, scale: 0.5 },
              { opacity: 1, scale: 1, duration: 0.6, ease: "power3.out" },
              1.1
            );
          }

          // F. Scroll Button (1.5–2.0s)
          tl.fromTo(
            scrollBtnRef.current,
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" },
            1.5
          );

          // ScrollTrigger parallax
          gsap.to(bgRef.current, {
            yPercent: isDesktop ? 8 : 3,
            ease: "none",
            scrollTrigger: {
              trigger: heroRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.8,
            },
          });

          gsap.to(outlineRef.current, {
            yPercent: isDesktop ? -14 : -5,
            ease: "none",
            scrollTrigger: {
              trigger: heroRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.8,
            },
          });

          // Desktop cursor parallax (6–10px)
          if (isDesktop && bgRef.current && outlineRef.current && heroRef.current) {
            const bgX = gsap.quickTo(bgRef.current, "x", {
              duration: 0.6,
              ease: "power3.out",
            });
            const bgY = gsap.quickTo(bgRef.current, "y", {
              duration: 0.6,
              ease: "power3.out",
            });
            const outX = gsap.quickTo(outlineRef.current, "x", {
              duration: 0.6,
              ease: "power3.out",
            });

            const onMouseMove = (e: MouseEvent) => {
              const normX = (e.clientX / window.innerWidth - 0.5) * 2;
              const normY = (e.clientY / window.innerHeight - 0.5) * 2;
              bgX(normX * -8);
              bgY(normY * -8);
              outX(normX * 10);
            };

            const el = heroRef.current;
            el.addEventListener("mousemove", onMouseMove);
            return () => el.removeEventListener("mousemove", onMouseMove);
          }
        }
      );

      return () => mm.revert();
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-[#080809] pt-20"
    >
      {/* Layer 1: Full-width Nightclub Photograph */}
      <div
        ref={bgRef}
        className="pointer-events-none absolute inset-0 scale-105 will-change-transform"
      >
        <Image
          src="/images/experience/feel-the-night.jpg"
          alt="DJ and party crowd at The Myth Sky Lounge, Varanasi"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_right]"
        />
        {/* Layer 2: Restrained localized contrast gradient */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#080809]/65 via-[#080809]/25 to-transparent"
        />
      </div>

      {/* Layer 3: Oversized Golden Outline NIGHT */}
      <div
        ref={outlineRef}
        aria-hidden="true"
        style={{
          color: "transparent",
          WebkitTextStroke: "1px rgba(199, 164, 107, 0.55)",
        }}
        className="pointer-events-none absolute inset-x-0 top-1/2 z-10 -translate-y-1/2 px-4 text-center font-serif text-[clamp(5.5rem,21vw,22rem)] font-normal uppercase leading-none tracking-[-0.02em] select-none will-change-transform"
      >
        NIGHT
      </div>

      {/* Layer 4: Thin Golden Elliptical Orbit */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 600"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full opacity-80"
      >
        <ellipse
          ref={orbitPathRef}
          cx="620"
          cy="300"
          rx="410"
          ry="180"
          transform="rotate(-16 620 300)"
          fill="none"
          stroke="#C7A46B"
          strokeWidth="1"
        />
        <circle
          ref={orbitDotRef}
          cx="820"
          cy="145"
          r="5"
          fill="#E5C58B"
        />
      </svg>

      {/* Layer 5: Solid Ivory Foreground Headline */}
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-5 md:px-10 lg:px-16">
        <h1 className="font-serif text-[clamp(2.5rem,6vw,7rem)] font-normal uppercase leading-[1.02] tracking-[-0.01em] text-[#F0E9DD] drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]">
          {HEADLINE_WORDS.map((word, idx) => (
            <span
              key={word}
              className="mr-[0.28em] inline-block overflow-hidden pb-1 last:mr-0"
            >
              <span
                ref={(el) => {
                  wordRefs.current[idx] = el;
                }}
                className="inline-block will-change-transform"
              >
                {word}
              </span>
            </span>
          ))}
        </h1>
      </div>

      {/* Layer 6: Bottom-Center Circular Scroll Button */}
      <a
        ref={scrollBtnRef}
        href="#experience"
        aria-label="Scroll to experience"
        className="absolute bottom-8 left-1/2 z-20 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full border border-[#C7A46B]/80 bg-[#080809]/50 text-[#F0E9DD] transition-colors duration-300 hover:border-[#C7A46B] hover:bg-[#C7A46B] hover:text-[#080809]"
      >
        <ChevronDown className="h-4 w-4" strokeWidth={1.5} />
      </a>
    </section>
  );
}
