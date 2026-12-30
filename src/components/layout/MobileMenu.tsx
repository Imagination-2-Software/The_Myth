"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { gsap, useGSAP, registerGsapPlugins } from "@/lib/gsap";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const MOBILE_LINKS = [
  { label: "Home", href: "#hero", available: true },
  { label: "Experience", href: "#experience", available: true },
  { label: "Menu", href: null, available: false },
  { label: "Events", href: null, available: false },
  { label: "Gallery", href: null, available: false },
] as const;

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  useGSAP(
    () => {
      registerGsapPlugins();
      if (!overlayRef.current || !isOpen) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const items = overlayRef.current?.querySelectorAll("[data-mobile-item]");
        gsap.fromTo(
          overlayRef.current,
          { clipPath: "inset(0% 0% 100% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.55,
            ease: "power3.inOut",
          }
        );
        if (items && items.length > 0) {
          gsap.fromTo(
            items,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.5,
              stagger: 0.05,
              delay: 0.2,
              ease: "power3.out",
            }
          );
        }
      });

      return () => mm.revert();
    },
    { scope: overlayRef, dependencies: [isOpen] }
  );

  if (!isOpen) return null;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
      className="fixed inset-0 z-50 flex flex-col justify-between bg-background px-6 py-8 lg:hidden"
    >
      <div className="flex items-center justify-between">
        <span className="font-serif text-xl tracking-[0.18em] text-foreground uppercase">
          The Myth
        </span>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="inline-flex h-11 w-11 items-center justify-center border border-[var(--border-subtle)] text-foreground transition-colors hover:border-primary hover:text-primary"
        >
          <X className="h-5 w-5" strokeWidth={1.5} />
        </button>
      </div>

      <nav aria-label="Mobile Menu Links" className="flex flex-col gap-6">
        {MOBILE_LINKS.map((item) =>
          item.available && item.href ? (
            <a
              key={item.label}
              href={item.href}
              onClick={onClose}
              data-mobile-item
              className="font-serif text-4xl font-normal tracking-tight text-foreground transition-colors hover:text-primary"
            >
              {item.label}
            </a>
          ) : (
            <span
              key={item.label}
              aria-disabled="true"
              data-mobile-item
              className="font-serif text-4xl font-normal tracking-tight text-[var(--foreground-muted)]"
            >
              {item.label}
            </span>
          )
        )}
      </nav>

      <div data-mobile-item className="border-t border-[var(--border-subtle)] pt-6">
        <a
          href="#experience"
          onClick={onClose}
          className="inline-flex w-full items-center justify-center bg-primary px-6 py-4 text-xs font-medium uppercase tracking-[0.2em] text-background transition-colors hover:bg-[var(--primary-hover)]"
        >
          Reserve a Table
        </a>
      </div>
    </div>
  );
}
