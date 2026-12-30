"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, registerGsapPlugins, prefersReducedMotion } from "@/lib/gsap";

export function PageTransition() {
  const pathname = usePathname();
  const curtainRef = useRef<HTMLDivElement>(null);
  const isFirstMount = useRef(true);

  useEffect(() => {
    registerGsapPlugins();

    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }

    window.scrollTo(0, 0);
    ScrollTrigger.refresh();

    if (prefersReducedMotion() || !curtainRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        curtainRef.current,
        { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 },
        {
          clipPath: "inset(0% 0% 100% 0%)",
          opacity: 0,
          duration: 0.65,
          ease: "power3.inOut",
          onComplete: () => {
            ScrollTrigger.refresh();
          },
        }
      );
    });

    return () => ctx.revert();
  }, [pathname]);

  return (
    <div
      ref={curtainRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 border-b border-[#C7A46B]/40 bg-[#080809] opacity-0"
    />
  );
}
