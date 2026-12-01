# RepForge

**Tagline:** Plan your workouts. Track your progress. Build your strength.
**Brand Promise:** Train with intention.

## What This Is

RepForge is an international B2C e-commerce platform selling downloadable gym trackers and fitness planning tools (Excel, PDF, Google Sheets) as one-time purchases in USD (`$9`, `$12`, `$19`).

## Core Value

Help gym enthusiasts and lifters of all levels organize training, remember weights and reps, monitor progressive overload, and stay consistent—without complicated subscription apps.

## Target Audience

- **Beginners:** Simple workout planners
- **Intermediate lifters:** Strength and progress trackers
- **Advanced lifters:** Workout volume and personal best tracking
- **Fitness enthusiasts:** Habit and consistency trackers
- **Personal trainers:** Workout planning templates
- **Markets:** Worldwide (US, UK, Canada, Australia, India, international), ages 18–40, primary currency USD (`$`).

## Brand & Visual Identity

- **Palette:**
  - `#1B2118` Dark Green (primary ink & dark hero/contrast sections)
  - `#C9F36A` Lime (high-energy accent, primary CTAs, progress highlights)
  - `#F5F5F0` Off-White (editorial light canvas)
  - `#DCE6EB` Light Blue (secondary surface cards, data panels)
- **Typography:** `Barlow Condensed` (headings/display) + `Barlow` (body/UI) + `JetBrains Mono` (tabular workout numbers & pricing)
- **Principles:** Minimalist layout, premium athletic typography, clear product presentation, consistent spacing, mobile-first responsiveness, accessible WCAG 2.2 AA contrast, `prefers-reduced-motion` compliance.

## Product Catalogue (v1.0 MVP)

1. **The Workout Log** — `$9` (Excel, PDF, Google Sheets)
2. **Progress Tracker** — `$12` (Personal bests, strength improvements, weekly reports, volume tracking, progress charts)
3. **Gym Essentials Bundle** *(Flagship)* — `$19` (Complete Workout Log + Progress Tracker + Daily Habit Tracker + Weekly Workout Planner + Monthly Progress Summary + Fitness Goal Planner)

## Target Architecture (Full Production)

- **Frontend:** Next.js (App Router) + React + TypeScript + Tailwind CSS
- **Backend / API:** Next.js Route Handlers (or Python FastAPI)
- **Database & Auth:** PostgreSQL + Supabase Auth
- **Payments:** Stripe (one-time USD checkout, webhook verification, tax calculation)
- **Storage & Email:** Supabase Storage / S3 (time-limited signed downloads) + Resend
- **Hosting & Ops:** Vercel + Google Analytics + Sentry
