---
trigger: always_on
---

# THE MYTH — Design System Rules

Derived from `docs/BRAND_GUIDELINES.md` and `docs/DESIGN_SYSTEM.md`.

## Visual Identity & Theme
- **Dark Mythical Luxury:** Maintain a consistent dark obsidian/charcoal canvas (`#0A0A0B`, `#121215`, `#18181C`) with warm alabaster text (`#F4F0EA`), muted stone secondary copy (`#A39D93`), and burnished gold accents (`#C8A46B`).
- **Editorial Restraint:** Prioritize large low-key photography, intentional asymmetry, and generous negative space.
- **Avoid:** Neon glows, cyberpunk/EDM gradients, heavy glassmorphism (`backdrop-blur` cards), excessive rounded corners (`border-radius: 0px`–`2px` max), decorative pill badges, and generic SaaS card grids.

## Typography & Spacing
- **Fluid Scale:** Use `clamp()` tokens for display headings (`--text-hero`, `--text-h1`, `--text-h2`) with tight tracking (`-0.02em`) and clean sans-serif body copy (`1.6`–`1.65` line-height).
- **8px Spacing System:** Use `--space-*` tokens (`8px` base) and `max-w-[1440px]` containers (`960px` for narrow editorial/menu blocks).
- **Borders:** Use `1px solid rgba(244, 240, 234, 0.12)` hairlines instead of drop shadows.

## UI Components & Accessibility
- **Buttons:** Solid burnished gold (`PrimaryButton`), hairline-bordered ghost (`SecondaryButton`), or underline/arrow editorial links.
- **Contrast & Focus:** Enforce WCAG AA contrast (`4.5:1` body, `3:1` large text) and visible `2px solid #C8A46B` focus rings (`2px` offset) on all interactive elements.
- **Pending Assets:** Treat provisional palette/typography as placeholders until authentic brand assets are approved; never invent business data.
