# UI Design Contract — Phase 1: Storefront Foundation

**Master Spec:** [design-system/repforge/MASTER.md](../../design-system/repforge/MASTER.md)

## Brand Identity & Tokens (PRD §9 + UI/UX Pro Max)

| Token | Hex | CSS Variable | Usage |
|-------|-----|--------------|-------|
| Ink / Dark Surface | `#1B2118` | `--rf-dark` | Primary text on light surfaces; Hero, Interactive Preview, Footer dark surfaces |
| Accent / Energy | `#C9F36A` | `--rf-lime` | Primary CTAs, active progress bars, bestseller badges, positive trend strokes |
| Canvas / Light | `#F5F5F0` | `--rf-offwhite` | Page background, clean editorial sections |
| Secondary Surface | `#DCE6EB` | `--rf-ice` | Feature panels, spec cards, secondary callout blocks |
| White Surface | `#FFFFFF` | `--rf-white` | Elevated product cards, form inputs |
| Muted Ink | `#4A5445` | `--rf-muted` | Secondary captions on `#F5F5F0` (verified >= 7:1 contrast) |
| Border | `#D6DDD2` | `--rf-border` | Hairline 1px card and table dividers |

## Typography Scale

- **Display / Headings:** `Barlow Condensed` (600, 700, 800), tight tracking (`-0.02em`), uppercase/athletic option for eyebrow labels.
- **Body / UI:** `Barlow` (400, 500, 600, 700), `16px` base, `1.6` line-height, max-width `65ch` for prose.
- **Numeric / Metrics:** `JetBrains Mono` with `font-variant-numeric: tabular-nums` for prices (`$9`, `$12`, `$19`), sets, reps, kg/lbs, and volume totals.

## Accessibility & UX Contracts (from UI/UX Pro Max)

1. **Contrast:** Every text/background pair satisfies WCAG 2.2 AA (`>= 4.5:1` body, `>= 3:1` UI/icons). Never place `#C9F36A` text directly on `#F5F5F0`—always pair `#C9F36A` as a fill with `#1B2118` ink, or `#C9F36A` text on `#1B2118` dark surfaces.
2. **Focus Indicators:** `focus-visible:outline-2 focus-visible:outline-offset-2` using `#1B2118` on light surfaces and `#C9F36A` on dark surfaces.
3. **Motion:** Respect `@media (prefers-reduced-motion: reduce)` globally; transitions capped at `150–250ms`.
4. **Icons:** SVG icons via `lucide-react` only (zero emoji structural icons); `aria-hidden="true"` on decorative icons, `aria-label` on icon-only buttons.
5. **Interactive Chart A11y:** The Interactive Workout Tracker Preview includes both an SVG trend line/area chart AND a live structured table of logged sets/volume so progress isn't conveyed by color or graphics alone.
6. **Responsive Breakpoints:** Verified cleanly across `375px`, `768px`, `1024px`, and `1440px` with mobile drawer navigation and >=44px touch targets.
