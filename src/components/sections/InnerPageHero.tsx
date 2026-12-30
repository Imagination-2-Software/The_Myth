"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, registerGsapPlugins } from "@/lib/gsap";

interface InnerPageHeroProps {
  eyebrow: string;
  line1: string;
  line2: string;
  subtitle?: string;
  imageSrc?: string;
  imageAlt?: string;
}

export function InnerPageHero({
  eyebrow,
  line1,
  line2,
  subtitle,
  imageSrc,
  imageAlt,
}: InnerPageHeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const l1Ref = useRef<HTMLSpanElement>(null);
  const l2Ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      if (!heroRef.current) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline();
        tl.from(labelRef.current, {
          opacity: 0,
          x: -16,
          duration: 0.5,
          ease: "power3.out",
        }).from(
          [l1Ref.current, l2Ref.current],
          {
            yPercent: 105,
            opacity: 0,
            stagger: 0.1,
            duration: 0.85,
            ease: "power4.out",
          },
          "-=0.3"
        );
      });

      return () => mm.revert();
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-[52vh] items-end overflow-hidden border-b border-[var(--border-subtle)] bg-[#080809] pt-32 pb-16 md:min-h-[60vh] md:pb-24"
    >
      {imageSrc && (
        <div className="pointer-events-none absolute inset-0">
          <Image
            src={imageSrc}
            alt={imageAlt || line1}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center brightness-[0.55] saturate-[0.9]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#080809] via-[#080809]/60 to-[#080809]/40"
          />
        </div>
      )}

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 md:px-10 lg:px-16">
        <p
          ref={labelRef}
          className="text-xs font-medium uppercase tracking-[0.28em] text-primary"
        >
          {eyebrow}
        </p>

        <h1 className="mt-5 font-serif text-[clamp(2.75rem,6.5vw,5.75rem)] font-normal leading-[1.02] tracking-[-0.02em] text-foreground uppercase">
          <span className="block overflow-hidden pb-1">
            <span ref={l1Ref} className="block will-change-transform">
              {line1}
            </span>
          </span>
          <span className="block overflow-hidden pb-2">
            <span
              ref={l2Ref}
              className="block italic text-primary will-change-transform"
            >
              {line2}
            </span>
          </span>
        </h1>

        {subtitle && (
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--foreground-secondary)]">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
