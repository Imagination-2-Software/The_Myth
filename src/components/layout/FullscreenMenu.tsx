"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { X } from "lucide-react";
import { gsap, useGSAP, registerGsapPlugins } from "@/lib/gsap";

interface FullscreenMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const MENU_LINKS = [
  { label: "HOME", href: "/" },
  { label: "EXPERIENCE", href: "/experience" },
  { label: "MENU", href: "/menu" },
  { label: "EVENTS", href: "/events" },
  { label: "GALLERY", href: "/gallery" },
  { label: "RESERVATIONS", href: "/reservations" },
  { label: "CONTACT", href: "/contact" },
] as const;

export function FullscreenMenu({ isOpen, onClose }: FullscreenMenuProps) {
  const pathname = usePathname();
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
        const items = overlayRef.current?.querySelectorAll("[data-menu-item]");
        gsap.fromTo(
          overlayRef.current,
          { clipPath: "inset(0% 0% 100% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.65,
            ease: "power3.inOut",
          }
        );
        if (items && items.length > 0) {
          gsap.fromTo(
            items,
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              stagger: 0.06,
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
      aria-label="Fullscreen Navigation"
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#080809] px-6 py-6 md:px-12 md:py-8 lg:px-16"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-5">
        <span className="font-serif text-lg tracking-[0.22em] text-[#F0E9DD] uppercase">
          MYTH
        </span>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#C7A46B]/50 text-[#F0E9DD] transition-colors hover:border-[#C7A46B] hover:text-[#C7A46B]"
        >
          <X className="h-5 w-5" strokeWidth={1.5} />
        </button>
      </div>

      {/* Main Content: Links Left, Venue Photo Right on Desktop */}
      <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-12 py-8 lg:grid-cols-12">
        <nav
          aria-label="Fullscreen Menu Links"
          className="flex flex-col gap-4 lg:col-span-7 lg:gap-5"
        >
          {MENU_LINKS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                aria-current={isActive ? "page" : undefined}
                data-menu-item
                className={`group relative w-fit font-serif text-[clamp(2rem,4.5vw,4rem)] font-normal leading-none tracking-[-0.02em] transition-all duration-300 hover:translate-x-2 hover:text-[#C7A46B] ${
                  isActive ? "text-[#C7A46B]" : "text-[#F0E9DD]"
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`mt-1 block h-px w-full origin-left bg-[#C7A46B] transition-transform duration-300 ${
                    isActive
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div
          data-menu-item
          className="relative hidden aspect-[4/3] overflow-hidden border border-[var(--border-subtle)] lg:col-span-5 lg:block"
        >
          <Image
            src="/images/interior/myth-lounge-interior.jpg"
            alt="The Myth, Sigra, Varanasi interior"
            fill
            sizes="40vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#080809]/70 via-transparent to-transparent"
          />
        </div>
      </div>

      {/* Footer Info */}
      <div
        data-menu-item
        className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-5 text-[11px] uppercase tracking-[0.22em] text-[#A5A3A0]"
      >
        <span>The Myth — Sigra, Varanasi</span>
        <span>After Dark</span>
      </div>
    </div>
  );
}
