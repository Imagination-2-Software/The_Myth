---
trigger: always_on
---

# THE MYTH — Responsive Design Rules

Derived from `docs/DESIGN_SYSTEM.md`, `docs/WEBSITE_STRUCTURE.md`, and `docs/ANIMATION_SPEC.md`.

## Breakpoints & Layout
- **Targets:** Mobile (`375px`, 4-col grid, `20px` gutters), Tablet (`768px`–`1024px`, `40px` gutters), Desktop (`1280px`–`1440px+`, 12-col grid, `64px` gutters).
- **Overflow Prevention:** Never allow horizontal overflow; use `overflow-x: clip` on animated section wrappers so `position: sticky` ancestors are not broken.
- **Editorial Stacking:** Asymmetric desktop splits (`BrandStory`, `CulinaryExperience`, `BarExperience`) must stack cleanly on mobile with readable line lengths.

## Mobile Navigation & Touch
- **MobileMenu:** Full-screen dark overlay with focus trapping, `Escape` key dismissal, and direct access to `/reservations` and `/contact`.
- **Touch Targets:** Ensure interactive controls and form inputs meet comfortable touch sizing without sacrificing desktop editorial proportions.

## Mobile Animation Fallbacks
- Use `gsap.matchMedia()` to scope desktop vs. mobile timelines.
- Reduce or disable heavy parallax travel on mobile; use native horizontal scroll-snap for `InstagramGallery` on touch devices.
- Disable `MagneticButton` cursor-pull on non-pointer/touch devices (`@media (hover: hover)`).
- Respect `prefers-reduced-motion: reduce` across all viewports.
