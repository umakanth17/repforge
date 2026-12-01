"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Lock, ShieldCheck } from "lucide-react";
import { useCart } from "@/components/CartProvider";
import { formatUsd } from "@/lib/products";

const COUNTRIES: { name: string; taxRate: number; taxLabel: string }[] = [
  { name: "United States", taxRate: 0, taxLabel: "0% (region-dependent)" },
  { name: "United Kingdom", taxRate: 0.2, taxLabel: "20% VAT" },
  { name: "Canada", taxRate: 0.05, taxLabel: "5% GST" },
  { name: "Australia", taxRate: 0.1, taxLabel: "10% GST" },
  { name: "India", taxRate: 0.18, taxLabel: "18% GST" },
  { name: "Other International", taxRate: 0, taxLabel: "0% (varies by jurisdiction)" },
];

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, discount, couponCode, totalBeforeTax, clearCart } =
    useCart();

  const [email, setEmail] = useState("");
  const [country, setCountry] = useState(COUNTRIES[0].name);
  const [paymentMethod, setPaymentMethod] = useState<"stripe" | "wallet">("stripe");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selectedCountry =
    COUNTRIES.find((c) => c.name === country) ?? COUNTRIES[0];
  const estimatedTax = Number((totalBeforeTax * selectedCountry.taxRate).toFixed(2));
  const grandTotal = Number((totalBeforeTax + estimatedTax).toFixed(2));

  async function handleCheckout(e: React.FormEvent) {
    e.preventDefault();
    if (items.length === 0) {
      setError("Your cart is empty. Add a tracker before checking out.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid email address for download delivery.");
      return;
    }
    if (!acceptedTerms) {
      setError("Please accept the Terms & Conditions and Refund Policy.");
      return;
    }

    setError(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          country: selectedCountry.name,
          paymentProvider: paymentMethod,
          couponCode,
          items: items.map((item) => ({
            productId: item.product.id,
            quantity: item.quantity,
          })),
        }),
      });

      const data = (await response.json()) as {
        order?: { reference: string };
        error?: string;
      };

      if (!response.ok || !data.order) {
        setError(data.error || "Checkout verification failed.");
        setSubmitting(false);
        return;
      }

      clearCart();
      router.push(
        `/payment-success?ref=${encodeURIComponent(data.order.reference)}`
      );
    } catch {
      setError("Network error while verifying order. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="border-b border-[#D6DDD2] pb-6">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#4A5445]">
          Secure USD Checkout
        </p>
        <h1 className="mt-1 font-display text-5xl font-extrabold uppercase tracking-tight text-[#1B2118]">
          Checkout
        </h1>
      </div>

      <div className="mt-6 rounded-xl border border-[#1B2118]/15 bg-[#DCE6EB] p-4 text-sm text-[#1B2118]">
        <strong>Server-Verified Digital Delivery:</strong> Totals, promo codes, tax
        rates, and time-limited download tokens are computed and signed on the backend.
        Card details are never stored in RepForge&apos;s database.
      </div>

      {items.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-[#D6DDD2] bg-white p-8 text-center">
          <p className="font-display text-2xl font-bold uppercase text-[#1B2118]">
            No items in cart
          </p>
          <p className="mt-2 text-sm text-[#4A5445]">
            Select a workout tracker first to proceed to checkout and instant download
            delivery.
          </p>
          <Link
            href="/shop"
            className="mt-5 inline-flex min-h-[44px] items-center rounded-xl bg-[#C9F36A] px-5 py-2.5 text-sm font-bold text-[#1B2118]"
          >
            Browse Trackers
          </Link>
        </div>
      ) : (
        <form onSubmit={handleCheckout} className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 rounded-2xl border border-[#D6DDD2] bg-white p-6 lg:col-span-7">
            <h2 className="font-display text-2xl font-bold uppercase text-[#1B2118]">
              1. Customer &amp; Delivery Details
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label
                  htmlFor="checkout-email"
                  className="block text-sm font-bold text-[#1B2118]"
                >
                  Email Address (for order confirmation &amp; download link)
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D6DDD2] bg-[#F5F5F0] px-3.5 text-sm text-[#1B2118]"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="checkout-country"
                  className="block text-sm font-bold text-[#1B2118]"
                >
                  Billing Country
                </label>
                <select
                  id="checkout-country"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D6DDD2] bg-[#F5F5F0] px-3.5 text-sm text-[#1B2118]"
                >
                  {COUNTRIES.map((c) => (
                    <option key={c.name} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="border-t border-[#D6DDD2] pt-6">
              <h2 className="font-display text-2xl font-bold uppercase text-[#1B2118]">
                2. Payment Method (Gateway Hosted)
              </h2>
              <p className="mt-1 text-xs text-[#4A5445]">
                Hosted payment gateway abstraction. Ready for live Stripe Checkout keys
                in production.
              </p>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("stripe")}
                  aria-pressed={paymentMethod === "stripe"}
                  className={`min-h-[48px] cursor-pointer rounded-xl border p-3.5 text-left transition-colors ${
                    paymentMethod === "stripe"
                      ? "border-[#1B2118] bg-[#DCE6EB]/65"
                      : "border-[#D6DDD2] bg-[#F5F5F0]"
                  }`}
                >
                  <span className="block text-sm font-bold text-[#1B2118]">
                    International Card (Stripe)
                  </span>
                  <span className="block text-xs text-[#4A5445]">
                    Visa, Mastercard, Amex in USD
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod("wallet")}
                  aria-pressed={paymentMethod === "wallet"}
                  className={`min-h-[48px] cursor-pointer rounded-xl border p-3.5 text-left transition-colors ${
                    paymentMethod === "wallet"
                      ? "border-[#1B2118] bg-[#DCE6EB]/65"
                      : "border-[#D6DDD2] bg-[#F5F5F0]"
                  }`}
                >
                  <span className="block text-sm font-bold text-[#1B2118]">
                    Apple Pay / Google Pay
                  </span>
                  <span className="block text-xs text-[#4A5445]">
                    One-tap mobile &amp; desktop express pay
                  </span>
                </button>
              </div>
            </div>

            <div className="border-t border-[#D6DDD2] pt-5">
              <label className="flex cursor-pointer items-start gap-3 text-sm text-[#1B2118]">
                <input
                  type="checkbox"
                  checked={acceptedTerms}
                  onChange={(e) => setAcceptedTerms(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#1B2118]"
                />
                <span>
                  I agree to the{" "}
                  <Link href="/terms" className="font-bold underline">
                    Terms &amp; Conditions
                  </Link>{" "}
                  and acknowledge the{" "}
                  <Link href="/refund-policy" className="font-bold underline">
                    Digital Refund Policy
                  </Link>
                  .
                </span>
              </label>
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-lg border border-red-700/30 bg-red-50 px-4 py-3 text-sm font-semibold text-red-900"
              >
                {error}
              </div>
            )}
          </div>

          <aside className="h-fit rounded-2xl border border-[#D6DDD2] bg-white p-6 lg:col-span-5">
            <h2 className="font-display text-2xl font-bold uppercase text-[#1B2118]">
              Order Summary
            </h2>

            <ul className="mt-4 divide-y divide-[#F5F5F0]">
              {items.map(({ product, quantity }) => (
                <li
                  key={product.id}
                  className="flex items-center justify-between py-3 text-sm"
                >
                  <div>
                    <p className="font-bold text-[#1B2118]">{product.title}</p>
                    <p className="text-xs text-[#4A5445]">Qty {quantity}</p>
                  </div>
                  <span className="font-mono font-semibold text-[#1B2118] tabular-nums">
                    {formatUsd(product.price * quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-4 space-y-2 border-t border-[#D6DDD2] pt-4 text-sm">
              <div className="flex justify-between text-[#4A5445]">
                <span>Subtotal (USD)</span>
                <span className="font-mono font-semibold text-[#1B2118] tabular-nums">
                  {formatUsd(subtotal)}
                </span>
              </div>
              {discount > 0 && couponCode && (
                <div className="flex justify-between text-[#1B2118]">
                  <span>Coupon ({couponCode})</span>
                  <span className="font-mono font-semibold tabular-nums">
                    -{formatUsd(discount)}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-[#4A5445]">
                <span>Tax ({selectedCountry.taxLabel})</span>
                <span className="font-mono font-semibold text-[#1B2118] tabular-nums">
                  {formatUsd(estimatedTax)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#D6DDD2] pt-3 text-base font-bold text-[#1B2118]">
                <span>Total Due (USD)</span>
                <span className="font-mono text-2xl tabular-nums">
                  {formatUsd(grandTotal)}
                </span>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-6 inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#C9F36A] px-5 py-3 text-sm font-bold text-[#1B2118] transition-colors hover:bg-[#bce859] disabled:opacity-60"
            >
              <Lock className="h-4 w-4" aria-hidden="true" />
              {submitting
                ? "Verifying Order..."
                : `Complete Purchase · ${formatUsd(grandTotal)}`}
            </button>

            <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-[#4A5445]">
              <ShieldCheck className="h-4 w-4 text-[#1B2118]" aria-hidden="true" />
              Instant digital delivery · Never stores card data
            </p>
          </aside>
        </form>
      )}
    </div>
  );
}
