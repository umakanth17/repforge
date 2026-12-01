# Design System: RepForge

> Synthesized from **UI/UX Pro Max** (`search.py --design-system`, `nextjs`, `ux`, `chart` queries) and **RepForge PRD §9 Brand Identity**.

## Pattern
- **Name:** Feature-Rich Showcase (Editorial Athletic Storefront)
- **Conversion Focus:** Clear product value hierarchy (`$9`, `$12`, `$19`), strong CTA contrast (`#C9F36A` on `#1B2118` and `#1B2118` on `#C9F36A`), interactive product proof before purchase.
- **CTA Placement:** Announcement bar + Sticky Header + Hero (`Explore Trackers` / `See Preview`) + Product Cards + Final CTA Banner
- **Sections:** Announcement > Navbar > Hero > Featured Products > Benefits > Interactive Workout Tracker Preview > How It Works > Testimonials > FAQ > Final CTA > Footer

## Brand Color Tokens (PRD §9)
| Role | Hex | CSS Variable | Contrast Notes |
|------|-----|--------------|----------------|
| Ink / Dark Surface | `#1B2118` | `--color-ink` | Primary text on `#F5F5F0` (~14.5:1) and dark section background |
| Lime Accent / CTA | `#C9F36A` | `--color-lime` | Primary CTA fill with `#1B2118` text (~11.8:1), dark-mode highlight |
| Off-White Canvas | `#F5F5F0` | `--color-canvas` | Main page background |
| Light Blue Surface | `#DCE6EB` | `--color-ice` | Secondary feature & spec panels with `#1B2118` ink (~12.4:1) |
| Elevated Card | `#FFFFFF` | `--color-card` | Product cards and form containers |
| Muted Ink | `#4A5445` | `--color-muted-ink` | Supporting copy on `#F5F5F0` |
| Border | `#D6DDD2` | `--color-border` | Subtle 1px structural borders |

## Typography (UI/UX Pro Max Fitness Pairing)
- **Heading:** `Barlow Condensed` (600, 700, 800) — athletic, condensed, decisive
- **Body:** `Barlow` (400, 500, 600, 700) — clean, geometric legibility
- **Numeric / Metrics:** `JetBrains Mono` (`tabular-nums`) for prices, sets, reps, weights, and volume totals
- **Google Fonts:** `Barlow+Condensed:wght@600;700;800&family=Barlow:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600`

## Chart & Data Visualization Rules (`--domain chart`)
- Use a crisp **SVG Line / Area Chart** for strength & weekly volume trends in the Interactive Workout Tracker Preview and Admin Dashboard.
- Provide an **accessible data table fallback** alongside the visual chart and distinct markers/labels so state is never communicated by color alone.

## Stack & Accessibility Rules (`--stack nextjs`, `--domain ux`)
- Next.js App Router (`app/` directory), Server Components by default; `'use client'` only on interactive leaf components.
- WCAG 2.2 AA contrast, `2px` visible `focus-visible` outline with `2px` offset, `>=44px` touch targets, `lucide-react` SVG icons only (no structural emojis), `@media (prefers-reduced-motion: reduce)` support.
