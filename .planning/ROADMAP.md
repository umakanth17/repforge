# Roadmap — RepForge v1.0

## Overview

Four-phase execution plan aligned with PRD §17 Development Roadmap.

---

### Phase 1: Storefront Foundation
**Status:** Complete
**Goal:** Deliver the complete RepForge brand experience, responsive storefront UI, dynamic 3-product catalogue, interactive workout tracker preview, and navigable multi-page shell.

- [x] **Plan 01-01:** Initialize Next.js App Router + Tailwind CSS v4 project with RepForge design tokens (`#1B2118`, `#C9F36A`, `#F5F5F0`, `#DCE6EB`), `Barlow Condensed` + `Barlow` + `JetBrains Mono` fonts, geometric `R` logo mark, and full storefront pages:
  - Homepage with all 11 PRD §6.1 sections + Interactive Workout Tracker Preview (live set/rep/weight logging + volume/1RM SVG progress chart + accessible table fallback)
  - Shop page (`/shop`) with category filters & bestseller/featured badges
  - Product Detail pages (`/products/[slug]`) for all 3 trackers (`$9`, `$12`, `$19`)
  - Interactive Cart drawer & `/cart` page (add/remove/qty/coupons)
  - Complete supporting pages (`/about`, `/faq`, `/contact`, `/privacy`, `/terms`, `/refund-policy`, `/checkout`, `/payment-success`, `/downloads`, `/admin` preview)

### Phase 2: Digital Products & Shopping Persistence
**Status:** Planned
**Goal:** Create downloadable spreadsheet/PDF deliverables, server-backed product/coupon APIs, and persistent cart/order-summary logic.

### Phase 3: Payments & Automation
**Status:** Planned
**Goal:** Integrate Stripe Checkout + webhook signature verification, PostgreSQL/Supabase schema (`Users`, `Products`, `Product_Files`, `Carts`, `Orders`, `Payments`, `Downloads`, `Coupons`, `Reviews`), private signed S3/Supabase Storage download delivery, and Resend confirmation emails.

### Phase 4: Business Launch
**Status:** Planned
**Goal:** Connect live Admin CRUD & analytics to PostgreSQL, run SEO/Lighthouse/security audits, configure Sentry & Google Analytics, and launch publicly.
