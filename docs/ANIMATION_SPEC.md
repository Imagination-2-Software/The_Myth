# ANIMATION_SPEC.md — The Myth, Varanasi

All animations adhere to `.agents/rules/animation-rules.md`. Motion is restrained, GPU-composited (`transform`, `opacity`, `clip-path`), and wrapped in `gsap.matchMedia()` for responsive and `prefers-reduced-motion` safety. **Do not use every animation in every section.**

---

## Global Setup
- **Lenis + ScrollTrigger:** Single `Lenis` instance in `SmoothScrollProvider`, synced via `lenis.on("scroll", ScrollTrigger.update)`, `gsap.ticker.add((t) => lenis.raf(t * 1000))`, and `gsap.ticker.lagSmoothing(0)`.
- **Reduced Motion:** Under `(prefers-reduced-motion: reduce)`, Lenis is disabled (native scroll), all ScrollTriggers/parallax are skipped, and elements render immediately at final visible state (`opacity: 1`, `transform: none`, `clip-path: none`).
- **Cleanup:** Every component uses `useGSAP()` (from `@gsap/react`) or `gsap.context()` with `ctx.revert()` on unmount.

---

## Animation Blueprint

### 1. Cinematic Logo Entrance (`LogoPreloader`)
- **Purpose:** Brief, refined brand introduction on initial page load.
- **GSAP Technique:** `gsap.timeline()`
- **Trigger:** Component mount (once per session or initial load)
- **Initial State:** Logo `opacity: 0, y: 16`; overlay `opacity: 1`
- **Final State:** Logo `opacity: 1, y: 0`, then overlay `yPercent: -100` (or `opacity: 0`)
- **Duration / Easing:** `0.8s` / `power3.out` (exit `0.7s` `power4.inOut`)
- **Stagger:** None
- **ScrollTrigger:** None
- **Desktop / Mobile:** Identical, fast (< 1.4s total)
- **Reduced Motion:** Skip preloader immediately (`display: none`)

### 2. Hero Typography Mask Reveal (`HeroSection`)
- **Purpose:** Editorial entrance for the primary display headline and CTA.
- **GSAP Technique:** `gsap.from()` on masked inner spans (`overflow: hidden` parent)
- **Trigger:** `HeroSection` mount (after preloader)
- **Initial State:** `yPercent: 100, opacity: 0`
- **Final State:** `yPercent: 0, opacity: 1`
- **Duration / Easing / Stagger:** `0.9s` / `power4.out` / `0.06s` per line
- **ScrollTrigger:** None
- **Desktop / Mobile:** Same on both; slightly faster (`0.7s`) on mobile
- **Reduced Motion:** Immediate `opacity: 1, yPercent: 0`

### 3. Fullscreen Background Parallax (`HeroSection` & `ParallaxSection`)
- **Purpose:** Create atmospheric depth between background media and foreground typography.
- **GSAP Technique:** `gsap.to()` with `ScrollTrigger`
- **Trigger:** Section container
- **Initial / Final State:** `yPercent: -8` → `yPercent: 8` (media overscanned `scale: 1.15`)
- **Duration / Easing:** Scrubbed (`none` easing)
- **ScrollTrigger:** `start: "top bottom"`, `end: "bottom top"`, `scrub: 0.8`
- **Desktop / Mobile:** Full `±8%` on desktop; reduced to `±4%` or disabled on mobile
- **Reduced Motion:** Static `yPercent: 0`

### 4. Multi-Layer Image Movement (`BrandStory` / `ClubExperience`)
- **Purpose:** Subtle ROSA 2-inspired depth between foreground accent image and background/copy.
- **GSAP Technique:** `gsap.to()` with `ScrollTrigger`
- **Trigger:** Section wrapper
- **Initial / Final State:** `y: 40` → `y: -40`
- **ScrollTrigger:** `start: "top bottom"`, `end: "bottom top"`, `scrub: 1`
- **Desktop / Mobile:** Active on desktop (`min-width: 1024px`); stacked static on mobile
- **Reduced Motion:** Static `y: 0`

