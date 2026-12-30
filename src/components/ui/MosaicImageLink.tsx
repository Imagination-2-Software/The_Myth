"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP, registerGsapPlugins } from "@/lib/gsap";
import type { MosaicTile } from "@/data/homeMosaic";

interface MosaicImageLinkProps {
  tile: MosaicTile;
  index: number;
}

const CLIP_FROM: Record<MosaicTile["revealFrom"], string> = {
  bottom: "inset(100% 0% 0% 0%)",
  left: "inset(0% 100% 0% 0%)",
  right: "inset(0% 0% 0% 100%)",
};

export function MosaicImageLink({ tile, index }: MosaicImageLinkProps) {
  const tileRef = useRef<HTMLAnchorElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      if (!tileRef.current || !parallaxRef.current) return;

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

          gsap.from(tileRef.current, {
            clipPath: CLIP_FROM[tile.revealFrom],
            opacity: 0,
            duration: 1.0,
            delay: index * 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: tileRef.current,
              start: "top 85%",
              once: true,
            },
          });

          gsap.fromTo(
            parallaxRef.current,
            { scale: 1.08, y: isDesktop ? 16 : 6 },
            {
              scale: 1.02,
              y: isDesktop ? -16 : -6,
              ease: "none",
              scrollTrigger: {
                trigger: tileRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.8,
              },
            }
          );
        }
      );

      return () => mm.revert();
    },
    { scope: tileRef }
  );

  return (
    <Link
      ref={tileRef}
      href={tile.href}
      className={`group relative block overflow-hidden bg-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C7A46B] ${tile.gridClassName}`}
    >
      <div
        ref={parallaxRef}
        className="pointer-events-none absolute inset-0 scale-105 will-change-transform"
      >
        <Image
          src={tile.src}
          alt={tile.alt}
          fill
          sizes={tile.sizes}
          className="object-cover object-center transition-transform duration-500 ease-out lg:group-hover:scale-[1.045]"
        />
      </div>

      {/* Restrained Bottom Gradient for Label Readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080809]/85 via-[#080809]/20 to-transparent transition-opacity duration-500 group-hover:opacity-95"
      />

      {/* Bottom-Left Editorial Label */}
      <div className="relative z-10 flex h-full items-end p-5 md:p-6">
        <div className="transition-transform duration-500 ease-out lg:group-hover:-translate-y-1">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#F0E9DD] md:text-xs">
              {tile.label}
            </span>
            <ArrowUpRight
              className="h-3.5 w-3.5 text-[#C7A46B] transition-transform duration-500 lg:group-hover:translate-x-1 lg:group-hover:-translate-y-1"
              strokeWidth={1.5}
            />
          </div>
          <span
            aria-hidden="true"
            className="mt-1.5 block h-px w-8 origin-left bg-[#C7A46B] transition-all duration-500 lg:group-hover:w-full"
          />
        </div>
      </div>
    </Link>
  );
}
