"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP, registerGsapPlugins } from "@/lib/gsap";
import { BAR_CONTENT } from "@/data/culinary";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { MagneticButton } from "@/components/animations/MagneticButton";

export function BarExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const imageParallaxRef = useRef<HTMLDivElement>(null);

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

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: labelRef.current,
              start: "top 85%",
              once: true,
            },
          });

          tl.from(labelRef.current, {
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

          if (imageParallaxRef.current) {
            gsap.fromTo(
              imageParallaxRef.current,
              { y: isDesktop ? 24 : 10 },
              {
                y: isDesktop ? -24 : -10,
                ease: "none",
                scrollTrigger: {
                  trigger: imageParallaxRef.current,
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
      id="bar"
      ref={sectionRef}
      className="relative scroll-mt-20 overflow-x-clip border-t border-[var(--border-subtle)] bg-surface py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-5 md:px-10 lg:grid-cols-12 lg:gap-16 lg:px-16">
        {/* Left: Large Bar & Interior Photography */}
        <div
          ref={imageParallaxRef}
          className="lg:col-span-7 will-change-transform"
        >
          <ImageReveal
            src={BAR_CONTENT.image.src}
            alt={BAR_CONTENT.image.alt}
            aspectClassName="aspect-[4/3]"
            sizes="(max-width: 1023px) 100vw, 58vw"
          />
        </div>

        {/* Right: Editorial Typography */}
        <div className="lg:col-span-5">
          <p
            ref={labelRef}
            className="text-xs font-medium uppercase tracking-[0.28em] text-primary"
          >
            {BAR_CONTENT.eyebrow}
          </p>

          <h2 className="mt-6 font-serif text-[clamp(2.5rem,5vw,4.25rem)] font-normal leading-[1.08] tracking-[-0.02em] text-foreground">
            <span className="block overflow-hidden pb-1">
              <span ref={line1Ref} className="block will-change-transform">
                {BAR_CONTENT.headlineLine1}
              </span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span
                ref={line2Ref}
                className="block italic text-primary will-change-transform"
              >
                {BAR_CONTENT.headlineLine2}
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

          <p className="mt-8 max-w-md text-base leading-[1.7] text-[var(--foreground-secondary)]">
            {BAR_CONTENT.copy}
          </p>

          <div className="mt-10">
            <MagneticButton>
              <a
                href="#hero"
                className="group relative inline-flex items-center gap-2.5 pb-1.5 text-xs font-medium uppercase tracking-[0.2em] text-primary transition-colors hover:text-[var(--primary-hover)]"
              >
                <span>{BAR_CONTENT.ctaLabel}</span>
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
    </section>
  );
}
