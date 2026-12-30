---
name: myth-cinematic-motion
description: Implement and review GSAP, ScrollTrigger, and Lenis cinematic scroll animations for The Myth, extending global animation-master with project-specific specs.
---

# Myth Cinematic Motion

## Purpose
Implement and review restrained, GPU-composited scroll choreography (parallax, masked typography, clip-path reveals, horizontal gallery, magnetic CTAs) for **The Myth, Varanasi**. Extends the global `animation-master` workflow with project-specific rules.

## When to Use
- Implementing `SmoothScrollProvider`, `LogoPreloader`, `TextReveal`, `ImageReveal`, `ParallaxImage`, `MagneticButton`, or `ScrollProgress`.
- Reviewing GSAP/ScrollTrigger timelines, mobile fallbacks, `prefers-reduced-motion`, or unmount cleanup.

## Required Context Files
- `docs/ANIMATION_SPEC.md`
- `.agents/rules/animation-rules.md`
- `.agents/rules/performance-rules.md`

## Step-by-Step Execution
1. **Sync Lenis & GSAP:** Ensure a single `Lenis` instance is synced with `ScrollTrigger.update`, `gsap.ticker.add`, and `gsap.ticker.lagSmoothing(0)`.
2. **Scope Motion:** Wrap all timelines in `gsap.matchMedia()` for desktop vs. mobile and `(prefers-reduced-motion: no-preference)`.
3. **Animate Compositor-Only:** Restrict animations to `transform`, `opacity`, and `clip-path`.
4. **Apply Restraint:** Use only the animations specified in `ANIMATION_SPEC.md` for each section; avoid scroll-hijacking or excessive pinning.
5. **Enforce Cleanup:** Use `useGSAP()` or `gsap.context()` with `ctx.revert()`, and destroy Lenis/ticker callbacks on unmount.

## Validation Checklist
- [ ] `prefers-reduced-motion: reduce` disables Lenis/parallax and shows final visible states
- [ ] Mobile fallbacks active (reduced parallax, native horizontal scroll for gallery, no `MagneticButton` on touch)
- [ ] Zero orphaned `ScrollTrigger` instances on route transitions

## Expected Final Output
- Clean `"use client"` motion primitives or section timelines with verified cleanup and reduced-motion support.

## Failure Handling
- If `ScrollTrigger` positions drift after dynamic content/font load, call `ScrollTrigger.refresh()` and verify container `aspect-ratio` reservations.
