# GrowthPulse AI

> **Your marketing stack, diagnosed in minutes.**

A high-conversion SaaS landing page built as part of a vibe-coding developer assessment. GrowthPulse AI is a fictional marketing diagnostics platform that scores a company's marketing performance across 7 growth dimensions and generates an AI-powered 90-day action plan.

**Live demo:** `[add your deployment URL here]`

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Tech Stack](#tech-stack)
3. [Features Implemented](#features-implemented)
4. [Quick Start](#quick-start)
5. [Environment Variables](#environment-variables)
6. [Architecture](#architecture)
7. [A/B Testing](#ab-testing)
8. [Analytics & Tracking](#analytics--tracking)
9. [Lead Capture & Data Storage](#lead-capture--data-storage)
10. [SEO](#seo)
11. [AI Tools Used](#ai-tools-used)
12. [Trade-offs & Decisions](#trade-offs--decisions)
13. [Deployment](#deployment)

---

## Project Overview

GrowthPulse AI targets B2B SaaS companies doing $1M–$20M ARR with 2–8 person marketing teams. The landing page is designed as a genuine marketing asset — conversion-focused layout, data-driven copy, social proof, tiered pricing, and a qualifying lead capture form.

### Sections

| Section | Purpose |
|---|---|
| **Navbar** | Sticky, scroll-aware navigation with mobile menu |
| **Hero** | A/B tested headline, animated score dashboard visualization |
| **Features** | 5 key features with scroll-triggered card animations |
| **Social Proof** | Animated stats, 3 testimonials, fictional logos |
| **Pricing** | 3 tiers (Starter $499, Growth $1,299, Scale $2,999) |
| **Lead Capture** | Full form with client + server validation, UTM capture |
| **Footer** | Minimal footer with disclaimer |

---

## Tech Stack

| Layer | Technology | Why |
|---|---|---|
| Framework | Next.js 16 (App Router) | Server components, API routes, excellent Vercel integration |
| Styling | Tailwind CSS v4 | Utility-first, no config file needed in v4, fast iteration |
| Language | TypeScript | Type safety, better DX, required for serious codebases |
| Forms | react-hook-form + zod | Performant forms, schema-driven validation |
| Database | Supabase (optional) | Free tier, Postgres, real-time, instant REST API |
| Animations | CSS transitions + Intersection Observer | No runtime dependency — avoids framer-motion bundle cost |
| Icons | Inline SVG | Zero bundle cost, full control over styling |
| Fonts | Inter via next/font | Optimised loading, no layout shift |

---

## Features Implemented

### 3.1 Landing Page ✅
- Hero with value prop, A/B tested headline, and primary CTA
- 5-feature section with scroll-triggered animations
- Social proof: stats (animated counters), 3 testimonials, logo row
- Pricing: exact 3-tier table from brief
- Final CTA with qualifying lead capture form

### 3.2 Lead Capture System ✅
- Collects: name, email, company (required), ARR range (qualifying), team size, plan interest, message
- **Client-side validation**: react-hook-form + zod — inline field errors, no page reload
- **Server-side validation**: API route (`/api/leads`) re-validates with the same zod schema
- **Submission confirmation**: in-page success state (replaces form, no redirect needed)
- **Data storage**: dual-write — local JSONL file (dev) + Supabase Postgres (production)

### 3.3 Analytics & Tracking ✅
- GA4 integration via gtag (activated with `NEXT_PUBLIC_GA_MEASUREMENT_ID` env var)
- **3 custom events tracked:**
  1. `cta_click` — every CTA button (with location context: navbar / hero / pricing / footer)
  2. `form_start` — fires on first focus of any lead form field
  3. `scroll_depth` — 25%, 50%, 75%, 100% milestones
  4. `form_submit` — successful submission with plan interest and ARR
  5. `ab_variant_seen` — which A/B variant was rendered (fires on mount)
  6. `pricing_click` — specific pricing tier selected
- **UTM handling**: `captureUTMParams()` reads all 5 UTM params from the URL on load, persists them to `sessionStorage`, and attaches them to every event and every lead submission

### 3.4 A/B Testing ✅

Two simultaneous tests running:

**Test 1 — Hero Headline (`hero_headline_v1`)**
- Control: *"Your marketing stack, diagnosed in minutes."*
- Variant: *"Stop guessing. Start growing with data."*

**Test 2 — Hero CTA Label (`hero_cta_v1`)**
- Control: *"Get Your Free Diagnostic"*
- Variant: *"Diagnose My Marketing — Free"*

**Implementation:**
- Assignment: 50/50 random split on first visit, persisted in `localStorage`
- Users always see the same variant on return visits
- Variant assignment is attached to every lead submission (so you can measure conversion by variant)
- `ab_variant_seen` event fires immediately on component mount

**No third-party dependencies** — the entire system is ~60 lines in `lib/ab-test.ts`.

### 3.5 Performance & SEO ✅
- Mobile-responsive across all breakpoints
- Build output: static HTML for the landing page, dynamic only for the API route
- Full metadata: `<title>`, `<meta description>`, Open Graph, Twitter Card
- Semantic HTML: `<header>`, `<main>`, `<section>`, `<nav>`, `<footer>`, `<blockquote>`
- Custom CSS animations use `will-change: transform` hints and Intersection Observer (no JS scroll listeners for animations)
- Fonts: `display: swap` prevents FOIT
- All images are inline SVG (zero network requests for icons/illustrations)

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Copy environment template
cp .env.example .env.local

# 3. (Optional) Fill in GA4 measurement ID and Supabase credentials in .env.local

# 4. Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The form will work without Supabase — submissions are written to `data/leads.jsonl` locally.

---

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | No | GA4 Measurement ID (e.g. `G-XXXXXXXXXX`). Omit to disable GA. |
| `NEXT_PUBLIC_SUPABASE_URL` | No | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | No | Supabase anonymous key |
| `NEXT_PUBLIC_APP_URL` | No | Canonical URL for production deployment |

### Supabase Setup (for production persistence)

1. Create a free project at [supabase.com](https://supabase.com)
2. Run this SQL in the Supabase SQL editor:

```sql
create table leads (
  id           uuid primary key default gen_random_uuid(),
  created_at   timestamptz default now(),
  name         text not null,
  email        text not null,
  company      text,
  arr          text,
  team_size    text,
  plan_interest text,
  message      text,
  utm_source   text,
  utm_medium   text,
  utm_campaign text,
  utm_term     text,
  utm_content  text,
  ab_variants  jsonb
);

alter table leads enable row level security;
create policy "Allow anon inserts" on leads
  for insert to anon with check (true);
```

3. Add your project URL and anon key to `.env.local`

---

## Architecture

```
growthpulse-ai/
├── app/
│   ├── layout.tsx          # Root layout: metadata, GA4 injection, font
│   ├── page.tsx            # Landing page composition (Server Component)
│   └── api/
│       └── leads/
│           └── route.ts    # POST /api/leads — validation + dual-write
├── components/
│   ├── AnalyticsProvider.tsx   # Client component: UTM capture + scroll tracking
│   ├── Navbar.tsx              # Sticky scroll-aware navigation
│   ├── HeroSection.tsx         # A/B tested hero + CTA
│   ├── ScoreDashboard.tsx      # Animated 7-dimension score visualization
│   ├── FeaturesSection.tsx     # 5 feature cards with intersection animations
│   ├── SocialProof.tsx         # Stats, testimonials, logos
│   ├── PricingSection.tsx      # 3-tier pricing table
│   ├── LeadCaptureForm.tsx     # Form with RHF + Zod, UTM attachment
│   └── Footer.tsx              # Minimal footer + disclaimer
├── lib/
│   ├── analytics.ts        # Event tracking, UTM capture, scroll depth
│   ├── ab-test.ts          # A/B test variant assignment + retrieval
│   ├── supabase.ts         # Supabase client + insertLead()
│   ├── file-store.ts       # Local JSONL fallback (dev / non-serverless)
│   └── utils.ts            # cn() helper (clsx + tailwind-merge)
└── data/
    └── leads.jsonl         # Local lead storage (gitignored)
```

### Data flow for a lead submission

```
User submits form
  → LeadCaptureForm.tsx (client)
    → attaches UTM params from sessionStorage
    → attaches A/B variant assignments from localStorage
    → POST /api/leads
      → zod validation (server-side)
      → appendLeadToFile() → data/leads.jsonl (dev fallback)
      → insertLead() → Supabase Postgres (production)
    → 201 OK → success state shown
```

---

## A/B Testing

The A/B testing system (`lib/ab-test.ts`) is intentionally simple and dependency-free:

1. On first render, `getVariant(test)` generates a random assignment and saves it to `localStorage`
2. Subsequent visits retrieve the stored assignment — users always see the same variant
3. The `HeroSection` reads both test assignments on mount (client-side only, to avoid hydration mismatch)
4. Each variant fires an `ab_variant_seen` analytics event
5. Lead submissions include `ab_variants: { hero_headline_v1: 'control', hero_cta_v1: 'variant' }` so you can segment conversion rate by variant in Supabase or GA4

To add a new test, define an `ABTest` object in `lib/ab-test.ts` and call `getVariant()` in your component.

---

## Analytics & Tracking

All tracking lives in `lib/analytics.ts`. The `trackEvent()` function:
- Forwards events to GA4 via `window.gtag` (if GA4 is configured)
- Buffers events in `window._gp_events` (useful for debugging: open the console and inspect this array)
- Attaches stored UTM params to every event automatically
- Logs to console in development mode

### Verifying events in development

Open browser DevTools → Console. You'll see `[Analytics] event_name { ...properties }` for every event. To see the full buffer: `window._gp_events`.

---

## Lead Capture & Data Storage

### Local (development)
Leads are appended as newline-delimited JSON to `data/leads.jsonl`. To read them:

```bash
cat data/leads.jsonl | jq .
```

### Production (Supabase)
When `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are set, every lead is written to the `leads` Postgres table. The file-based fallback still runs (non-fatal error if it fails in a serverless environment).

---

## SEO

- `<title>` and `<meta description>` set in `app/layout.tsx` via Next.js Metadata API
- Open Graph tags: `og:title`, `og:description`, `og:image`, `og:type`
- Twitter Card: `summary_large_image`
- Robots: `index, follow`
- Canonical URL via `alternates.canonical`
- Semantic structure: `<header>`, `<main>`, `<section id="...">`, `<nav>`, `<footer>`, `<blockquote>`
- `metadataBase` should be set to your production URL to resolve OG image URLs correctly

---

## AI Tools Used

This project was built using **Claude (claude-sonnet-4-6)** via Claude Code as the primary AI coding assistant.

### How AI was used

| Task | AI Contribution | Manual Intervention |
|---|---|---|
| Architecture planning | Generated initial file structure and component breakdown | Reviewed, trimmed over-engineering |
| Component code | Generated all component TSX with full styling | Manually tuned visual design, spacing, animation timing |
| Analytics module | Generated UTM capture + scroll depth logic | Verified edge cases (private browsing, SSR) |
| A/B test module | Generated localStorage-based variant assignment | Added both test definitions, verified hydration safety |
| API route + validation | Generated zod schema + dual-write logic | Fixed Zod v4 API changes (`.issues` not `.errors`, `z.record` arity) |
| CSS animations | Generated keyframe definitions | Tuned easing curves and delay staggering |
| README | Generated structure | Expanded trade-offs section with real decisions made |

### Where I intervened manually
- **Zod v4 compatibility**: The AI generated `z.record(z.string())` (Zod v3 API) — fixed to `z.record(z.string(), z.string())` (Zod v4 requires explicit key + value types). Similarly, `.errors` → `.issues`.
- **Hydration safety for A/B tests**: Ensured variant assignment only runs on the client (inside `useEffect`) to prevent server/client HTML mismatch.
- **Tailwind v4 CSS-in-CSS config**: v4 uses `@theme inline {}` blocks in CSS instead of `tailwind.config.ts`. Confirmed the correct approach from framework docs before writing CSS.
- **Score ring SVG animation**: Hand-tuned the `stroke-dashoffset` transition approach after verifying it works without JavaScript requestAnimationFrame.

---

## Trade-offs & Decisions

### 1. No framer-motion
**Decision:** Used CSS transitions + Intersection Observer instead of installing framer-motion.

**Why:** Framer-motion adds ~40KB gzipped. For a landing page where animations are purely decorative (not interactive), native CSS achieves the same visual result with zero bundle cost. The Intersection Observer pattern for scroll-triggered animations is well-supported (96%+ browsers) and keeps the page fast.

**Trade-off:** More verbose code for complex sequences. Framer-motion would be better for product UI with complex gesture-based animations.

### 2. Dual-write storage (file + Supabase)
**Decision:** Write leads to both a local JSONL file and Supabase.

**Why:** The file fallback means the form works without any external service configured (better DX for reviewers). Supabase provides proper persistence for production. Either can fail without breaking the other.

**Trade-off:** Slight code complexity in the API route. In a real production app, the file store would be removed once Supabase is confirmed working.

### 3. No thank-you page redirect
**Decision:** In-page success state instead of redirecting to `/thank-you`.

**Why:** A redirect loses context (UTM params, scroll position) and requires an extra page to maintain. An in-page success modal/state is faster, keeps the user in context, and feels more modern. The form component handles its own success state.

**Trade-off:** Harder to track "thank you page views" in GA4. Mitigated by the `form_submit` event which serves the same purpose.

### 4. Client-side only A/B test assignment
**Decision:** A/B variants are assigned in `useEffect` (client-side) rather than middleware/cookies.

**Why:** Middleware-based assignment (reading/setting cookies in Next.js middleware and serving different HTML) is more robust — avoids the flash of the wrong variant. However, it's significantly more complex to implement correctly and overkill for a 50/50 headline test on a demo.

**Trade-off:** There's a brief render where the `control` content is shown before the client reads `localStorage` and potentially switches to `variant`. For a production system handling revenue-critical tests, cookie + middleware approach would be required.

### 5. Supabase anon key in client
**Decision:** Using `NEXT_PUBLIC_SUPABASE_ANON_KEY` (exposed to the browser).

**Why:** Supabase is designed for this. The anon key is safe to expose when Row Level Security (RLS) is enabled with proper policies (only allowing inserts from anon role, no reads). The SQL schema in this README sets this up correctly.

**Trade-off:** Anyone who finds the key could insert fake leads. Mitigated by RLS. A server-only service key (used only in API routes) would be more secure but adds complexity.

---

## Deployment

### Vercel (recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set production env vars in Vercel dashboard:
# NEXT_PUBLIC_GA_MEASUREMENT_ID
# NEXT_PUBLIC_SUPABASE_URL
# NEXT_PUBLIC_SUPABASE_ANON_KEY
# NEXT_PUBLIC_APP_URL
```

### Other platforms
Any platform that supports Next.js 16 works (Netlify, Railway, Render, Cloudflare Pages via the `@cloudflare/next-on-pages` adapter).

---

## Disclaimer

All testimonials, company names (NovaSpark, Orbit SaaS, Stackr Labs), statistics, and logos used in this project are **entirely fictional** and created for the purpose of this assessment. No real companies, people, or financial figures are represented.

---

*Built with Claude Code — AI-assisted development demo for [company] vibe coding assessment.*
