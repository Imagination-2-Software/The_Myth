# COMPONENT_ARCHITECTURE.md — The Myth, Varanasi

Architecture follows **Next.js App Router** best practices: **Server Components** by default for page shells, metadata, and static data; **Client Components (`"use client"`)** strictly for interactive UI, forms, and GSAP/Lenis animation wrappers.

---

## 1. Layout Components

| Component | Boundary | Responsibility |
| :--- | :--- | :--- |
| `SmoothScrollProvider` | Client | Initializes single `Lenis` instance, syncs with `ScrollTrigger` & `gsap.ticker`, disables under `prefers-reduced-motion`. |
| `Header` | Client | Fixed top navigation bar; handles scroll-state background transition and active route highlighting. |
| `MobileMenu` | Client | Full-screen mobile navigation drawer with GSAP open/close timeline, focus trapping, and `Escape` key support. |
| `Footer` | Server / Client | Multi-column venue info, navigation, social links, and subtle GSAP reveal wrapper. |

---

## 2. Section Components

| Component | Boundary | Responsibility |
| :--- | :--- | :--- |
| `HeroSection` | Client | Full-viewport hero with ambient video/poster, masked headline reveal, and primary reservation CTA. |
| `BrandStory` | Server + Client | Editorial 12-col asymmetric intro; passes static copy to `TextReveal` / `ParallaxImage`. |
| `ClubExperience` | Server + Client | Full-bleed parallax showcase of the club atmosphere. |
| `ParallaxSection` | Client | Reusable full-bleed parallax media band with optional editorial overlay. |
| `CulinaryExperience` | Server + Client | Split editorial layout for dining philosophy and plated photography. |
| `BarExperience` | Server + Client | Reversed split editorial layout for mixology and bar visuals. |
| `EventsSection` | Server + Client | Grid of upcoming `EventCard` items with staggered GSAP entrance. |
| `InstagramGallery` | Client | Horizontal editorial strip on desktop / touch-scroll on mobile. |
| `PrivateEvents` | Server + Client | Private celebrations overview and inquiry CTA. |
| `ReservationCTA` | Server + Client | High-contrast conversion band with `MagneticButton`. |
| `ContactSection` | Server | Venue address, hours, map link, and direct contact details. |

---

## 3. Animation Components (Motion Primitives)

| Component | Boundary | Responsibility |
| :--- | :--- | :--- |
| `LogoPreloader` | Client | Brief, skippable entrance animation; respects `prefers-reduced-motion`. |
| `TextReveal` | Client | Wraps headings/copy in `overflow: hidden` masks for GSAP `yPercent` reveals. |
| `ImageReveal` | Client | `clip-path` + inner `scale` unveil triggered once on scroll. |
| `ParallaxImage` | Client | Overscanned `next/image` inside `overflow: hidden` with `ScrollTrigger` scrub. |
| `ScrollProgress` | Client | Thin top-of-viewport hairline synced to document scroll progress. |
| `MagneticButton` | Client | `gsap.quickTo()` cursor-pull wrapper for desktop pointer devices. |
| `SectionTransition` | Client | Subtle opacity/y entrance wrapper for non-hero sections. |

---

## 4. UI Components

| Component | Boundary | Responsibility |
| :--- | :--- | :--- |
| `PrimaryButton` | Server / Client | Solid burnished-gold CTA button with sharp architectural edges. |
| `SecondaryButton` | Server / Client | Hairline-bordered ghost CTA button. |
| `EventCard` | Server / Client | Poster-first event card with date, title, time, and hover zoom. |
| `MenuItem` | Server | Clean editorial row for dish/cocktail name, description, and price. |
| `GalleryItem` | Client | Aspect-ratio-locked image frame with subtle hover zoom. |
| `BookingForm` | Client | Accessible reservation / private event inquiry form with client & server validation. |
