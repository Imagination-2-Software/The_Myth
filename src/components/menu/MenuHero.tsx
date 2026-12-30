"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, registerGsapPlugins } from "@/lib/gsap";

const FEAST_CHARS = "FEAST.".split("");

export function MenuHero() {
  const heroRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const textGroupRef = useRef<HTMLDivElement>(null);
  const theRef = useRef<HTMLParagraphElement>(null);
  const charsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const shimmerRef = useRef<HTMLSpanElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      if (!heroRef.current || !imgRef.current) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const charEls = charsRef.current.filter(
          (el): el is HTMLSpanElement => el !== null
        );

        const tl = gsap.timeline();

        tl.from(imgRef.current, {
          scale: 1.04,
          duration: 1.5,
          ease: "power3.out",
        })
          .fromTo(
            theRef.current,
            { opacity: 0, letterSpacing: "0.65em" },
            {
              opacity: 1,
              letterSpacing: "0.45em",
              duration: 0.45,
              ease: "power3.out",
            },
            0
          )
          .fromTo(
            charEls,
            { yPercent: 105, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.75,
              stagger: 0.08,
              ease: "power4.out",
            },
            0.15
          )
          .fromTo(
            subRef.current,
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
            0.9
          );

        if (shimmerRef.current) {
          tl.fromTo(
            shimmerRef.current,
            { xPercent: -120, opacity: 0 },
            {
              xPercent: 120,
              opacity: 0.45,
              duration: 0.85,
              ease: "power2.inOut",
            },
            1.1
          ).to(shimmerRef.current, { opacity: 0, duration: 0.25 }, "-=0.2");
        }

        if (textGroupRef.current) {
          gsap.to(textGroupRef.current, {
            yPercent: -14,
            opacity: 0.3,
            ease: "none",
            scrollTrigger: {
              trigger: heroRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.8,
            },
          });
        }
      });

      return () => mm.revert();
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-[56vh] items-center overflow-hidden border-b border-[var(--border-subtle)] bg-[#080809] pt-24 pb-12 md:min-h-[64vh]"
    >
      <div className="pointer-events-none absolute inset-0">
        <Image
          ref={imgRef}
          src="/images/menu/menu-hero-banner.jpg"
          alt="The Myth Sky Lounge culinary spread"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_right] opacity-100 will-change-transform"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 md:px-10 lg:px-16">
        <div
          ref={textGroupRef}
          className="w-full max-w-[85%] md:max-w-[45%] lg:max-w-[38%] will-change-transform"
        >
          <p
            ref={theRef}
            className="font-serif text-[clamp(1.125rem,2vw,1.75rem)] font-normal uppercase tracking-[0.45em] text-[#C7A46B]"
          >
            THE
          </p>

          <div className="relative mt-2 overflow-hidden">
            <h1
              aria-label="FEAST."
              className="font-serif text-[clamp(3.75rem,8.5vw,9.5rem)] font-normal uppercase leading-[0.88] tracking-[-0.02em] text-[#F0E9DD]"
            >
              {FEAST_CHARS.map((char, idx) => (
                <span
                  key={idx}
                  ref={(el) => {
                    charsRef.current[idx] = el;
                  }}
                  className="inline-block will-change-transform"
                >
                  {char}
                </span>
              ))}
            </h1>
            <span
              ref={shimmerRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#E5C58B]/35 to-transparent opacity-0 mix-blend-screen"
            />
          </div>

          <p
            ref={subRef}
            className="mt-4 font-serif text-[clamp(1.125rem,2vw,1.625rem)] italic tracking-[0.06em] text-[#C7A46B]"
          >
            Kitchen &amp; Bar
          </p>
        </div>
      </div>
    </section>
  );
}
