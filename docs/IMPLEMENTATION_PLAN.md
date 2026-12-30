# IMPLEMENTATION_PLAN.md — The Myth, Varanasi

---

## Phase 1: Project Initialization
- **Tasks:** Initialize Next.js (App Router, TypeScript, Tailwind CSS), install `gsap`, `@gsap/react`, `lenis`, `lucide-react`, configure ESLint/Prettier and folder structure (`src/app`, `src/components`, `src/lib`, `src/styles`).
- **Dependencies:** Approved documentation (`docs/`).
- **Deliverables:** Clean, running Next.js skeleton.
- **Acceptance Criteria:** `npm run dev`, `npm run lint`, and `npm run build` pass with zero errors.
- **Verification:** Run local dev server and production build check.

## Phase 2: Design Tokens & Typography
- **Tasks:** Configure CSS variables in `globals.css` (`DESIGN_SYSTEM.md`), load Google Fonts via `next/font`, set up Tailwind theme extensions.
- **Dependencies:** Phase 1.
- **Deliverables:** `globals.css` tokens, typography utilities, base layout shell.
- **Acceptance Criteria:** All colors, spacing, and fluid type scales match `DESIGN_SYSTEM.md`.
- **Verification:** Visual inspection of typography hierarchy and contrast ratios.

## Phase 3: Hero Design Exploration
- **Tasks:** Build `Header`, `MobileMenu`, `LogoPreloader`, and `HeroSection` with ambient video/poster fallback and masked typography reveal.
- **Dependencies:** Phase 2.
- **Deliverables:** Functional, responsive Hero + Navigation.
- **Acceptance Criteria:** 100svh framing, zero CLS, keyboard-accessible menu.
- **Verification:** Desktop, tablet, and mobile viewport checks.

## Phase 4: Homepage Implementation
- **Tasks:** Build all 10 homepage sections (`BrandStory` through `Footer`) using placeholder-safe editorial structures for pending client assets.
- **Dependencies:** Phase 3.
- **Deliverables:** Complete homepage layout.
- **Acceptance Criteria:** Intentional asymmetry, no horizontal overflow, responsive grids.
- **Verification:** Inspect all 10 sections across 375px, 768px, and 1440px widths.

## Phase 5: Animation Engineering
- **Tasks:** Implement `SmoothScrollProvider` (Lenis + GSAP ticker), `TextReveal`, `ImageReveal`, `ParallaxImage`, `MagneticButton`, and `ScrollProgress` per `ANIMATION_SPEC.md`.
- **Dependencies:** Phase 4.
- **Deliverables:** Smooth, synchronized scroll choreography.
- **Acceptance Criteria:** `prefers-reduced-motion` disables Lenis/parallax; `useGSAP` cleanup leaves zero orphaned triggers.
- **Verification:** Test route transitions, reduced-motion toggle, and 60fps scroll performance.

## Phase 6: Inner Pages
- **Tasks:** Implement `/experience`, `/menu`, `/events`, `/gallery`, `/private-events`, `/reservations`, and `/contact`.
- **Dependencies:** Phase 5.
- **Deliverables:** Full multi-page site navigation.
- **Acceptance Criteria:** Consistent design system and working navigation across all routes.
- **Verification:** Navigate every route; verify `ScrollTrigger.refresh()` on route changes.

## Phase 7: Booking & Backend Integration
- **Tasks:** Build `BookingForm` with Zod/server validation; connect to Supabase or email API if approved by client.
- **Dependencies:** Phase 6 + client confirmation of booking workflow.
- **Deliverables:** Working reservation and private-event inquiry submissions.
- **Acceptance Criteria:** Validated inputs, sanitized payloads, no exposed private keys.
- **Verification:** Submit valid and invalid form payloads; verify error/success states.

## Phase 8: Responsive Testing
- **Tasks:** Audit all pages on mobile (375px), tablet (768px–1024px), and desktop (1280px–1920px).
- **Dependencies:** Phase 7.
- **Deliverables:** Zero horizontal overflow, readable typography, touch-friendly controls.
- **Acceptance Criteria:** All breakpoints pass layout and interaction checks.
- **Verification:** Browser DevTools responsive audit.

## Phase 9: Performance & Security Audit
- **Tasks:** Run Lighthouse, check Core Web Vitals (LCP, CLS, INP), verify `next/image` optimization, audit headers/env vars, run `npm run lint` and `npm run build`.
- **Dependencies:** Phase 8.
- **Deliverables:** Production-ready, audited codebase.
- **Acceptance Criteria:** Zero TypeScript/lint errors; no hardcoded secrets; strong Lighthouse scores.
- **Verification:** `npm run lint`, `tsc --noEmit`, `npm run build`.

## Phase 10: Deployment
- **Tasks:** Deploy to approved hosting (e.g., Vercel) with production environment variables.
- **Dependencies:** Phase 9 + explicit user approval.
- **Deliverables:** Live production URL.
- **Acceptance Criteria:** All routes, forms, and media load cleanly in production.
- **Verification:** Post-deploy smoke test on live URL.
