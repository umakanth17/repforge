"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2 } from "lucide-react";
import { useCart } from "@/components/CartProvider";
import { formatUsd } from "@/lib/products";

export default function CartPage() {
  const {
    items,
    subtotal,
    discount,
    couponCode,
    totalBeforeTax,
    updateQuantity,
    removeItem,
    applyCoupon,
    removeCoupon,
  } = useCart();

  const [codeInput, setCodeInput] = useState("");
  const [couponFeedback, setCouponFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  function handleCouponSubmit(e: React.FormEvent) {
    e.preventDefault();
    const res = applyCoupon(codeInput);
    setCouponFeedback(res);
    if (res.ok) setCodeInput("");
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="border-b border-[#D6DDD2] pb-6">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#4A5445]">
          Order Review
        </p>
        <h1 className="mt-1 font-display text-5xl font-extrabold uppercase tracking-tight text-[#1B2118]">
          Shopping Cart
        </h1>
      </div>

      {items.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-[#D6DDD2] bg-white p-10 text-center">
          <ShoppingBag className="mx-auto h-10 w-10 text-[#4A5445]" aria-hidden="true" />
          <h2 className="mt-4 font-display text-3xl font-bold uppercase text-[#1B2118]">
            Your cart is empty
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#4A5445]">
            Browse our downloadable workout logs and progress trackers to get started.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#C9F36A] px-6 py-2.5 text-sm font-bold text-[#1B2118] hover:bg-[#bce859]"
          >
            Continue Shopping
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            {items.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-[#D6DDD2] bg-white p-5 sm:flex-row sm:items-center"
              >
                <div>
                  <span className="rounded bg-[#DCE6EB] px-2 py-0.5 font-mono text-[11px] font-bold uppercase text-[#1B2118]">
                    {product.category}
                  </span>
                  <Link
                    href={`/products/${product.slug}`}
                    className="mt-1.5 block font-display text-2xl font-bold uppercase text-[#1B2118] hover:underline"
                  >
                    {product.title}
                  </Link>
                  <p className="text-xs text-[#4A5445]">
                    {product.formats.join(" · ")}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <div className="inline-flex items-center rounded-lg border border-[#D6DDD2] bg-[#F5F5F0]">
                    <button
                      type="button"
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                      className="inline-flex h-10 w-10 cursor-pointer items-center justify-center text-[#1B2118] hover:bg-[#DCE6EB]"
                      aria-label={`Decrease quantity of ${product.title}`}
                    >
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <span className="w-10 text-center font-mono text-sm font-bold tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      className="inline-flex h-10 w-10 cursor-pointer items-center justify-center text-[#1B2118] hover:bg-[#DCE6EB]"
                      aria-label={`Increase quantity of ${product.title}`}
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <span className="min-w-16 text-right font-mono text-lg font-bold text-[#1B2118] tabular-nums">
                    {formatUsd(product.price * quantity)}
                  </span>

                  <button
                    type="button"
                    onClick={() => removeItem(product.id)}
                    className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 rounded-lg border border-[#D6DDD2] px-3 text-xs font-semibold text-[#4A5445] hover:border-[#1B2118] hover:text-[#1B2118]"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Remove
                  </button>
                </div>
              </div>
            ))}

            <Link
              href="/shop"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-[#1B2118] underline decoration-[#C9F36A] decoration-2 underline-offset-4"
            >
              Continue Shopping
            </Link>
          </div>

          <aside className="rounded-2xl border border-[#D6DDD2] bg-white p-6 lg:col-span-4">
            <h2 className="font-display text-2xl font-bold uppercase text-[#1B2118]">
              Order Summary
            </h2>

            <form onSubmit={handleCouponSubmit} className="mt-4">
              <label
                htmlFor="coupon-code"
                className="block text-xs font-bold uppercase tracking-wider text-[#4A5445]"
              >
                Promo Code
              </label>
              <div className="mt-1.5 flex gap-2">
                <input
                  id="coupon-code"
                  type="text"
                  value={codeInput}
                  onChange={(e) => setCodeInput(e.target.value)}
                  placeholder="REPFORGE10"
                  className="min-h-[44px] flex-1 rounded-lg border border-[#D6DDD2] bg-[#F5F5F0] px-3 font-mono text-sm uppercase text-[#1B2118]"
                />
                <button
                  type="submit"
                  className="min-h-[44px] cursor-pointer rounded-lg bg-[#1B2118] px-4 text-xs font-bold uppercase text-[#C9F36A] hover:bg-[#2a3326]"
                >
                  Apply
                </button>
              </div>
              {couponFeedback && (
                <p className="mt-1.5 text-xs font-medium text-[#1B2118]">
                  {couponFeedback.message}
                </p>
              )}
              {couponCode && (
                <div className="mt-2 flex items-center justify-between rounded-lg bg-[#DCE6EB] px-3 py-1.5 text-xs font-semibold text-[#1B2118]">
                  <span className="inline-flex items-center gap-1.5 font-mono">
                    <Tag className="h-3.5 w-3.5" aria-hidden="true" />
                    {couponCode}
                  </span>
                  <button
                    type="button"
                    onClick={removeCoupon}
                    className="cursor-pointer underline"
                  >
                    Remove
                  </button>
                </div>
              )}
            </form>

            <div className="mt-6 space-y-2.5 border-t border-[#D6DDD2] pt-4 text-sm">
              <div className="flex justify-between text-[#4A5445]">
                <span>Subtotal</span>
                <span className="font-mono font-semibold text-[#1B2118] tabular-nums">
                  {formatUsd(subtotal)}
                </span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#1B2118]">
                  <span>Discount</span>
                  <span className="font-mono font-semibold tabular-nums">
                    -{formatUsd(discount)}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-[#4A5445]">
                <span>Estimated Taxes</span>
                <span>Calculated at checkout</span>
              </div>
              <div className="flex justify-between border-t border-[#D6DDD2] pt-3 text-base font-bold text-[#1B2118]">
                <span>Estimated Total (USD)</span>
                <span className="font-mono text-xl tabular-nums">
                  {formatUsd(totalBeforeTax)}
                </span>
              </div>
            </div>

            <Link
              href="/checkout"
              className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#C9F36A] px-5 py-3 text-sm font-bold text-[#1B2118] hover:bg-[#bce859]"
            >
              Proceed to Checkout
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
