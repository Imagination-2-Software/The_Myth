"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP, registerGsapPlugins } from "@/lib/gsap";
import { CULINARY_CONTENT } from "@/data/culinary";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { MenuOverlay } from "@/components/ui/MenuOverlay";

export function CulinarySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const categoryRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const ctaRef = useRef<HTMLDivElement>(null);
  const imageFrameRef = useRef<HTMLDivElement>(null);
  const imageParallaxRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const activeCategory = CULINARY_CONTENT.categories[activeIndex];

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

          const cats = categoryRefs.current.filter(
            (el): el is HTMLButtonElement => el !== null
          );

          gsap.set(labelRef.current, { opacity: 0, y: 20 });
          gsap.set(cats, { opacity: 0, x: -40 });
          gsap.set(imageFrameRef.current, {
            opacity: 0,
            clipPath: "inset(0% 0% 100% 0%)",
          });
          gsap.set(imageParallaxRef.current, { scale: 1.08 });
          gsap.set(ctaRef.current, { opacity: 0, y: 20 });

          const tl = gsap.timeline({ paused: true });

          // 0.00–0.45s: Kitchen Departments heading
          tl.to(
            labelRef.current,
            {
              opacity: 1,
              y: 0,
              duration: 0.45,
              ease: "power3.out",
            },
            0
          )
            // 0.10–0.95s: Sequential category reveals
            .to(
              cats,
              {
                x: 0,
                opacity: 1,
                duration: 0.65,
                stagger: 0.1,
                ease: "power4.out",
              },
              0.1
            )
            // 0.10–1.05s: Image mask + scale 1.08 -> 1
            .to(
              imageFrameRef.current,
              {
                opacity: 1,
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 0.95,
                ease: "power3.out",
              },
              0.1
            )
            .to(
              imageParallaxRef.current,
              {
                scale: 1,
                duration: 0.95,
                ease: "power3.out",
              },
              0.1
            )
            // 0.70–1.15s: Full menu button reveal
            .to(
              ctaRef.current,
              {
                opacity: 1,
                y: 0,
                duration: 0.45,
                ease: "power3.out",
              },
              0.7
            );

          let hasRevealed = false;
          const triggerReveal = () => {
            if (hasRevealed) return;
            hasRevealed = true;
            tl.play();
            window.removeEventListener("scroll", onScroll);
          };

          const onScroll = () => {
            if (window.scrollY >= 20) {
              triggerReveal();
            }
          };

          if (window.scrollY >= 20) {
            triggerReveal();
          } else {
            window.addEventListener("scroll", onScroll, { passive: true });
          }

          return () => {
            window.removeEventListener("scroll", onScroll);
          };

          // Subtle internal scroll parallax (20–30px on desktop)
          if (imageParallaxRef.current) {
            gsap.fromTo(
              imageParallaxRef.current,
              { y: isDesktop ? 14 : 6 },
              {
                y: isDesktop ? -14 : -6,
                ease: "none",
                scrollTrigger: {
                  trigger: imageFrameRef.current,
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

  const handleSelectCategory = (index: number) => {
    if (index === activeIndex) return;

    if (!panelRef.current) {
      setActiveIndex(index);
      return;
    }

    gsap.killTweensOf(panelRef.current);
    gsap.to(panelRef.current, {
      opacity: 0,
      x: -12,
      duration: 0.2,
      ease: "power2.in",
      overwrite: "auto",
      onComplete: () => {
        setActiveIndex(index);
        gsap.fromTo(
          panelRef.current,
          { opacity: 0, x: 12 },
          {
            opacity: 1,
            x: 0,
            duration: 0.4,
            ease: "power3.out",
            overwrite: "auto",
          }
        );
      },
    });
  };

  return (
    <>
      <section
        id="menu"
        ref={sectionRef}
        className="relative scroll-mt-20 overflow-x-clip bg-background py-16 md:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
            {/* Left: Vertical Kitchen Departments */}
            <div className="lg:col-span-5">
              <p
                ref={labelRef}
                className="mb-6 text-xs font-medium uppercase tracking-[0.28em] text-primary"
              >
                KITCHEN DEPARTMENTS
              </p>

              <div
                role="tablist"
                aria-label="Kitchen Departments"
                className="flex flex-col gap-4 overflow-hidden"
              >
                {CULINARY_CONTENT.categories.map((cat, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={cat.id}
                      ref={(el) => {
                        categoryRefs.current[idx] = el;
                      }}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleSelectCategory(idx)}
                      className={`group flex items-center gap-4 text-left transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C7A46B] will-change-transform ${
                        isActive
                          ? "text-primary"
                          : "text-[#F0E9DD]/65 hover:text-[#F0E9DD]"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-2 w-2 rotate-45 border transition-all duration-300 ${
                          isActive
                            ? "scale-100 border-[#C7A46B] bg-[#C7A46B]"
                            : "scale-75 border-[#F0E9DD]/40 bg-transparent group-hover:border-[#C7A46B]/70"
                        }`}
                      />
                      <span className="font-serif text-[clamp(1.85rem,3.5vw,3rem)] font-normal leading-none tracking-[-0.015em]">
                        {cat.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div ref={ctaRef} className="mt-10">
                <MagneticButton>
                  <button
                    type="button"
                    onClick={() => setIsMenuOpen(true)}
                    className="group relative inline-flex items-center gap-2.5 border border-[var(--border-strong)] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-foreground transition-colors duration-300 hover:border-primary hover:bg-primary hover:text-background"
                  >
                    <span>{CULINARY_CONTENT.fullMenuCta}</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-[5px] group-hover:-translate-y-[5px]"
                      strokeWidth={1.5}
                    />
                  </button>
                </MagneticButton>
              </div>
            </div>

            {/* Right: Featured Culinary Photography */}
            <div className="lg:col-span-7">
              <div
                ref={panelRef}
                role="tabpanel"
                className="will-change-transform"
              >
                <div
                  ref={imageFrameRef}
                  className="relative aspect-[16/10] w-full overflow-hidden border border-[var(--border-subtle)] bg-surface"
                >
                  <div
                    ref={imageParallaxRef}
                    className="relative h-full w-full scale-105 will-change-transform"
                  >
                    <Image
                      src={activeCategory.image}
                      alt={`${activeCategory.name} cuisine at The Myth Sky Lounge`}
                      fill
                      sizes="(max-width: 1023px) 100vw, 58vw"
                      className="object-cover object-center"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <h2 className="font-serif text-2xl font-normal text-foreground">
                    {activeCategory.name}
                  </h2>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-[var(--foreground-secondary)]">
                    {activeCategory.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <MenuOverlay isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
}
