import Link from "next/link";
import { Globe, ShieldCheck, Zap } from "lucide-react";
import { RepForgeMark } from "./RepForgeMark";
import { PRODUCTS } from "@/lib/products";

export function Footer() {
  const bundleCheckoutUrl =
    PRODUCTS.find((p) => p.id === "prod_gym_essentials_bundle")
      ?.externalCheckoutUrl ?? "/products/gym-essentials-bundle";

  return (
    <footer data-surface="dark" className="border-t border-[#2E3829] bg-[#1B2118] text-[#F5F5F0]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <RepForgeMark inverted showTagline />
            <p className="max-w-xs text-sm leading-relaxed text-[#DCE6EB]/80">
              International digital gym trackers built for lifters who want measurable progress
              without bloated subscriptions.
            </p>
            <div className="flex flex-wrap gap-2 pt-1 text-xs text-[#DCE6EB]">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-[#F5F5F0]/15 px-2.5 py-1">
                <Globe className="h-3.5 w-3.5 text-[#C9F36A]" aria-hidden="true" />
                USD ($) Worldwide
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-md border border-[#F5F5F0]/15 px-2.5 py-1">
                <Zap className="h-3.5 w-3.5 text-[#C9F36A]" aria-hidden="true" />
                Instant Delivery
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-md border border-[#F5F5F0]/15 px-2.5 py-1">
                <ShieldCheck className="h-3.5 w-3.5 text-[#C9F36A]" aria-hidden="true" />
                Secure Checkout
              </span>
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-widest text-[#C9F36A]">
              Trackers
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#DCE6EB]/85">
              <li>
                <Link href="/shop" className="hover:text-[#C9F36A]">
                  All Digital Trackers
                </Link>
              </li>
              <li>
                <Link href="/products/the-workout-log" className="hover:text-[#C9F36A]">
                  The Workout Log ($9)
                </Link>
              </li>
              <li>
                <Link href="/products/progress-tracker" className="hover:text-[#C9F36A]">
                  Progress Tracker ($12)
                </Link>
              </li>
              <li>
                <a href={bundleCheckoutUrl} className="hover:text-[#C9F36A]">
                  Gym Essentials Bundle ($19)
                </a>
              </li>
              <li>
                <Link href="/#preview" className="hover:text-[#C9F36A]">
                  Interactive Tracker Preview
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-widest text-[#C9F36A]">
              Customer Care
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#DCE6EB]/85">
              <li>
                <Link href="/downloads" className="hover:text-[#C9F36A]">
                  My Downloads
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-[#C9F36A]">
                  Shopping Cart
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#C9F36A]">
                  About RepForge
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[#C9F36A]">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#C9F36A]">
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-widest text-[#C9F36A]">
              Policies &amp; Operations
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#DCE6EB]/85">
              <li>
                <Link href="/privacy" className="hover:text-[#C9F36A]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#C9F36A]">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="hover:text-[#C9F36A]">
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-[#C9F36A]">
                  Admin Dashboard (Preview)
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#F5F5F0]/15 pt-8 text-xs text-[#DCE6EB]/70 sm:flex-row sm:items-center">
          <p>© 2026 RepForge. Plan your workouts. Track your progress. Build your strength.</p>
          <p>Serving US · UK · Canada · Australia · India · Worldwide</p>
        </div>
      </div>
    </footer>
  );
}
