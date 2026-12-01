# Requirements — RepForge v1.0

## Functional Requirements (from PRD §7)

| ID | Requirement | Priority | Phase |
|----|-------------|----------|-------|
| FR-01 | Display products dynamically | High | Phase 1 |
| FR-02 | Show detailed product information | High | Phase 2 |
| FR-03 | Add products to cart | High | Phase 2 |
| FR-04 | Remove products from cart | High | Phase 2 |
| FR-05 | Calculate order totals (subtotal, coupon, tax) | High | Phase 2 |
| FR-06 | Process secure payments (Stripe, never store card data) | Critical | Phase 3 |
| FR-07 | Verify payment status server-side (webhooks) | Critical | Phase 3 |
| FR-08 | Generate order records | High | Phase 3 |
| FR-09 | Automatically deliver downloads (time-limited signed URLs) | Critical | Phase 3 |
| FR-10 | Send purchase confirmation emails | High | Phase 3 |
| FR-11 | Maintain customer purchase history (My Downloads) | Medium | Phase 3 |
| FR-12 | Provide admin product management | High | Phase 4 |
| FR-13 | Manage product pricing & coupons | High | Phase 4 |
| FR-14 | Track sales and revenue analytics | Medium | Phase 4 |
| FR-15 | Support international customers (USD, country tax, i18n dates) | High | Phase 3 |

## Storefront & Page Coverage (from PRD §6)

- **Homepage (`/`):** Announcement bar, Navbar with `R` RepForge mark, Hero (*"Make Every Rep Count."*, *"Less guessing. More progress..."*, `Explore Trackers`, `See Preview`), Featured Products, Product Benefits, Interactive Workout Tracker Preview, How It Works, Testimonials, FAQ, Final CTA, Footer.
- **Shop (`/shop`):** All products, images/previews, pricing, short descriptions, category filters, featured/bestseller labels, Details & Add to Cart actions.
- **Product Details (`/products/[slug]`):** Title, preview gallery, description, included features, supported file formats, compatible apps, USD price, Add to Cart, FAQ, digital download info.
- **Cart (`/cart` & slide-over drawer):** Selected products, quantity controls, remove item, subtotal, coupon code input, estimated tax note, Continue Shopping, Proceed to Checkout.
- **Checkout (`/checkout`):** Email, billing country, order summary, USD pricing, payment method placeholder/integration, tax notice, terms acceptance.
- **Payment Success (`/payment-success`):** Order confirmation, unique order reference, purchased products, download access, confirmation email notice.
- **My Downloads (`/downloads`):** Purchased products, download buttons, order history, purchase dates, re-download access.
- **Brand & Legal Pages:** `/about`, `/faq`, `/contact`, `/privacy`, `/terms`, `/refund-policy`.
- **Admin Dashboard (`/admin`):** Overview KPIs (revenue, orders, customers, bestsellers, monthly sales chart), Product management, Order management, Analytics.

## Non-Functional Requirements (from PRD §14)

- **Performance:** < 3s load time on typical connections; Server Components by default.
- **Responsiveness:** Mobile-first (`375px`, `768px`, `1024px`, `1440px`).
- **Accessibility:** WCAG 2.2 AA contrast (`>= 4.5:1` body, `>= 3:1` UI), visible 2px focus rings, keyboard navigation, `prefers-reduced-motion` support, semantic landmarks.
- **Security:** HTTPS, server-side payment & download verification, no predictable public download URLs, input validation.
- **SEO:** Search-engine-friendly routes and metadata.
