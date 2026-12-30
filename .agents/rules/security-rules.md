---
trigger: always_on
---

# THE MYTH — Security Rules

Derived from `docs/PROJECT_CONTEXT.md` and `docs/IMPLEMENTATION_PLAN.md` (applicable to Phase 7+ backend/booking integration).

## Environment Variables & Secrets
- Never hardcode API keys, database URLs, or tokens in client or server code.
- Never expose private environment variables (`SUPABASE_SERVICE_ROLE_KEY`, SMTP credentials) to the browser; only `NEXT_PUBLIC_*` variables may be client-accessible.
- Keep `.env*` files out of Git.

## Input Validation & API Handling
- Validate and sanitize all `BookingForm` and inquiry payloads on both client and server (e.g., Zod schema validation) before persistence or email dispatch.
- Return consistent, sanitized error responses; never leak stack traces, internal DB errors, or sensitive config to the client.

## Supabase & Deployment Safety
- Enforce Row Level Security (RLS) on all Supabase tables; grant least-privilege access (e.g., `INSERT`-only for public reservation submissions, no public `SELECT` on guest PII).
- Run `npm run lint`, `tsc --noEmit`, and `npm run build` before deployment, and never deploy without explicit user approval.
