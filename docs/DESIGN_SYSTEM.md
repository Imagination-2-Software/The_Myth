# DESIGN_SYSTEM.md — The Myth, Varanasi

## 1. Colour System (Provisional Tokens)

### Primary & Secondary Colours
- `--color-bg-primary`: `#0A0A0B` (Obsidian — main canvas)
- `--color-bg-secondary`: `#121215` (Deep Charcoal — alternating sections)
- `--color-bg-elevated`: `#18181C` (Smoked Slate — modals, drawers, form inputs)
- `--color-accent-primary`: `#C8A46B` (Burnished Gold — primary CTAs, active states, hairlines)
- `--color-accent-hover`: `#D9B882` (Warm Amber — hover/focus accent)

### Text & Surface Colours
- `--color-text-primary`: `#F4F0EA` (Warm Alabaster — headings, primary copy)
- `--color-text-secondary`: `#A39D93` (Muted Stone — body copy, descriptions)
- `--color-text-muted`: `#6E6961` (Ash — metadata, captions, placeholders)
- `--color-border-subtle`: `rgba(244, 240, 234, 0.12)` (Hairline dividers)
- `--color-border-strong`: `rgba(200, 164, 107, 0.45)` (Focused/active borders)

### Semantic Colours
- `--color-success`: `#5C8D68` (Muted Sage)
- `--color-warning`: `#C89B54` (Amber)
- `--color-error`: `#B85450` (Muted Crimson)

---

## 2. Typography Scale & Responsive Sizes

Using `Cinzel` (display/headings) and `Manrope` (body/UI) with `clamp()` for fluid editorial scaling:

| Token | Role | Desktop | Mobile | Weight / Tracking |
| :--- | :--- | :--- | :--- | :--- |
| `--text-hero` | Hero Display | `clamp(3rem, 7vw, 6.5rem)` | `2.75rem` | 400–500 / `-0.02em` |
| `--text-h1` | Page Title | `clamp(2.5rem, 5vw, 4.5rem)` | `2.25rem` | 400–500 / `-0.02em` |
| `--text-h2` | Section Title | `clamp(2rem, 3.5vw, 3.25rem)` | `1.75rem` | 400 / `-0.015em` |
| `--text-h3` | Subsection | `clamp(1.375rem, 2vw, 1.875rem)` | `1.25rem` | 400 / `-0.01em` |
| `--text-body-lg` | Lead Copy | `1.125rem` (18px) | `1rem` | 400 / `1.6` line-height |
| `--text-body` | Standard Body | `1rem` (16px) | `0.9375rem` | 400 / `1.65` line-height |
| `--text-label` | Eyebrow / Meta | `0.75rem` (12px) | `0.75rem` | 500 / `0.18em` uppercase |

---

## 3. Spacing System (8px Base)

- `--space-1`: `0.5rem` (8px)
- `--space-2`: `1rem` (16px)
- `--space-3`: `1.5rem` (24px)
- `--space-4`: `2rem` (32px)
- `--space-6`: `3rem` (48px)
- `--space-8`: `4rem` (64px)
- `--space-12`: `6rem` (96px)
- `--space-16`: `8rem` (128px) — standard desktop section vertical padding

---

## 4. Layout Grid & Container Widths

- **Max Container Width:** `1440px` (`max-w-[1440px] mx-auto`)
- **Editorial Narrow Width:** `960px` for long-form text/menus
- **Horizontal Gutters:** `1.25rem` (20px) mobile, `2.5rem` (40px) tablet, `4rem` (64px) desktop
- **Grid:** 12-column CSS Grid on desktop (`gap-6` / `24px`), 4-column on mobile.

---

## 5. Border Treatments

- Sharp architectural edges (`border-radius: 0px` or `2px` max) for containers, cards, and inputs.
- Hairline `1px` borders (`--color-border-subtle`) instead of heavy drop shadows.

---

## 6. Button Variants

- **Primary Button:** Solid `--color-accent-primary` background with `#0A0A0B` text, uppercase `0.75rem` tracked label, sharp edges, subtle fill/opacity transition on hover.
- **Secondary / Ghost Button:** Transparent background, `1px solid var(--color-border-strong)`, `--color-text-primary` text, transitions to subtle gold tint on hover.
- **Text / Editorial Link:** Inline underline or trailing arrow (`ArrowUpRight` / `ArrowRight` from Lucide) with smooth underline reveal.

---

## 7. Navigation Styles

- **Desktop Header:** Fixed top bar, transparent over Hero, transitioning to `#0A0A0B/90` with a subtle bottom hairline on scroll. Left: Wordmark; Center/Right: Minimalist links + `Reserve` CTA.
- **Mobile Navigation:** Full-screen dark overlay (`#0A0A0B`) triggered by a clean menu button, featuring staggered editorial link reveals and direct reservation/contact access.

---

## 8. Form Styles

- Minimalist bottom-bordered or hairline-bordered inputs (`#18181C` or transparent), `--color-text-primary` text, `--color-text-muted` labels, and clear `--color-error` validation messages.

---

## 9. Gallery & Event Card Styles

- **Gallery Items:** Borderless, sharp-edged photography with reserved `aspect-ratio` containers, subtle hover zoom (`scale: 1.03`), and optional minimal caption on hover.
- **Event Cards:** Editorial poster-first layout—high-aspect-ratio poster image paired with clean typographic metadata (Date, Title, Time) below, separated by hairlines. No rounded SaaS cards or decorative badges.

---

## 10. Interaction States & Accessibility

- **Focus Visible:** `2px solid var(--color-accent-primary)` with `2px` offset for all keyboard-focusable elements.
- **Contrast:** Minimum WCAG AA (`4.5:1` for body text, `3:1` for large display text).
- **Reduced Motion:** All transitions and GSAP animations respect `prefers-reduced-motion: reduce`.
