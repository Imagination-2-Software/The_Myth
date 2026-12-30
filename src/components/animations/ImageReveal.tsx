"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, registerGsapPlugins } from "@/lib/gsap";

interface ImageRevealProps {
  src: string;
  alt: string;
  aspectClassName?: string;
  sizes?: string;
  className?: string;
}

export function ImageReveal({
  src,
  alt,
  aspectClassName = "aspect-[4/3]",
  sizes = "(max-width: 1023px) 100vw, 50vw",
  className = "",
}: ImageRevealProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      if (!wrapperRef.current || !imgRef.current) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(wrapperRef.current, {
          clipPath: "inset(100% 0% 0% 0%)",
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top 82%",
            once: true,
          },
        });

        gsap.from(imgRef.current, {
          scale: 1.1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top 82%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: wrapperRef }
  );

  return (
    <div
      ref={wrapperRef}
      className={`group relative overflow-hidden bg-surface ${aspectClassName} ${className}`}
    >
      <Image
        ref={imgRef}
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-700 ease-out will-change-transform lg:group-hover:scale-[1.045]"
      />
    </div>
  );
}
