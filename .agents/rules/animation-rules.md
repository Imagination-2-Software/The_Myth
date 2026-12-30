---
trigger: always_on
---

# THE MYTH — Animation Rules

These rules govern all motion, scroll choreography, and interactive transitions for **The Myth, Varanasi**. Motion must feel cinematic, dark, editorial, and restrained—never generic, bouncy, or distracting.

---

## 1. Core Stack & Architecture

- **GSAP + ScrollTrigger + Lenis**: Use GSAP (`gsap` and `ScrollTrigger`) for timeline choreography and scroll-driven animations, paired with Lenis for smooth scrolling.
- **Client Boundaries**: Keep animation logic inside `"use client"` components or custom hooks. Prefer Server Components for page shells and static content, passing data down to animated client wrappers.
- **Separation of Concerns**: Keep animation logic separate from content and styling. Encapsulate reusable motion patterns in dedicated components or hooks (e.g., `useParallax`, `RevealText`, `ImageMaskReveal`).
- **Plugin Registration**: Register `ScrollTrigger` once on the client (`gsap.registerPlugin(ScrollTrigger)`) before creating scroll-triggered timelines.

---

## 2. Lenis & ScrollTrigger Synchronization

- **Single Smooth-Scroll Instance**: Initialize Lenis once at the app/layout level on the client.
- **Ticker Sync**: Synchronize Lenis with GSAP's ticker so scroll positions and ScrollTrigger calculations stay locked:
  - Call `ScrollTrigger.update` on Lenis `scroll` events.
  - Drive Lenis via `gsap.ticker.add((time) => lenis.raf(time * 1000))`.
  - Set `gsap.ticker.lagSmoothing(0)` to prevent frame-jump artifacts.
- **Route Transitions**: Reset or refresh scroll state cleanly on Next.js App Router navigation so `ScrollTrigger` positions remain accurate.

---

## 3. Cinematic Parallax

- **Editorial Restraint**: Use subtle, intentional depth offsets (`yPercent` or `y`) with smooth `scrub` values (e.g., `scrub: 0.8` to `1.2` or `scrub: true`).
- **Compositor-Only**: Animate `transform` (`y`, `x`, `scale`, `rotation`) and `opacity`—never layout-triggering properties (`top`, `left`, `margin`, `padding`, `width`, `height`).
- **Overscan for Parallax Media**: Give parallax images slight extra scale or height inside an `overflow: hidden` container so edges never expose empty background during travel.

---

## 4. Text Reveals

- **Masked Line/Word Reveals**: Reveal display headings and editorial copy from `overflow: hidden` mask containers using `yPercent: 100` → `0` (or subtle `opacity` + `y`).
- **Easing & Timing**: Use refined, decelerating curves (`power3.out`, `power4.out`, or `expo.out`) with restrained durations (`0.7s`–`1.1s`) and tight staggers (`0.04s`–`0.08s`).
- **No Gimmicks**: Avoid bouncy (`elastic`, `bounce`), glitch, or neon-glow text animations.

---

## 5. Image Mask Reveals

- **Cinematic Unveil**: Reveal large photography using `clip-path` (e.g., `inset(100% 0% 0% 0%)` → `inset(0% 0% 0% 0%)`) or an `overflow: hidden` frame paired with a subtle inner image `scale` (`1.08` → `1`).
- **Zero Layout Shift (CLS)**: Always reserve explicit dimensions or `aspect-ratio` on media containers before the reveal runs.
- **Scroll Triggering**: Trigger reveals once (`once: true` or `toggleActions: "play none none none"`) when entering the viewport, unless tied to a continuous `scrub` timeline.

---

## 6. Responsive Animations

- **Use `gsap.matchMedia()`**: Scope desktop, tablet, and mobile timelines separately so complex multi-column parallax or pinned sections simplify gracefully on smaller screens.
- **Mobile Discipline**: Reduce parallax travel distances and avoid heavy horizontal or pinned scroll-jacking on touch devices where native scroll feel is critical.
- **Overflow Safety**: Prevent horizontal overflow (`overflow-x: clip`) on animated sections without breaking `position: sticky` ancestors.

---

## 7. Reduced Motion (`prefers-reduced-motion`)

- **Mandatory Support**: Always wrap motion in `gsap.matchMedia()` checking `(prefers-reduced-motion: no-preference)`.
- **Accessible Fallback**: When `(prefers-reduced-motion: reduce)` is active:
  - Disable Lenis smooth scrolling (fall back to native scroll).
  - Skip parallax, pinning, and staggered travel.
  - Ensure all text and media render immediately at their final visible state (`opacity: 1`, `transform: none`, `clip-path: none`).

---

## 8. Performance Optimization

- **GPU-Composited Properties Only**: Stick to `transform`, `opacity`, and `clip-path`.
- **Sparing `will-change`**: Apply `will-change: transform` only to actively animating elements, and avoid leaving it permanently on large numbers of DOM nodes.
- **Refresh After Layout Changes**: Call `ScrollTrigger.refresh()` after dynamic content, fonts, or images finish loading if they affect document height.
- **Avoid Scroll-Event DOM Reads**: Never read `getBoundingClientRect()` or `offsetTop` inside raw `scroll` listeners; let `ScrollTrigger` batch measurements.

---

## 9. Proper Animation Cleanup

- **Context-Based Cleanup**: Always use `useGSAP()` (from `@gsap/react`) or `gsap.context()` inside `useEffect` and return `() => ctx.revert()` on unmount.
- **Lenis & Ticker Teardown**: On unmount, remove the GSAP ticker callback (`gsap.ticker.remove(...)`) and call `lenis.destroy()`.
- **No Orphaned Triggers**: Verify that navigating between routes leaves zero stale `ScrollTrigger` instances or pinned spacers behind.
