"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Pause, Play } from "lucide-react";
import {
  gsap,
  useGSAP,
  registerGsapPlugins,
  prefersReducedMotion,
} from "@/lib/gsap";
import { CircularExploreButton } from "@/components/ui/CircularExploreButton";

const MYTH_CHARS = "MYTH.".split("");

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const cursorLayerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const locationRef = useRef<HTMLParagraphElement>(null);
  const theRef = useRef<HTMLSpanElement>(null);
  const mythCharsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const shimmerRef = useRef<HTMLSpanElement>(null);
  const rightBlockRef = useRef<HTMLDivElement>(null);
  const exploreRef = useRef<HTMLDivElement>(null);
  const reserveRef = useRef<HTMLAnchorElement>(null);
  const bottomBarRef = useRef<HTMLDivElement>(null);

  const [isVideoPaused, setIsVideoPaused] = useState(false);

  // Pause party video when scrolled out of viewport
  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section || prefersReducedMotion()) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVideoPaused) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [isVideoPaused]);

  const toggleVideoPlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setIsVideoPaused(false);
    } else {
      video.pause();
      setIsVideoPaused(true);
    }
  };

  useGSAP(
    () => {
      registerGsapPlugins();
      if (!sectionRef.current || !bgRef.current || !contentRef.current) return;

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

          const charEls = mythCharsRef.current.filter(
            (el): el is HTMLSpanElement => el !== null
          );

          // Single Coordinated GSAP Master Timeline (0.0s - 1.9s)
          const tl = gsap.timeline();

          // 0.0–1.2s: Background video subtle scale
          tl.fromTo(
            bgRef.current,
            { scale: 1.08 },
            { scale: 1, duration: 1.2, ease: "power3.out" },
            0
          )
            // 0.1–0.7s: Location label horizontal mask
            .fromTo(
              locationRef.current,
              { x: -24, opacity: 0 },
              { x: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
              0.1
            )
            // 0.2–1.0s: "THE" vertical text mask
            .fromTo(
              theRef.current,
              { yPercent: 110, opacity: 0 },
              { yPercent: 0, opacity: 1, duration: 0.8, ease: "power4.out" },
              0.2
            )
            // 0.35–1.3s: "MYTH." kinetic character stagger
            .fromTo(
              charEls,
              { yPercent: 110, opacity: 0 },
              {
                yPercent: 0,
                opacity: 1,
                duration: 0.75,
                stagger: 0.055,
                ease: "power4.out",
              },
              0.35
            )
            // 0.75–1.5s: Asymmetrical editorial tagline
            .fromTo(
              rightBlockRef.current,
              { y: 20, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.75, ease: "power3.out" },
              0.75
            )
            // 0.9–1.6s: Circular Explore CTA
            .fromTo(
              exploreRef.current,
              { scale: 0.85, opacity: 0 },
              { scale: 1, opacity: 1, duration: 0.7, ease: "power3.out" },
              0.9
            )
            // 1.1–1.7s: Reservation CTA
            .fromTo(
              reserveRef.current,
              { y: 12, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
              1.1
            )
            // 1.3–1.9s: Bottom bar (scroll indicator & video control)
            .fromTo(
              bottomBarRef.current,
              { opacity: 0, y: 10 },
              { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
              1.3
            );

          // One-time subtle light sweep across MYTH.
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
              1.35
            ).to(
              shimmerRef.current,
              { opacity: 0, duration: 0.25 },
              "-=0.2"
            );
          }

          // ScrollTrigger scrub parallax
          gsap.to(bgRef.current, {
            yPercent: isDesktop ? 12 : 5,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.8,
            },
          });

          gsap.to(contentRef.current, {
            yPercent: isDesktop ? -10 : -4,
            opacity: 0.25,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.8,
            },
          });

          // Subtle cursor-based background parallax (8-10px max on desktop)
          if (isDesktop && cursorLayerRef.current && sectionRef.current) {
            const xTo = gsap.quickTo(cursorLayerRef.current, "x", {
              duration: 0.6,
              ease: "power3.out",
            });
            const yTo = gsap.quickTo(cursorLayerRef.current, "y", {
              duration: 0.6,
              ease: "power3.out",
            });

            const onMouseMove = (e: MouseEvent) => {
              const { innerWidth, innerHeight } = window;
              const normX = (e.clientX / innerWidth - 0.5) * 2;
              const normY = (e.clientY / innerHeight - 0.5) * 2;
              xTo(normX * -10);
              yTo(normY * -10);
            };

            const el = sectionRef.current;
            el.addEventListener("mousemove", onMouseMove);
            return () => {
              el.removeEventListener("mousemove", onMouseMove);
            };
          }
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#080809] pt-24 pb-8 md:pt-28 md:pb-10"
    >
      {/* Background Video */}
      <div
        ref={bgRef}
        className="pointer-events-none absolute inset-0 scale-105 will-change-transform"
      >
        <div
          ref={cursorLayerRef}
          className="relative h-full w-full will-change-transform"
        >
          <video
            ref={videoRef}
            src="/videos/myth-party-hero.mp4"
            autoPlay
            muted
            loop
            playsInline
            controls={false}
            disablePictureInPicture
            disableRemotePlayback
            aria-hidden="true"
            tabIndex={-1}
            preload="auto"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center brightness-[0.82] saturate-[0.95]"
          />
        </div>
        {/* Directional dark gradient supporting left-aligned typography while keeping party footage visible */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#080809]/85 via-[#080809]/45 to-[#080809]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#080809]/90 via-[#080809]/35 to-transparent"
        />
      </div>

      {/* 12-Column Asymmetrical Editorial Grid */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-end gap-10 px-5 md:px-10 lg:grid-cols-12 lg:items-center lg:gap-8 lg:px-16 will-change-transform"
      >
        {/* Left: Oversized Stacked THE MYTH. */}
        <div className="lg:col-span-8">
          <p
            ref={locationRef}
            className="mb-4 text-[11px] font-medium uppercase tracking-[0.3em] text-[#C7A46B] md:mb-6"
          >
            VARANASI — AFTER DARK
          </p>

          <h1
            aria-label="THE MYTH."
            className="font-serif font-normal uppercase leading-[0.88] tracking-[-0.03em] text-[#F0E9DD] drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]"
          >
            <span className="block overflow-hidden">
              <span
                ref={theRef}
                className="block pr-4 text-[clamp(3.75rem,11vw,10.5rem)] italic text-[#C7A46B] will-change-transform"
              >
                THE
              </span>
            </span>

            <span className="relative block overflow-hidden">
              <span className="block text-[clamp(4.5rem,14.5vw,13.75rem)]">
                {MYTH_CHARS.map((char, idx) => (
                  <span
                    key={idx}
                    ref={(el) => {
                      mythCharsRef.current[idx] = el;
                    }}
                    className={`inline-block will-change-transform ${
                      char === "." ? "text-[#C7A46B]" : ""
                    }`}
                  >
                    {char}
                  </span>
                ))}
              </span>
              <span
                ref={shimmerRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#E5C58B]/35 to-transparent opacity-0 mix-blend-screen"
              />
            </span>
          </h1>
        </div>

        {/* Right / Lower-Right: Editorial Tagline + Circular Explore CTA + Reserve Link */}
        <div className="flex flex-col items-start gap-6 lg:col-span-4 lg:items-end lg:text-right">
          <div ref={rightBlockRef} className="max-w-xs">
            <p className="font-serif text-2xl leading-snug text-[#F0E9DD] md:text-3xl">
              Feel the night.
              <br />
              <span className="italic text-[#C7A46B]">Become the myth.</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#A5A3A0]">
              Discover a different side of Varanasi.
            </p>
          </div>

          <div ref={exploreRef} className="pt-1">
            <CircularExploreButton href="/experience" />
          </div>

          <Link
            ref={reserveRef}
            href="/reservations"
            className="group relative inline-flex items-center gap-2 pb-1 text-xs font-medium uppercase tracking-[0.22em] text-[#F0E9DD] transition-colors hover:text-[#C7A46B]"
          >
            <span>Reserve Your Night</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.5}
            />
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-[#C7A46B] transition-transform duration-300 group-hover:scale-x-100"
            />
          </Link>
        </div>
      </div>

      {/* Bottom Bar: Scroll Indicator Left, Video Toggle Right */}
      <div
        ref={bottomBarRef}
        className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 pt-6 md:px-10 lg:px-16"
      >
        <a
          href="#experience"
          className="inline-flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.25em] text-[#A5A3A0] transition-colors hover:text-[#C7A46B]"
        >
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" strokeWidth={1.5} />
          <span>Scroll</span>
        </a>

        <button
          type="button"
          onClick={toggleVideoPlayback}
          aria-label={
            isVideoPaused ? "Play background video" : "Pause background video"
          }
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F0E9DD]/20 bg-[#080809]/60 text-[#F0E9DD]/80 transition-colors hover:border-[#C7A46B] hover:text-[#C7A46B]"
        >
          {isVideoPaused ? (
            <Play className="h-3.5 w-3.5" strokeWidth={1.5} />
          ) : (
            <Pause className="h-3.5 w-3.5" strokeWidth={1.5} />
          )}
        </button>
      </div>
    </section>
  );
}
