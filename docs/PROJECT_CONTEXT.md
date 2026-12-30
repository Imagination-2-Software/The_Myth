# PROJECT_CONTEXT.md — The Myth, Varanasi

## 1. Project Overview

**Project Name:** The Myth — Varanasi  
**Domain:** Premium Nightlife, Culinary, Bar & Hospitality Website  
**Location:** Varanasi, India (exact street address, contact details, and hours pending client confirmation)

The Myth is a luxury nightlife and hospitality destination in Varanasi. The website is designed to establish an international-level digital presence that reflects a **Dark Mythical Luxury** aesthetic—cinematic, dark, editorial, immersive, and sophisticated.

Inspired by the general parallax and editorial storytelling techniques of **ROSA 2** (without reproducing its layout, assets, or visual identity), the site prioritizes large-scale photography, intentional asymmetry, refined typography, and restrained GSAP/Lenis motion.

---

## 2. Website Objectives

1. **Brand Positioning:** Establish The Myth as Varanasi's premier dark-luxury nightlife, dining, and bar destination.
2. **Editorial Storytelling:** Guide visitors through the venue's atmosphere, culinary craft, mixology, and events using cinematic scroll choreography.
3. **Conversion & Reservations:** Provide a frictionless, high-trust path for table reservations, guestlist inquiries, and private celebration bookings.
4. **Event & Community Discovery:** Showcase upcoming events, DJ/artist nights, and curated Instagram moments.
5. **Performance & Accessibility:** Deliver fast load times, zero layout shift, full responsiveness across desktop/tablet/mobile, keyboard navigation, and `prefers-reduced-motion` support.

---

## 3. Target Audience

- **Primary:** Affluent locals, young professionals, and nightlife enthusiasts in Varanasi seeking an elevated, curated evening experience.
- **Secondary:** Domestic and international luxury travelers visiting Varanasi looking for upscale dining, craft cocktails, and late-night hospitality.
- **Private & Corporate Clients:** Hosts seeking an exclusive venue for private celebrations, milestone events, and bespoke gatherings.

---

## 4. Brand Positioning

- **Tone:** Enigmatic, refined, confident, and atmospheric.
- **Visual Language:** Deep obsidian and charcoal surfaces, warm metallic/amber accents, high-contrast editorial serif/sans-serif pairings, and moody low-key photography.
- **Differentiation:** Avoids generic nightlife clichés (neon gradients, cluttered flyers, heavy glassmorphism, rounded SaaS cards) in favor of timeless architectural and editorial restraint.

---

## 5. Confirmed Requirements

- **Framework & Stack:** Next.js (App Router), React, TypeScript, Tailwind CSS.
- **Motion & Scroll:** GSAP, ScrollTrigger, and Lenis smooth scrolling.
- **Icons:** Lucide React.
- **Backend (when required):** Supabase (only for dynamic reservations/inquiries/events if backend persistence is approved).
- **Design Constraints:** Dark theme, large cinematic photography, intentional asymmetry, generous spacing, no invented business data, full responsiveness, keyboard accessibility, and `prefers-reduced-motion` compliance.

---

## 6. Proposed Functionality

*(Subject to client confirmation)*

- **Editorial Homepage:** 10-section storytelling flow covering Hero, Brand Story, Club, Culinary, Bar, Events, Instagram Moments, Private Celebrations, Reservation CTA, and Contact/Footer.
- **Inner Pages:** Dedicated pages for The Experience, Food & Drinks Menu, Events, Gallery, Private Celebrations, Reservations, and Contact.
- **Interactive Reservations:** Table/guestlist booking form with date, time, party size, and experience preference.
- **Private Events Inquiry:** Dedicated inquiry flow for bespoke celebrations.
- **Event & Menu Filtering:** Clean, minimal category filtering on Events and Food & Drinks Menu pages.

---

## 7. Technology Stack

| Layer | Technology | Notes |
| :--- | :--- | :--- |
| Framework | Next.js (App Router) | Server Components by default; Client Components for interactivity/motion |
| Language | TypeScript | Strict typing across components, data, and forms |
| Styling | Tailwind CSS | Custom CSS variables / design tokens |
| Animation | GSAP + ScrollTrigger | Timeline choreography, parallax, reveals |
| Smooth Scroll | Lenis | Synced with GSAP ticker; disabled under `prefers-reduced-motion` |
| Icons | Lucide React | Minimal, consistent stroke icons |
| Backend / DB | Supabase (optional) | Only when backend features (reservations, CMS) are required |

---

## 8. Development Phases

1. Project initialization
2. Design tokens and typography
3. Hero design exploration
4. Homepage implementation
5. Animation engineering
6. Inner pages
7. Booking and backend integration
8. Responsive testing
9. Performance and security audit
10. Deployment

*(Detailed in `docs/IMPLEMENTATION_PLAN.md`)*

---

## 9. Project Scope

**In Scope:**
- Custom design system and editorial UI architecture
- Responsive multi-page Next.js application
- GSAP + ScrollTrigger + Lenis animation system
- Reservation & private event inquiry forms
- Performance, accessibility, and security hardening

**Out of Scope (unless explicitly added):**
- E-commerce / ticketing payment gateway
- Real-time POS/table-management hardware integration
- Native mobile applications

---

## 10. Assumptions & Pending Client Decisions

All unconfirmed business details are treated as **pending** and must not be invented:

- [ ] Official vector logo(s) and brand mark variations
- [ ] Confirmed brand color palette (if different from provisional palette)
- [ ] Exact venue address, phone number, email, and Google Maps coordinates
- [ ] Confirmed opening hours and dress code / age policy
- [ ] Authentic interior, exterior, food, and drink photography/video
- [ ] Confirmed Food & Drinks menu items, descriptions, and pricing
- [ ] Confirmed upcoming events calendar and posters
- [ ] Official Instagram handle and social media links
- [ ] Reservation workflow preference (direct form -> email/Supabase vs. third-party booking link)
