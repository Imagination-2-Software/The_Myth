"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { gsap, useGSAP, registerGsapPlugins } from "@/lib/gsap";
import type { GalleryItem } from "@/types/gallery";

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onNavigate,
}: GalleryLightboxProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const currentItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    document.documentElement.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight" && activeIndex !== null) {
        onNavigate((activeIndex + 1) % items.length);
      } else if (e.key === "ArrowLeft" && activeIndex !== null) {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.documentElement.style.overflow = "";
      previousFocusRef.current?.focus();
    };
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  useGSAP(
    () => {
      registerGsapPlugins();
      if (!isOpen || !overlayRef.current || !mediaRef.current) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          overlayRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.3, ease: "power2.out" }
        );
        gsap.fromTo(
          mediaRef.current,
          { scale: 0.96, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.45, ease: "power3.out" }
        );
      });

      return () => mm.revert();
    },
    { scope: overlayRef, dependencies: [isOpen, activeIndex] }
  );

  if (!isOpen || !currentItem || activeIndex === null) return null;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Gallery Media Lightbox"
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#080809]/95 px-5 py-6 backdrop-blur-sm md:px-12 md:py-8"
    >
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-[0.22em] text-primary">
          {activeIndex + 1} / {items.length}
        </span>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#C7A46B]/50 text-foreground transition-colors hover:border-primary hover:text-primary"
        >
          <X className="h-5 w-5" strokeWidth={1.5} />
        </button>
      </div>

      <div className="mx-auto flex w-full max-w-4xl flex-1 items-center justify-center py-6">
        <div
          ref={mediaRef}
          className="relative max-h-[70vh] w-full overflow-hidden border border-[var(--border-subtle)] bg-surface"
        >
          {currentItem.type === "video" && currentItem.videoSrc ? (
            <video
              src={currentItem.videoSrc}
              poster={currentItem.imageSrc}
              autoPlay
              muted
              loop
              playsInline
              controls={false}
              className="mx-auto max-h-[70vh] w-full object-contain"
            />
          ) : (
            <div className="relative aspect-[4/3] w-full">
              <Image
                src={currentItem.imageSrc}
                alt={currentItem.alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
          )}
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-5">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() =>
              onNavigate((activeIndex - 1 + items.length) % items.length)
            }
            aria-label="Previous media"
            className="inline-flex h-10 w-10 items-center justify-center border border-[var(--border-subtle)] text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
          </button>
          <button
            type="button"
            onClick={() => onNavigate((activeIndex + 1) % items.length)}
            aria-label="Next media"
            className="inline-flex h-10 w-10 items-center justify-center border border-[var(--border-subtle)] text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </button>
          {currentItem.caption && (
            <p className="ml-2 text-sm text-[var(--foreground-secondary)]">
              {currentItem.caption}
            </p>
          )}
        </div>

        <a
          href={currentItem.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-primary transition-colors hover:text-[var(--primary-hover)]"
        >
          <span>View on Instagram</span>
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
        </a>
      </div>
    </div>
  );
}
