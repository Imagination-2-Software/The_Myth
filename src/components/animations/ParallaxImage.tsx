"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, registerGsapPlugins } from "@/lib/gsap";

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
  priority?: boolean;
  sizes?: string;
  revealOnScroll?: boolean;
}

export function ParallaxImage({
  src,
  alt,
  className = "",
  aspectClassName = "aspect-[4/5]",
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  revealOnScroll = true,
}: ParallaxImageProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      if (!wrapperRef.current || !mediaRef.current) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
          isMobile: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        },
        (context) => {
          const { isDesktop } = context.conditions as {
            isDesktop: boolean;
            isMobile: boolean;
          };

          if (revealOnScroll) {
            gsap.from(wrapperRef.current, {
              clipPath: "inset(100% 0% 0% 0%)",
              duration: 1.05,
              ease: "power3.out",
              scrollTrigger: {
                trigger: wrapperRef.current,
                start: "top 82%",
                once: true,
              },
            });
          }

          gsap.fromTo(
            mediaRef.current,
            { yPercent: isDesktop ? -8 : -3, scale: 1.12 },
            {
              yPercent: isDesktop ? 8 : 3,
              scale: 1.06,
              ease: "none",
              scrollTrigger: {
                trigger: wrapperRef.current,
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
    { scope: wrapperRef }
  );

  return (
    <div
      ref={wrapperRef}
      className={`relative overflow-hidden bg-surface ${aspectClassName} ${className}`}
    >
      <div ref={mediaRef} className="relative h-full w-full will-change-transform">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover"
        />
      </div>
    </div>
  );
}
