---
name: myth-visual-audit
description: Audit The Myth website's visual quality, responsiveness, typography, contrast, and animation polish, reusing creative-design-review and visual-qa.
---

# Myth Visual Audit

## Purpose
Evaluate implemented pages and components against measurable design, responsive, and interaction standards. Reuses global `creative-design-review` and `visual-qa` workflows where applicable.

## When to Use
- After completing a page or major section (Hero, Homepage, Inner Pages).
- Before marking any UI phase complete across desktop, tablet, and mobile viewports.

## Required Context Files
- `docs/DESIGN_SYSTEM.md`
- `docs/WEBSITE_STRUCTURE.md`
- `.agents/rules/responsive-design.md`

## Step-by-Step Execution
1. **Typography & Hierarchy:** Verify fluid `clamp()` scales, tracking, line-height, and readable line lengths.
2. **Alignment & Spacing:** Check `8px` spacing consistency, `1440px` / `960px` containers, and hairline borders.
3. **Responsiveness & Overflow:** Inspect `375px` (mobile), `768px`–`1024px` (tablet), and `1280px+` (desktop) for zero horizontal overflow.
4. **Contrast & Navigation:** Verify WCAG AA contrast (`4.5:1` body, `3:1` large), keyboard focus rings, and `MobileMenu` focus trapping / `Escape` dismissal.
5. **Animation Quality:** Confirm smooth 60fps compositor motion and `prefers-reduced-motion` compliance.

## Validation Checklist
- [ ] Zero horizontal overflow on all target viewports
- [ ] Visible `2px solid #C8A46B` focus rings on interactive elements
- [ ] Brand consistency (no generic cards, neon, or unverified business data)

## Expected Final Output
- Concise audit report listing passed checks, visual/responsive defects with file/viewport references, and required fixes.

## Failure Handling
- If a layout breaks at a specific breakpoint, document the exact viewport width and component before applying a targeted CSS/layout fix.
