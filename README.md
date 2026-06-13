# RoomViz AI — Repository Overview

> From floor plan to client-approved colour palette — in minutes, not days.

## Contents

### `/docs` — Research & Strategy Documentation

| File | Description |
|---|---|
| `01-research-report.md` | Deep market research: problem space, competitor analysis, technology landscape, market size, pricing benchmarks |
| `02-mvp-specification.md` | Full MVP product specification for automated AI developer implementation — user flows, data models, technical architecture, feature set, success metrics |
| `03-gtm-campaign.md` | Go-to-market strategy: positioning, ICP, acquisition channels, website structure, landing page copy, launch plan, budget |

### `/app` — Next.js Application (Landing Page + MVP)

A complete Next.js 14 application with:

**Marketing Site (Landing Page)**
- `src/app/page.tsx` — Main landing page (assembles all sections)
- `src/components/Navbar.tsx` — Sticky navigation with mobile menu
- `src/components/HeroSection.tsx` — Hero with animated colour demo
- `src/components/ProblemSection.tsx` — Pain points (dark section)
- `src/components/HowItWorksSection.tsx` — 4-step interactive process
- `src/components/FeaturesSection.tsx` — 6 feature cards
- `src/components/TestimonialsSection.tsx` — 6 testimonials + social proof
- `src/components/PricingSection.tsx` — 3-tier pricing with annual toggle + FAQ
- `src/components/CTASection.tsx` — Final call-to-action
- `src/components/Footer.tsx` — Comprehensive footer

**App (Designer Workflow)**
- `src/app/app/signup/page.tsx` — Sign up / free trial page
- `src/app/app/dashboard/page.tsx` — Project management dashboard
- `src/app/app/project/new/page.tsx` — 3-step new project wizard (floor plan upload + AI room detection)
- `src/app/app/project/[id]/page.tsx` — Core workspace: room visualization + colour picker + surface assignment
- `src/app/c/[token]/page.tsx` — White-labelled client approval portal (no login required)

**Data & Utilities**
- `src/lib/paint-data.ts` — 30+ paint colours across 5 brands (Dulux, Taubmans, Resene, Haymes, Farrow & Ball) with hex, LRV, undertone
- `src/lib/utils.ts` — Utility functions

## Getting Started

```bash
cd app
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — landing page
Open [http://localhost:3000/app/dashboard](http://localhost:3000/app/dashboard) — designer app
Open [http://localhost:3000/app/project/new](http://localhost:3000/app/project/new) — new project wizard
Open [http://localhost:3000/c/demo](http://localhost:3000/c/demo) — client approval portal

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Language:** TypeScript
- **Icons:** Inline SVG (no dependency)

## Next Implementation Steps

For a production build, the following integrations are required (see `docs/02-mvp-specification.md`):

1. **Auth:** NextAuth.js v5 (email + Google)
2. **Database:** PostgreSQL via Prisma (schema in MVP spec)
3. **Storage:** AWS S3 or Supabase Storage (floor plans + renders)
4. **AI Pipeline:** Stable Diffusion XL + ControlNet via Modal.com
5. **Queue:** BullMQ + Redis for async render jobs
6. **Payments:** Stripe Billing
7. **Email:** Resend
8. **Analytics:** Posthog
