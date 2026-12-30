"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Bodoni_Moda } from "next/font/google";
import { ArrowRight, ArrowUpRight, Film } from "lucide-react";

const bodoniModa = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});
import { gsap, useGSAP, registerGsapPlugins } from "@/lib/gsap";
import { EVENTS_CONTENT } from "@/data/events";
import { GalleryLightbox } from "@/components/ui/GalleryLightbox";
import { MagneticButton } from "@/components/animations/MagneticButton";
import type { GalleryItem } from "@/types/gallery";

const FILMSTRIP_FRAMES: GalleryItem[] = [
  {
    id: "film-dance",
    type: "image",
    category: "Nightlife",
    imageSrc: "/images/events/film-dance.jpg",
    alt: "Nightlife energy on the dancefloor at The Myth Sky Lounge",
    caption: "Nights in Motion — Frame 01",
    aspectClassName: "aspect-[4/3]",
    instagramUrl: EVENTS_CONTENT.instagramUrl,
    permissionStatus: "authorized",
    verificationStatus: "verified",
  },
  {
    id: "film-crowd",
    type: "image",
    category: "Nightlife",
    imageSrc: "/images/events/film-crowd.jpg",
    alt: "Crimson laser beams and crowd at The Myth Sky Lounge",
    caption: "Nights in Motion — Frame 02",
    aspectClassName: "aspect-[4/3]",
    instagramUrl: EVENTS_CONTENT.instagramUrl,
    permissionStatus: "authorized",
    verificationStatus: "verified",
  },
  {
    id: "film-dj",
    type: "image",
    category: "Nightlife",
    imageSrc: "/images/events/film-dj.jpg",
    alt: "DJ spinning vinyl at The Myth Sky Lounge",
    caption: "Nights in Motion — Frame 03",
    aspectClassName: "aspect-[4/3]",
    instagramUrl: EVENTS_CONTENT.instagramUrl,
    permissionStatus: "authorized",
    verificationStatus: "verified",
  },
];

const PAST_NIGHTS = [
  {
    src: "/images/events/past-night-01.jpg",
    alt: "DJ booth overlooking the crowd at The Myth Sky Lounge",
    aspect: "aspect-[4/5]",
    offset: "",
  },
  {
    src: "/images/events/past-night-02.jpg",
    alt: "Signature crimson cocktail served at The Myth",
    aspect: "aspect-[3/4]",
    offset: "lg:mt-10",
  },
  {
    src: "/images/events/past-night-03.jpg",
    alt: "Guests enjoying late-night music at The Myth",
    aspect: "aspect-[4/5]",
    offset: "lg:mt-4",
  },
] as const;

const MOTION_CHARS = "MOTION.".split("");

