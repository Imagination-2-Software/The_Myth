---
trigger: always_on
---

# THE MYTH — Performance Rules

Derived from `docs/CONTENT_REQUIREMENTS.md`, `docs/ANIMATION_SPEC.md`, and `.agents/rules/animation-rules.md`.

## Media & Font Optimization
- **Images:** Use `next/image` with WebP/AVIF formats, responsive `srcset`, and explicit `aspect-ratio` containers to prevent Cumulative Layout Shift (CLS). Use `priority` only on above-the-fold Hero media; lazy-load below-the-fold photography.
- **Video:** Keep Hero ambient video compressed (`≤ 8–10 MB`, MP4/WebM), muted, `playsInline`, with a high-res poster fallback.
- **Fonts:** Load fonts via `next/font` with `display: swap` to prevent FOIT/layout shifts.

## GSAP & Scroll Performance
- **Compositor-Only:** Animate only `transform`, `opacity`, and `clip-path`. Never animate layout properties (`top`, `left`, `margin`, `width`, `height`).
- **Sparing `will-change`:** Apply `will-change: transform` only to actively animating elements.
- **Refresh:** Call `ScrollTrigger.refresh()` after dynamic content or images alter document height.

## Cleanup
- Wrap all GSAP logic in `useGSAP()` or `gsap.context()` and call `ctx.revert()` on unmount.
- Remove `gsap.ticker` callbacks and call `lenis.destroy()` on unmount; verify zero orphaned `ScrollTrigger` instances on route changes.
