---
name: myth-production-audit
description: Verify TypeScript, lint, production build, Core Web Vitals, accessibility, SEO, and security readiness for The Myth, Varanasi.
---

# Myth Production Audit

## Purpose
Verify technical and production readiness of **The Myth, Varanasi** before release. Only run checks appropriate to the current implementation stage, and never fabricate test or audit results.

## When to Use
- During Phase 9 (Performance & Security Audit) or before any production deployment.
- After backend/booking integration (Phase 7) or major dependency/media updates.

## Required Context Files
- `docs/IMPLEMENTATION_PLAN.md`
- `.agents/rules/performance-rules.md`
- `.agents/rules/security-rules.md`

## Step-by-Step Execution
1. **Static & Build Checks:** Run `npm run lint`, `tsc --noEmit`, and `npm run build` (only when Next.js is initialized).
2. **Media & Core Web Vitals:** Verify `next/image` usage, `priority` only on Hero media, reserved `aspect-ratio` (zero CLS), and `next/font` `display: swap`.
3. **Security & Env Vars:** Confirm no hardcoded secrets, no private env vars exposed to client, Zod validation on `BookingForm`/APIs, and Supabase RLS policies (if enabled).
4. **Accessibility & SEO:** Check semantic HTML, alt text, metadata, keyboard navigation, and broken links.

## Validation Checklist
- [ ] `npm run lint`, `tsc --noEmit`, and `npm run build` pass with zero errors
- [ ] No private keys (`SUPABASE_SERVICE_ROLE_KEY`, etc.) in client bundles
- [ ] All forms validate and sanitize inputs; error responses are sanitized

## Expected Final Output
- Factual audit report stating exact commands run, observed pass/fail results, and any remaining blockers.

## Failure Handling
- If any check fails or cannot run due to missing implementation stage, report the exact gap honestly without fabricating results.
