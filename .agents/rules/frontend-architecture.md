---
trigger: always_on
---

# THE MYTH — Frontend Architecture Rules

Derived from `docs/COMPONENT_ARCHITECTURE.md` and `docs/PROJECT_CONTEXT.md`.

## Tech Stack
- **Core:** Next.js (App Router), React, TypeScript (strict), Tailwind CSS.
- **Motion & Icons:** GSAP + ScrollTrigger, Lenis, Lucide React (`1.25px`–`1.5px` stroke).
- **Backend:** Supabase only when backend persistence (e.g., reservations/CMS) is explicitly required.

## Server vs. Client Boundaries
- **Server Components Default:** Keep page shells, metadata, and static content in Server Components.
- **Client Components (`"use client"`):** Restrict to interactive UI (`Header`, `MobileMenu`, `BookingForm`), `SmoothScrollProvider`, and GSAP animation wrappers (`TextReveal`, `ImageReveal`, `ParallaxImage`, `MagneticButton`).
- **Separation of Concerns:** Keep animation logic and scroll hooks separate from content and styling.

## Modularity & Naming
- Organize into Layout (`Header`, `MobileMenu`, `Footer`, `SmoothScrollProvider`), Sections (`HeroSection`, `BrandStory`, etc.), Animation Primitives, and UI Components (`PrimaryButton`, `EventCard`, `MenuItem`, `GalleryItem`, `BookingForm`).
- Reuse existing primitives and design tokens; do not duplicate layout or animation logic.
