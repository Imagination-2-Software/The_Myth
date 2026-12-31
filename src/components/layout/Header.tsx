"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP, registerGsapPlugins } from "@/lib/gsap";
import { FullscreenMenu } from "@/components/layout/FullscreenMenu";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Experience", href: "/experience" },
  { label: "Menu", href: "/menu" },
  { label: "Events", href: "/events" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
] as const;

export function Header() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useGSAP(
    () => {
      registerGsapPlugins();
      if (!navRef.current) return;

      const mm = gsap.matchMedia();
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const links = navRef.current?.querySelectorAll("a");
          if (!links || links.length === 0) return;

          gsap.from(links, {
            y: -10,
            opacity: 0,
            duration: 0.6,
            stagger: 0.06,
            delay: 0.15,
            ease: "power3.out",
          });
        }
      );

      return () => mm.revert();
    },
    { scope: headerRef }
  );

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          isScrolled
            ? "border-b border-[var(--border-subtle)] bg-[#080809]/92 py-3 backdrop-blur-sm"
            : "border-b border-transparent bg-gradient-to-b from-[#080809]/75 to-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 md:px-10 lg:px-16">
          <Link
            href="/"
            aria-label="The Myth Sky Lounge — Home"
            className="flex shrink-0 items-center"
          >
            <Image
              src="/images/myth-logo.png"
              alt="The Myth Sky Lounge"
              width={160}
              height={64}
              priority
              className="h-10 w-auto object-contain md:h-12 lg:h-14"
            />
          </Link>

          <nav
            ref={navRef}
            aria-label="Primary Navigation"
            className="hidden items-center gap-7 whitespace-nowrap lg:flex"
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`group relative py-1 text-[11px] font-medium uppercase tracking-[0.22em] transition-colors duration-300 ${
                    isActive
                      ? "text-[#C7A46B]"
                      : "text-[#F0E9DD]/90 hover:text-[#C7A46B]"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 h-px w-full origin-left bg-[#C7A46B] transition-transform duration-300 ${
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-4">
            <Link
              href="/reservations"
              aria-current={pathname === "/reservations" ? "page" : undefined}
              className="group relative hidden items-center gap-1.5 pb-0.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#F0E9DD] transition-colors hover:text-[#C7A46B] lg:inline-flex"
            >
              <span>Reservations</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.5}
              />
              <span
                aria-hidden="true"
                className={`absolute bottom-0 left-0 h-px w-full origin-left bg-[#C7A46B] transition-transform duration-300 ${
                  pathname === "/reservations"
                    ? "scale-x-100"
                    : "scale-x-0 group-hover:scale-x-100"
                }`}
              />
            </Link>

            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={isMenuOpen}
              className="group flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full border border-[#F0E9DD]/25 bg-[#080809]/40 transition-colors duration-300 hover:border-[#C7A46B] lg:hidden"
            >
              <span className="h-px w-4 bg-[#F0E9DD] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:bg-[#C7A46B]" />
              <span className="h-px w-4 bg-[#F0E9DD] transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:bg-[#C7A46B]" />
            </button>
          </div>
        </div>
      </header>

      <FullscreenMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
      />
    </>
  );
}
