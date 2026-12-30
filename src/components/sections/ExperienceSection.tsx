"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP, registerGsapPlugins } from "@/lib/gsap";
import { EXPERIENCE_CONTENT } from "@/data/experience";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { MagneticButton } from "@/components/animations/MagneticButton";

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const largeParallaxRef = useRef<HTMLDivElement>(null);
  const smallParallaxRef = useRef<HTMLDivElement>(null);
  const panoWrapperRef = useRef<HTMLDivElement>(null);
  const panoImgRef = useRef<HTMLImageElement>(null);
  const panoTextRef = useRef<HTMLHeadingElement>(null);
  const watermarkRef = useRef<HTMLSpanElement>(null);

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

          // Part A: Section Label, Editorial Headline & Golden Divider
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
              y: 20,
              duration: 0.6,
              ease: "power3.out",
            })
            .from(
              [line1Ref.current, line2Ref.current],
              {
                yPercent: 110,
                opacity: 0,
                stagger: 0.12,
                duration: 1,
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

          // Part B: Multi-layer Scroll Parallax
          if (largeParallaxRef.current) {
            gsap.fromTo(
              largeParallaxRef.current,
              { y: isDesktop ? 24 : 10 },
              {
                y: isDesktop ? -24 : -10,
                ease: "none",
                scrollTrigger: {
                  trigger: largeParallaxRef.current,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.8,
                },
              }
            );
          }

          if (smallParallaxRef.current && isDesktop) {
            gsap.fromTo(
              smallParallaxRef.current,
              { y: -20 },
              {
                y: 36,
                ease: "none",
                scrollTrigger: {
                  trigger: smallParallaxRef.current,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.8,
                },
              }
            );
          }

          // Part C: Panoramic Nightlife Reveal
          if (panoImgRef.current && panoWrapperRef.current) {
            gsap.fromTo(
              panoImgRef.current,
              { scale: 1.08, opacity: 0.7 },
              {
                scale: 1,
                opacity: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: panoWrapperRef.current,
                  start: "top 85%",
                  end: "center center",
                  scrub: 0.8,
                },
              }
            );
          }

          if (panoTextRef.current && panoWrapperRef.current) {
            gsap.from(panoTextRef.current, {
              yPercent: 100,
              opacity: 0,
              duration: 0.9,
              ease: "power4.out",
              scrollTrigger: {
                trigger: panoWrapperRef.current,
                start: "top 70%",
                once: true,
              },
            });
          }

          if (watermarkRef.current && isDesktop) {
            gsap.fromTo(
              watermarkRef.current,
              { y: 30 },
              {
                y: -30,
                ease: "none",
                scrollTrigger: {
                  trigger: panoWrapperRef.current,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 1,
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
      id="experience"
      ref={sectionRef}
      className="relative scroll-mt-20 overflow-x-clip border-t border-[var(--border-subtle)] bg-background py-24 md:py-32 lg:py-40"
    >
      {/* PART A — CINEMATIC INTRO */}
      <div className="mx-auto max-w-[960px] px-5 text-center md:px-10">
        <p
          ref={labelRef}
          className="text-xs font-medium uppercase tracking-[0.28em] text-primary"
        >
          {EXPERIENCE_CONTENT.eyebrow}
        </p>

        <h2 className="mt-6 font-serif text-[clamp(2.5rem,5.5vw,4.75rem)] font-normal leading-[1.08] tracking-[-0.02em] text-foreground">
          <span className="block overflow-hidden pb-1">
            <span ref={line1Ref} className="block will-change-transform">
              {EXPERIENCE_CONTENT.headlineLine1}
            </span>
          </span>
          <span className="block overflow-hidden pb-2">
            <span
              ref={line2Ref}
              className="block italic text-primary will-change-transform"
            >
              {EXPERIENCE_CONTENT.headlineLine2}
            </span>
          </span>
        </h2>

        <div
          ref={dividerRef}
          className="mx-auto mt-8 flex w-32 origin-left items-center gap-3"
        >
          <span className="h-px flex-1 bg-[var(--border-strong)]" />
          <span className="h-1.5 w-1.5 rotate-45 border border-[#C7A46B]" />
          <span className="h-px flex-1 bg-[var(--border-strong)]" />
        </div>

        <p className="mx-auto mt-8 max-w-2xl text-base leading-[1.7] text-[var(--foreground-secondary)] md:text-lg">
          {EXPERIENCE_CONTENT.introCopy}
        </p>
      </div>

      {/* PART B — ASYMMETRIC 12-COLUMN IMAGE STORY */}
      <div className="mx-auto mt-20 grid max-w-[1440px] grid-cols-1 items-start gap-12 px-5 md:mt-28 md:px-10 lg:grid-cols-12 lg:gap-12 lg:px-16">
        <div ref={largeParallaxRef} className="lg:col-span-7 will-change-transform">
          <ImageReveal
            src={EXPERIENCE_CONTENT.images.interior.src}
            alt={EXPERIENCE_CONTENT.images.interior.alt}
            aspectClassName="aspect-[4/3]"
            sizes="(max-width: 1023px) 100vw, 58vw"
          />
        </div>

        <div
          ref={smallParallaxRef}
          className="flex flex-col justify-center lg:col-span-5 lg:mt-16 lg:-ml-6 will-change-transform"
        >
          <ImageReveal
            src={EXPERIENCE_CONTENT.images.lighting.src}
            alt={EXPERIENCE_CONTENT.images.lighting.alt}
            aspectClassName="aspect-[16/10]"
            sizes="(max-width: 1023px) 100vw, 40vw"
            className="border border-[var(--border-subtle)]"
          />

          <div className="mt-8 lg:pl-6">
            <h3 className="font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-normal leading-[1.15] text-foreground">
              {EXPERIENCE_CONTENT.storyHeading}
            </h3>

            <p className="mt-4 max-w-md text-sm leading-[1.75] text-[var(--foreground-secondary)] md:text-base">
              {EXPERIENCE_CONTENT.storyCopy}
            </p>

            <div className="mt-8">
              <MagneticButton>
                <a
                  href={EXPERIENCE_CONTENT.ctaHref}
                  className="group relative inline-flex items-center gap-2.5 pb-1.5 text-xs font-medium uppercase tracking-[0.2em] text-primary transition-colors hover:text-[var(--primary-hover)]"
                >
                  <span>{EXPERIENCE_CONTENT.ctaLabel}</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.5}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100"
                  />
                </a>
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>

      {/* PART C — IMMERSIVE NIGHTLIFE REVEAL */}
      <div
        id="experience-night"
        ref={panoWrapperRef}
        className="relative mx-auto mt-24 flex min-h-[55vh] max-w-[1440px] scroll-mt-24 items-end overflow-hidden bg-surface px-5 py-14 md:mt-36 md:min-h-[75vh] md:px-10 md:py-20 lg:px-16"
      >
        <Image
          ref={panoImgRef}
          src={EXPERIENCE_CONTENT.images.panoramic.src}
          alt={EXPERIENCE_CONTENT.images.panoramic.alt}
          fill
          sizes="100vw"
          className="object-cover object-center will-change-transform"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080809]/90 via-[#080809]/35 to-transparent"
        />

        <span
          ref={watermarkRef}
          aria-hidden="true"
          className="pointer-events-none absolute top-8 right-8 hidden font-serif text-[clamp(5rem,14vw,11rem)] leading-none tracking-[0.08em] text-[#F0E9DD]/[0.05] uppercase select-none lg:block"
        >
          MYTH
        </span>

        <div className="relative z-10 overflow-hidden">
          <h3
            ref={panoTextRef}
            className="font-serif text-[clamp(2.5rem,6vw,5.25rem)] font-normal leading-none tracking-[-0.02em] text-foreground uppercase will-change-transform"
          >
            {EXPERIENCE_CONTENT.panoramicHeading}
          </h3>
        </div>
      </div>
    </section>
  );
}
