"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Play } from "lucide-react";
import { gsap, useGSAP, registerGsapPlugins } from "@/lib/gsap";
import {
  GALLERY_CONTENT,
  VERIFIED_GALLERY_ITEMS,
} from "@/data/instagramGallery";
import { GalleryLightbox } from "@/components/ui/GalleryLightbox";
import { MagneticButton } from "@/components/animations/MagneticButton";

export function InstagramGallerySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const col1Ref = useRef<HTMLDivElement>(null);
  const col2Ref = useRef<HTMLDivElement>(null);
  const col3Ref = useRef<HTMLDivElement>(null);

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const verifiedItems = VERIFIED_GALLERY_ITEMS.filter(
    (item) =>
      item.verificationStatus === "verified" &&
      item.permissionStatus === "authorized"
  );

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

          if (isDesktop) {
            const cols = [
              { ref: col1Ref.current, from: 25, to: -25 },
              { ref: col2Ref.current, from: -15, to: 15 },
              { ref: col3Ref.current, from: 40, to: -40 },
            ];

            cols.forEach(({ ref, from, to }) => {
              if (!ref) return;
              gsap.fromTo(
                ref,
                { y: from },
                {
                  y: to,
                  ease: "none",
                  scrollTrigger: {
                    trigger: ref,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 0.8,
                  },
                }
              );
            });
          }
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <>
      <section
        id="gallery"
        ref={sectionRef}
        className="relative scroll-mt-20 overflow-x-clip border-t border-[var(--border-subtle)] bg-surface py-24 md:py-32 lg:py-40"
      >
        {/* PART A — CINEMATIC GALLERY INTRO */}
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p
                ref={labelRef}
                className="text-xs font-medium uppercase tracking-[0.28em] text-primary"
              >
                {GALLERY_CONTENT.eyebrow}
              </p>

              <h2 className="mt-6 font-serif text-[clamp(2.5rem,5.5vw,4.75rem)] font-normal leading-[1.06] tracking-[-0.02em] text-foreground">
                <span className="block overflow-hidden pb-1">
                  <span ref={line1Ref} className="block will-change-transform">
                    {GALLERY_CONTENT.headlineLine1}
                  </span>
                </span>
                <span className="block overflow-hidden pb-2">
                  <span
                    ref={line2Ref}
                    className="block italic text-primary will-change-transform"
                  >
                    {GALLERY_CONTENT.headlineLine2}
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
            </div>

            <div className="lg:text-right">
              <p className="text-base text-[var(--foreground-secondary)]">
                {GALLERY_CONTENT.supportingCopy}
              </p>
              <a
                href={GALLERY_CONTENT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-primary transition-colors hover:text-[var(--primary-hover)]"
              >
                <span>{GALLERY_CONTENT.instagramHandle}</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* PART B — ASYMMETRIC 3-COLUMN MASONRY */}
          <div className="mt-16 grid grid-cols-1 gap-8 md:mt-24 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
            {/* Column 1 */}
            <div ref={col1Ref} className="flex flex-col gap-8 will-change-transform">
              {verifiedItems[0] && (
                <button
                  type="button"
                  onClick={() => setLightboxIndex(0)}
                  className="group relative w-full overflow-hidden border border-[var(--border-subtle)] bg-background text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C7A46B]"
                >
                  <div className={`relative w-full ${verifiedItems[0].aspectClassName}`}>
                    <Image
                      src={verifiedItems[0].imageSrc}
                      alt={verifiedItems[0].alt}
                      fill
                      sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out lg:group-hover:scale-[1.035]"
                    />
                  </div>
                  <span
                    aria-hidden="true"
                    className="absolute top-3 left-3 h-3 w-3 border-t border-l border-[#C7A46B]/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                </button>
              )}
            </div>

            {/* Column 2 */}
            <div
              ref={col2Ref}
              className="flex flex-col gap-8 lg:mt-12 will-change-transform"
            >
              {verifiedItems[1] && (
                <button
                  type="button"
                  onClick={() => setLightboxIndex(1)}
                  className="group relative w-full overflow-hidden border border-[var(--border-subtle)] bg-background text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C7A46B]"
                >
                  <div className={`relative w-full ${verifiedItems[1].aspectClassName}`}>
                    <Image
                      src={verifiedItems[1].imageSrc}
                      alt={verifiedItems[1].alt}
                      fill
                      sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out lg:group-hover:scale-[1.035]"
                    />
                  </div>
                </button>
              )}

              {verifiedItems[2] && (
                <button
                  type="button"
                  onClick={() => setLightboxIndex(2)}
                  className="group relative w-full overflow-hidden border border-[var(--border-subtle)] bg-background text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C7A46B]"
                >
                  <div className={`relative w-full ${verifiedItems[2].aspectClassName}`}>
                    <Image
                      src={verifiedItems[2].imageSrc}
                      alt={verifiedItems[2].alt}
                      fill
                      sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out lg:group-hover:scale-[1.035]"
                    />
                  </div>
                </button>
              )}
            </div>

            {/* Column 3 */}
            <div
              ref={col3Ref}
              className="flex flex-col gap-8 md:col-span-2 lg:col-span-1 lg:mt-4 will-change-transform"
            >
              {verifiedItems[3] && (
                <button
                  type="button"
                  onClick={() => setLightboxIndex(3)}
                  className="group relative w-full overflow-hidden border border-[var(--border-subtle)] bg-background text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C7A46B]"
                >
                  <div className={`relative w-full ${verifiedItems[3].aspectClassName}`}>
                    <Image
                      src={verifiedItems[3].imageSrc}
                      alt={verifiedItems[3].alt}
                      fill
                      sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out lg:group-hover:scale-[1.035]"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-[#080809]/30 transition-colors group-hover:bg-[#080809]/15">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C7A46B]/80 bg-[#080809]/70 text-[#E5C58B]">
                        <Play className="ml-0.5 h-4 w-4" strokeWidth={1.5} />
                      </span>
                    </div>
                  </div>
                </button>
              )}
            </div>
          </div>

          {/* Closing Instagram Follow CTA */}
          <div className="mt-24 flex flex-col items-center text-center md:mt-32">
            <h3 className="font-serif text-[clamp(2rem,4.5vw,3.75rem)] font-normal leading-tight text-foreground">
              {GALLERY_CONTENT.closingLine1}{" "}
              <span className="italic text-primary">
                {GALLERY_CONTENT.closingLine2}
              </span>
            </h3>

            <div className="mt-8">
              <MagneticButton>
                <a
                  href={GALLERY_CONTENT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 border border-[var(--border-strong)] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-foreground transition-colors duration-300 hover:border-primary hover:bg-primary hover:text-background"
                >
                  <span>{GALLERY_CONTENT.followCta}</span>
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

      <GalleryLightbox
        items={verifiedItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </>
  );
}