### 5. Alternating Editorial Image Reveals (`CulinaryExperience` / `BarExperience`)
- **Purpose:** Unveil split-layout photography with calm editorial pacing.
- **GSAP Technique:** `gsap.from()` timeline
- **Trigger:** Image container
- **Initial / Final State:** `clipPath: "inset(100% 0% 0% 0%)"` + inner image `scale: 1.08` → `clipPath: "inset(0% 0% 0% 0%)"` + `scale: 1`
- **Duration / Easing:** `1.0s` / `power3.out`
- **ScrollTrigger:** `start: "top 80%"`, `once: true`
- **Desktop / Mobile:** Same on both
- **Reduced Motion:** `clipPath: "none"`, `scale: 1`

### 6. Horizontal Instagram Gallery (`InstagramGallery`)
- **Purpose:** Showcase curated moments in an editorial horizontal strip.
- **GSAP Technique:** `gsap.to()` horizontal translation (desktop) or native horizontal scroll-snap (mobile)
- **Trigger:** `InstagramGallery` section
- **Initial / Final State:** `xPercent: 0` → `xPercent: -25` (subtle drift, no forced full-screen pin-jacking)
- **ScrollTrigger:** `start: "top bottom"`, `end: "bottom top"`, `scrub: 1`
- **Desktop / Mobile:** Scrubbed drift on desktop; native touch `overflow-x: auto` on mobile
- **Reduced Motion:** Static grid/strip

### 7. Animated Event Posters (`EventsSection`)
- **Purpose:** Staggered entrance for upcoming event cards.
- **GSAP Technique:** `gsap.from()` with stagger
- **Trigger:** Events grid container
- **Initial / Final State:** `opacity: 0, y: 32` → `opacity: 1, y: 0`
- **Duration / Easing / Stagger:** `0.8s` / `power3.out` / `0.08s`
- **ScrollTrigger:** `start: "top 82%"`, `once: true`
- **Desktop / Mobile:** Same on both
- **Reduced Motion:** Immediate `opacity: 1, y: 0`

### 8. Subtle Image Hover Zoom (`GalleryItem` / `EventCard`)
- **Purpose:** Tactile feedback on interactive photography.
- **GSAP / CSS:** CSS `transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)` on `<img>` (`scale: 1` → `1.04`) inside `overflow: hidden`
- **Desktop / Mobile:** Hover on pointer devices (`@media (hover: hover)`); disabled on touch
- **Reduced Motion:** No scale change

### 9. Magnetic CTA Buttons (`MagneticButton`)
- **Purpose:** Subtle cursor-following pull on primary reservation CTAs.
- **GSAP Technique:** `gsap.quickTo()` on `x` and `y` (`duration: 0.35, ease: "power3.out"`)
- **Trigger:** `mousemove` / `mouseleave` on button wrapper
- **Desktop / Mobile:** Desktop pointer devices only (`min-width: 1024px` & `hover: hover`); standard button on mobile
- **Reduced Motion:** Disabled

### 10. Section Progress Indicator (`ScrollProgress`)
- **Purpose:** Minimalist reading/scroll progress hairline at the top of the viewport.
- **GSAP Technique:** `gsap.to()` `scaleX: 0` → `1` (`transformOrigin: "left"`)
- **ScrollTrigger:** `start: "top top"`, `end: "bottom bottom"`, `scrub: true`
- **Reduced Motion:** Hidden or static

### 11. Animated Mobile Navigation (`MobileMenu`)
- **Purpose:** Smooth, editorial full-screen menu open/close.
- **GSAP Technique:** `gsap.timeline()`
- **Initial / Final State:** Overlay `clipPath: "inset(0% 0% 100% 0%)"`, links `y: 24, opacity: 0` → `clipPath: "inset(0% 0% 0% 0%)"`, links `y: 0, opacity: 1`
- **Duration / Easing / Stagger:** `0.55s` / `power3.inOut` / `0.05s`
- **Reduced Motion:** Instant show/hide

### 12. Footer Reveal (`Footer`)
- **Purpose:** Grounded, calm closing reveal.
- **GSAP Technique:** `gsap.from()`
- **Trigger:** `Footer` element
- **Initial / Final State:** `opacity: 0, y: 20` → `opacity: 1, y: 0`
- **Duration / Easing:** `0.7s` / `power2.out`
- **ScrollTrigger:** `start: "top 90%"`, `once: true`
- **Reduced Motion:** Immediate `opacity: 1, y: 0`
