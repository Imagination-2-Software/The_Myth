"use client";

import { useEffect, useRef } from "react";
import { Phone, ArrowUpRight, X } from "lucide-react";
import { gsap, useGSAP, registerGsapPlugins } from "@/lib/gsap";
import { CULINARY_CONTENT } from "@/data/culinary";

interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MenuOverlay({ isOpen, onClose }: MenuOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    document.documentElement.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.documentElement.style.overflow = "";
      previousFocusRef.current?.focus();
    };
  }, [isOpen, onClose]);

  useGSAP(
    () => {
      registerGsapPlugins();
      if (!overlayRef.current || !isOpen) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          overlayRef.current,
          { clipPath: "inset(0% 0% 100% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.6,
            ease: "power3.inOut",
          }
        );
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
      aria-label="Menu & Culinary Enquiry"
      className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[#080809] px-6 py-8 md:px-12 lg:px-16"
    >
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between border-b border-[var(--border-subtle)] pb-5">
        <span className="font-serif text-lg tracking-[0.22em] text-primary uppercase">
          The Myth Sky Lounge — Menu Enquiry
        </span>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close menu overlay"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#C7A46B]/50 text-foreground transition-colors hover:border-primary hover:text-primary"
        >
          <X className="h-5 w-5" strokeWidth={1.5} />
        </button>
      </div>

      <div className="mx-auto my-auto grid w-full max-w-[1440px] grid-cols-1 gap-12 py-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-primary">
            Kitchen Departments
          </p>
          <h3 className="mt-4 font-serif text-[clamp(2rem,4vw,3.5rem)] font-normal leading-tight text-foreground">
            Curated Dining &amp;{" "}
            <span className="italic text-primary">Nocturnal Hospitality</span>
          </h3>

          <div className="mt-8 grid grid-cols-2 gap-6 border-t border-[var(--border-subtle)] pt-8 sm:grid-cols-4">
            {CULINARY_CONTENT.categories.map((cat) => (
              <div key={cat.id}>
                <p className="font-serif text-xl text-foreground">{cat.name}</p>
              </div>
            ))}
          </div>

          <p className="mt-8 max-w-xl text-sm leading-relaxed text-[var(--foreground-secondary)]">
            Our complete dish and beverage menu is available directly at the
            venue. For table reservations or current menu enquiries, please
            reach our hospitality desk.
          </p>
        </div>

        <div className="flex flex-col justify-between border border-[var(--border-subtle)] bg-surface p-8 lg:col-span-5">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-primary">
              Verified Venue Details
            </p>
            <p className="mt-4 font-serif text-2xl text-foreground">
              &ldquo;Where Every Night Becomes a Story&rdquo;
            </p>

            <div className="mt-8 space-y-4 border-t border-[var(--border-subtle)] pt-6 text-sm text-[var(--foreground-secondary)]">
              <p>
                <span className="block text-[11px] uppercase tracking-[0.2em] text-[var(--foreground-muted)]">
                  Hours
                </span>
                Daily, 3 PM to 12 AM
              </p>
              <p>
                <span className="block text-[11px] uppercase tracking-[0.2em] text-[var(--foreground-muted)]">
                  Reservations
                </span>
                <a
                  href="tel:+918948455656"
                  className="inline-flex items-center gap-2 text-foreground transition-colors hover:text-primary"
                >
                  <Phone className="h-3.5 w-3.5 text-primary" strokeWidth={1.5} />
                  +91 8948455656
                </a>
              </p>
            </div>
          </div>

          <a
            href="https://www.instagram.com/themyth_skylounge/?hl=en"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex w-fit items-center gap-2 border border-[var(--border-strong)] px-5 py-3 text-xs font-medium uppercase tracking-[0.2em] text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-background"
          >
            <span>@themyth_skylounge</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
          </a>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between border-t border-[var(--border-subtle)] pt-5 text-[11px] uppercase tracking-[0.22em] text-[var(--foreground-muted)]">
        <span>The Myth Sky Lounge — Sigra, Varanasi</span>
        <span>Press ESC to close</span>
      </div>
    </div>
  );
}
