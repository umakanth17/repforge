import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Dumbbell,
  FileSpreadsheet,
  Globe,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  BENEFITS,
  FAQS,
  HOW_IT_WORKS,
  PRODUCTS,
  TESTIMONIALS,
} from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { InteractiveTrackerPreview } from "@/components/InteractiveTrackerPreview";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ProductPreviewVisual } from "@/components/ProductPreviewVisual";

const BENEFIT_ICONS = [ShieldCheck, BarChart3, FileSpreadsheet, Sparkles];

export default function HomePage() {
  const bundleCheckoutUrl =
    PRODUCTS.find((p) => p.id === "prod_gym_essentials_bundle")
      ?.externalCheckoutUrl ?? "/products/gym-essentials-bundle";

  return (
    <>
      {/* 1. Hero Section */}
      <section className="border-b border-[#D6DDD2] bg-[#F5F5F0]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#1B2118]/15 bg-[#DCE6EB] px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#1B2118]">
              <Dumbbell className="h-3.5 w-3.5" aria-hidden="true" />
              One-Time Purchase · Instant Global Download
            </span>

            <h1 className="mt-5 font-display text-6xl font-extrabold uppercase leading-[0.94] tracking-tight text-[#1B2118] sm:text-7xl lg:text-8xl">
              Make Every Rep Count.
            </h1>

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#4A5445] sm:text-xl">
              Less guessing. More progress. Downloadable gym trackers that make it
              easier to plan your sessions, stay consistent and see how far you&apos;ve
              come.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/shop"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#C9F36A] px-6 py-3 text-base font-bold text-[#1B2118] shadow-sm transition-colors hover:bg-[#bce859]"
              >
                Explore Trackers
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="#preview"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-[#1B2118] bg-white px-6 py-3 text-base font-bold text-[#1B2118] transition-colors hover:bg-[#DCE6EB]"
              >
                See Preview
              </Link>
            </div>

            <div className="mt-8 grid max-w-lg grid-cols-3 gap-4 border-t border-[#D6DDD2] pt-6">
              <div>
                <p className="font-mono text-2xl font-bold text-[#1B2118] tabular-nums">
                  $9–$19
                </p>
                <p className="text-xs font-medium text-[#4A5445]">One-time USD</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-bold text-[#1B2118]">3 Formats</p>
                <p className="text-xs font-medium text-[#4A5445]">
                  Excel · Sheets · PDF
                </p>
              </div>
              <div>
                <p className="font-mono text-2xl font-bold text-[#1B2118]">Instant</p>
                <p className="text-xs font-medium text-[#4A5445]">
                  Worldwide delivery
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-[#1B2118]/15 bg-[#1B2118] p-5 text-[#F5F5F0] shadow-xl">
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#C9F36A]">
                  FLAGSHIP PREVIEW · $19
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-[#DCE6EB]">
                  <Globe className="h-3.5 w-3.5 text-[#C9F36A]" aria-hidden="true" />
                  kg &amp; lbs ready
                </span>
              </div>
              <ProductPreviewVisual variant="essentials-bundle" />
              <div className="mt-4 flex items-center justify-between rounded-xl border border-[#F5F5F0]/15 bg-[#232B1F] px-4 py-3">
                <div>
                  <p className="text-xs font-semibold text-[#DCE6EB]">
                    Includes Workout Log + Progress Tracker
                  </p>
                  <p className="font-mono text-xs text-[#C9F36A]">
                    Save $9 vs. individual modules
                  </p>
                </div>
                <a
                  href={bundleCheckoutUrl}
                  className="inline-flex min-h-[40px] items-center rounded-lg bg-[#C9F36A] px-3.5 text-xs font-bold uppercase text-[#1B2118] hover:bg-[#bce859]"
                >
                  Inspect
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Products */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#4A5445]">
                Featured Digital Trackers
              </p>
              <h2 className="mt-1 font-display text-4xl font-extrabold uppercase tracking-tight text-[#1B2118] sm:text-5xl">
                Three tools. Zero fluff.
              </h2>
            </div>
            <Link
              href="/shop"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-[#1B2118] underline decoration-[#C9F36A] decoration-2 underline-offset-4 hover:text-[#4A5445]"
            >
              View full shop catalogue
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Product Benefits */}
      <section className="border-y border-[#D6DDD2] bg-[#DCE6EB] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#4A5445]">
              Why Lifters Switch to RepForge
            </p>
            <h2 className="mt-1 font-display text-4xl font-extrabold uppercase tracking-tight text-[#1B2118] sm:text-5xl">
              Stop paying monthly just to log your bench press.
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map((benefit, index) => {
              const Icon = BENEFIT_ICONS[index % BENEFIT_ICONS.length];
              return (
                <div
                  key={benefit.title}
                  className="rounded-2xl border border-[#1B2118]/10 bg-white p-6"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#1B2118] text-[#C9F36A]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold uppercase text-[#1B2118]">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5445]">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Interactive Workout Tracker Preview */}
      <InteractiveTrackerPreview />

      {/* 5. How It Works */}
      <section className="border-b border-[#D6DDD2] bg-[#F5F5F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#4A5445]">
              How It Works
            </p>
            <h2 className="mt-1 font-display text-4xl font-extrabold uppercase tracking-tight text-[#1B2118] sm:text-5xl">
              From checkout to the gym floor in 60 seconds.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {HOW_IT_WORKS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#D6DDD2] bg-white p-6"
              >
                <span className="inline-flex rounded-lg bg-[#C9F36A] px-3 py-1 font-mono text-sm font-bold text-[#1B2118]">
                  STEP {item.step}
                </span>
                <h3 className="mt-4 font-display text-2xl font-bold uppercase text-[#1B2118]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A5445]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Customer Testimonials */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#4A5445]">
              Trusted Internationally
            </p>
            <h2 className="mt-1 font-display text-4xl font-extrabold uppercase tracking-tight text-[#1B2118] sm:text-5xl">
              Built for beginners, lifters &amp; coaches worldwide.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <blockquote
                key={t.name}
                className="flex flex-col justify-between rounded-2xl border border-[#D6DDD2] bg-white p-6"
              >
                <p className="text-base leading-relaxed text-[#1B2118]">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer className="mt-6 border-t border-[#F5F5F0] pt-4">
                  <p className="font-display text-xl font-bold uppercase text-[#1B2118]">
                    {t.name}
                  </p>
                  <p className="text-xs font-medium text-[#4A5445]">
                    {t.role} · {t.location}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ Section */}
      <section className="border-t border-[#D6DDD2] bg-[#DCE6EB]/55 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#4A5445]">
              Frequently Asked Questions
            </p>
            <h2 className="mt-1 font-display text-4xl font-extrabold uppercase tracking-tight text-[#1B2118] sm:text-5xl">
              Clear answers before you buy.
            </h2>
          </div>

          <div className="mt-10">
            <FaqAccordion items={FAQS} />
          </div>
        </div>
      </section>

      {/* 8. Final Call-To-Action */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            data-surface="dark"
            className="flex flex-col items-start justify-between gap-8 rounded-3xl bg-[#1B2118] p-8 text-[#F5F5F0] sm:p-12 lg:flex-row lg:items-center"
          >
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-[#C9F36A]">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                Train With Intention
              </span>
              <h2 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-tight sm:text-5xl">
                Ready to turn every gym session into measurable strength?
              </h2>
              <p className="mt-3 text-base text-[#DCE6EB]/85">
                Start with The Workout Log ($9), Progress Tracker ($12), or grab the
                complete Gym Essentials Bundle ($19) with instant worldwide download.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/shop"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#C9F36A] px-6 py-3 text-base font-bold text-[#1B2118] hover:bg-[#bce859]"
              >
                Shop Now
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={bundleCheckoutUrl}
                className="inline-flex min-h-[48px] items-center rounded-xl border border-[#F5F5F0]/25 px-6 py-3 text-base font-semibold text-[#F5F5F0] hover:border-[#C9F36A]"
              >
                Flagship Bundle ($19)
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
