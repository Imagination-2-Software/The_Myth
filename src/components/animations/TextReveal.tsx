"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, registerGsapPlugins } from "@/lib/gsap";

interface TextRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  triggerOnScroll?: boolean;
}

export function TextReveal({
  children,
  className = "",
  delay = 0,
  duration = 0.9,
  triggerOnScroll = true,
}: TextRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      if (!innerRef.current || !containerRef.current) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(innerRef.current, {
          yPercent: 100,
          opacity: 0,
          duration,
          delay,
          ease: "power4.out",
          ...(triggerOnScroll
            ? {
                scrollTrigger: {
                  trigger: containerRef.current,
                  start: "top 85%",
                  once: true,
                },
              }
            : {}),
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      <div ref={innerRef} className="will-change-transform">
        {children}
      </div>
    </div>
  );
}