export function EventsPageContent() {
  const pageRef = useRef<HTMLDivElement>(null);
  const heroImgRef = useRef<HTMLImageElement>(null);
  const heroTextGroupRef = useRef<HTMLDivElement>(null);
  const nightsInRef = useRef<HTMLParagraphElement>(null);
  const motionCharsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const heroLineRef = useRef<HTMLDivElement>(null);
  const filmstripRef = useRef<HTMLDivElement>(null);

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      if (!pageRef.current) return;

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

          const charEls = motionCharsRef.current.filter(
            (el): el is HTMLSpanElement => el !== null
          );

          // Hero Entrance Timeline (Option 02)
          const heroTl = gsap.timeline();
          heroTl
            .from(heroImgRef.current, {
              scale: 1.04,
              duration: 1.8,
              ease: "power3.out",
            })
            .fromTo(
              nightsInRef.current,
              { opacity: 0, y: 12, letterSpacing: "0.5em" },
              {
                opacity: 1,
                y: 0,
                letterSpacing: isDesktop ? "0.32em" : "0.24em",
                duration: 0.8,
                ease: "power3.out",
              },
              0.05
            )
            .fromTo(
              charEls,
              { yPercent: 105, opacity: 0 },
              {
                yPercent: 0,
                opacity: 1,
                duration: 1.1,
                stagger: 0.07,
                ease: "power4.out",
              },
              0.2
            )
            .fromTo(
              heroLineRef.current,
              { scaleX: 0 },
              { scaleX: 1, duration: 0.7, ease: "power3.out" },
              0.75
            );

          if (heroTextGroupRef.current) {
            gsap.to(heroTextGroupRef.current, {
              y: isDesktop ? -26 : -12,
              ease: "none",
              scrollTrigger: {
                trigger: heroTextGroupRef.current,
                start: "top center",
                end: "bottom top",
                scrub: 0.8,
              },
            });
          }

          // Filmstrip ScrollTrigger Ribbon Unfold
          if (filmstripRef.current && isDesktop) {
            gsap.fromTo(
              filmstripRef.current,
              { rotate: -2.5, xPercent: 4 },
              {
                rotate: 0,
                xPercent: -4,
                ease: "none",
                scrollTrigger: {
                  trigger: filmstripRef.current,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.9,
                },
              }
            );
          }
        }
      );

      return () => mm.revert();
    },
    { scope: pageRef }
  );

  return (
    <div ref={pageRef} className="bg-[#080809]">
      {/* 1. CINEMATIC HERO (65-75% viewport height) */}
      <section className="relative flex min-h-[68vh] items-center overflow-hidden border-b border-[var(--border-subtle)] pt-24 pb-12 md:min-h-[72vh]">
        <div className="pointer-events-none absolute inset-0">
          <Image
            ref={heroImgRef}
            src="/images/events/events-hero-cinematic.jpg"
            alt="DJ, crowd, and warm golden architectural lighting at The Myth Sky Lounge"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_right] will-change-transform"
          />
          <div
            aria-hidden="true"
            style={{
              background:
                "linear-gradient(90deg, rgba(8, 8, 9, 0.30) 0%, rgba(8, 8, 9, 0.15) 30%, rgba(8, 8, 9, 0.03) 50%, transparent 65%)",
            }}
            className="absolute inset-0"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 md:px-10 lg:px-16">
          <div
            ref={heroTextGroupRef}
            className="w-full max-w-[90%] md:max-w-[55%] lg:max-w-[42%] will-change-transform"
          >
            <p
              ref={nightsInRef}
              className="mb-4 font-serif text-[13px] font-normal uppercase tracking-[0.24em] text-[#E3C48C] md:text-[18px] lg:text-[24px] lg:tracking-[0.32em]"
            >
              NIGHTS IN
            </p>

            <h1
              aria-label="MOTION."
              className={`${bodoniModa.className} w-max overflow-hidden pr-3 text-[clamp(38px,6.5vw,125px)] font-medium uppercase leading-none tracking-[-0.03em] whitespace-nowrap text-[#F5EFE4]`}
            >
              {MOTION_CHARS.map((char, idx) => (
                <span
                  key={idx}
                  ref={(el) => {
                    motionCharsRef.current[idx] = el;
                  }}
                  className="inline-block will-change-transform"
                >
                  {char}
                </span>
              ))}
            </h1>

            <div
              ref={heroLineRef}
              className="mt-6 h-[2px] w-[128px] origin-left bg-[#C7A46B] md:mt-7"
            />
          </div>
        </div>
      </section>

      {/* 2. NEXT EVENT ANNOUNCEMENT STRIP */}
      <section className="mx-auto max-w-[1440px] px-5 py-12 md:px-10 lg:px-16">
        <a
          href={EVENTS_CONTENT.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group grid grid-cols-1 items-center gap-6 border border-[#C7A46B]/45 bg-surface p-4 transition-colors duration-300 hover:border-[#C7A46B] md:grid-cols-12 md:p-5"
        >
          <div className="relative aspect-[16/9] overflow-hidden md:col-span-3">
            <Image
              src="/images/events/next-event.jpg"
              alt="Upcoming event preview at The Myth Sky Lounge"
              fill
              sizes="(max-width: 767px) 100vw, 25vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          <div className="md:col-span-7 md:px-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#C7A46B]">
              NEXT EVENT
            </p>
            <h2 className="mt-2 font-serif text-2xl font-normal text-[#F0E9DD] md:text-3xl">
              DATE TO BE ANNOUNCED
            </h2>
            <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[var(--foreground-muted)]">
              Follow @themyth_skylounge for official announcements
            </p>
          </div>

          <div className="flex items-center justify-end md:col-span-2">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#C7A46B]/60 text-[#C7A46B] transition-all duration-300 group-hover:translate-x-1 group-hover:bg-[#C7A46B] group-hover:text-[#080809]">
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </span>
          </div>
        </a>
      </section>

      {/* 3. SIGNATURE 35MM ANALOG FILMSTRIP */}
      <section className="overflow-x-clip py-14 md:py-20">
        <div
          ref={filmstripRef}
          className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16 will-change-transform"
        >
          <div className="border-y-2 border-[#705338] bg-[#0e0d0f] py-3">
            {/* Top Sprocket Perforations */}
            <div
              aria-hidden="true"
              className="mb-3 flex justify-between gap-2 px-4"
            >
              {Array.from({ length: 18 }).map((_, i) => (
                <span
                  key={i}
                  className="h-2.5 w-4 rounded-[1px] bg-[#080809] ring-1 ring-[#705338]/50"
                />
              ))}
            </div>

            {/* Film Frames */}
            <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0">
              {FILMSTRIP_FRAMES.map((frame, idx) => (
                <button
                  key={frame.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className={`group relative min-w-[78vw] snap-center overflow-hidden border border-[#705338]/70 bg-black text-left transition-transform duration-500 md:min-w-0 ${
                    idx === 0
                      ? "md:-rotate-1"
                      : idx === 1
                      ? "md:rotate-1"
                      : "md:-rotate-1"
                  } hover:rotate-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C7A46B]`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={frame.imageSrc}
                      alt={frame.alt}
                      fill
                      sizes="(max-width: 767px) 80vw, 33vw"
                      className="object-cover transition-all duration-500 group-hover:scale-105 group-hover:brightness-110"
                    />
                  </div>
                </button>
              ))}
            </div>

            {/* Bottom Sprocket Perforations */}
            <div
              aria-hidden="true"
              className="mt-3 flex justify-between gap-2 px-4"
            >
              {Array.from({ length: 18 }).map((_, i) => (
                <span
                  key={i}
                  className="h-2.5 w-4 rounded-[1px] bg-[#080809] ring-1 ring-[#705338]/50"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. PAST NIGHTS SECTION */}
      <section className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24 lg:px-16">
        <div className="flex items-center justify-center gap-6">
          <span className="h-px flex-1 bg-[var(--border-strong)]" />
          <h2 className="font-serif text-2xl font-normal uppercase tracking-[0.2em] text-[#F0E9DD] md:text-3xl">
            PAST NIGHTS
          </h2>
          <span className="h-px flex-1 bg-[var(--border-strong)]" />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-10">
          {PAST_NIGHTS.map((item) => (
            <div
              key={item.src}
              className={`group relative overflow-hidden bg-surface ${item.aspect} ${item.offset}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 767px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </div>
          ))}
        </div>

        {/* 5. EXPLORE THE AFTERMOVIE CTA */}
        <div className="mt-16">
          <a
            href={EVENTS_CONTENT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between border border-[#C7A46B]/60 bg-transparent px-6 py-5 transition-all duration-300 hover:border-[#C7A46B] hover:bg-[#641E2B]/80 md:px-10"
          >
            <div className="flex items-center gap-4">
              <Film className="h-5 w-5 text-[#C7A46B]" strokeWidth={1.5} />
              <div>
                <p className="font-serif text-lg uppercase tracking-[0.15em] text-[#F0E9DD] md:text-xl">
                  EXPLORE THE AFTERMOVIE
                </p>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#C7A46B]">
                  ON INSTAGRAM — @themyth_skylounge
                </p>
              </div>
            </div>
            <ArrowUpRight
              className="h-5 w-5 text-[#C7A46B] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              strokeWidth={1.5}
            />
          </a>
        </div>
      </section>

      {/* 6. CINEMATIC RESERVATION BANNER */}
      <section className="relative overflow-hidden border-t border-[var(--border-subtle)] bg-surface">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center lg:grid-cols-12">
          <div className="relative aspect-[16/10] lg:col-span-7 lg:aspect-[16/9]">
            <Image
              src="/images/events/events-reservation.jpg"
              alt="Illuminated lounge table and golden lamp at The Myth"
              fill
              sizes="(max-width: 1023px) 100vw, 58vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col items-start justify-center p-8 md:p-12 lg:col-span-5 lg:p-16">
            <h2 className="font-serif text-[clamp(2.25rem,4.5vw,4rem)] font-normal uppercase leading-[1.02] text-[#F0E9DD]">
              RESERVE
              <span className="block italic text-[#C7A46B]">YOUR TABLE</span>
            </h2>

            <div className="mt-8">
              <MagneticButton>
                <Link
                  href="/reservations"
                  className="inline-flex items-center gap-3 border border-[#C7A46B] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-[#F0E9DD] transition-colors duration-300 hover:bg-[#C7A46B] hover:text-[#080809]"
                >
                  <span>RESERVE NOW</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </Link>
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      <GalleryLightbox
        items={FILMSTRIP_FRAMES}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
}
