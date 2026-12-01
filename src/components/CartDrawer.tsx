"use client";

import Link from "next/link";
import { useEffect } from "react";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart } from "./CartProvider";
import { formatUsd } from "@/lib/products";

export function CartDrawer() {
  const {
    items,
    subtotal,
    discount,
    couponCode,
    totalBeforeTax,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
  } = useCart();

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button
        type="button"
        aria-label="Close cart overlay"
        onClick={closeDrawer}
        className="fixed inset-0 cursor-pointer bg-[#1B2118]/60 backdrop-blur-xs"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#D6DDD2] bg-[#F5F5F0] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[#D6DDD2] px-6 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-[#1B2118]" aria-hidden="true" />
            <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-[#1B2118]">
              Your Cart
            </h2>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-lg border border-[#D6DDD2] bg-white text-[#1B2118] hover:bg-[#DCE6EB]"
            aria-label="Close cart"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DCE6EB] text-[#1B2118]">
                <ShoppingBag className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="font-display text-2xl font-bold uppercase text-[#1B2118]">
                Your cart is empty
              </p>
              <p className="mt-2 max-w-xs text-sm text-[#4A5445]">
                Explore our downloadable workout logs, strength trackers, and complete bundles.
              </p>
              <Link
                href="/shop"
                onClick={closeDrawer}
                className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#C9F36A] px-5 py-2.5 text-sm font-bold text-[#1B2118] transition-colors hover:bg-[#bce859]"
              >
                Explore Trackers
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map(({ product, quantity }) => (
                <li
                  key={product.id}
                  className="rounded-xl border border-[#D6DDD2] bg-white p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="inline-block rounded bg-[#DCE6EB] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#1B2118]">
                        {product.category}
                      </span>
                      <Link
                        href={`/products/${product.slug}`}
                        onClick={closeDrawer}
                        className="mt-1.5 block font-display text-xl font-bold text-[#1B2118] hover:underline"
                      >
                        {product.title}
                      </Link>
                      <p className="text-xs text-[#4A5445]">
                        {product.formats.join(" · ")}
                      </p>
                    </div>
                    <p className="font-mono text-base font-semibold text-[#1B2118] tabular-nums">
                      {formatUsd(product.price * quantity)}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#F5F5F0] pt-3">
                    <div className="inline-flex items-center rounded-lg border border-[#D6DDD2] bg-[#F5F5F0]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center text-[#1B2118] hover:bg-[#DCE6EB]"
                        aria-label={`Decrease quantity of ${product.title}`}
                      >
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <span className="w-8 text-center font-mono text-sm font-semibold tabular-nums">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center text-[#1B2118] hover:bg-[#DCE6EB]"
                        aria-label={`Increase quantity of ${product.title}`}
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeItem(product.id)}
                      className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold text-[#4A5445] hover:bg-[#DCE6EB]/60 hover:text-[#1B2118]"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-[#D6DDD2] bg-white px-6 py-5">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-[#4A5445]">
                <span>Subtotal</span>
                <span className="font-mono font-semibold text-[#1B2118] tabular-nums">
                  {formatUsd(subtotal)}
                </span>
              </div>
              {discount > 0 && couponCode && (
                <div className="flex justify-between text-[#1B2118]">
                  <span>Discount ({couponCode})</span>
                  <span className="font-mono font-semibold tabular-nums">
                    -{formatUsd(discount)}
                  </span>
                </div>
              )}
              <div className="flex justify-between border-t border-[#D6DDD2] pt-2 text-base font-bold text-[#1B2118]">
                <span>Total (USD)</span>
                <span className="font-mono text-lg tabular-nums">
                  {formatUsd(totalBeforeTax)}
                </span>
              </div>
              <p className="text-xs text-[#4A5445]">
                Applicable country taxes calculated at checkout.
              </p>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <Link
                href="/cart"
                onClick={closeDrawer}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#1B2118] px-4 py-2.5 text-sm font-bold text-[#1B2118] transition-colors hover:bg-[#DCE6EB]"
              >
                View Cart
              </Link>
              <Link
                href="/checkout"
                onClick={closeDrawer}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#C9F36A] px-4 py-2.5 text-sm font-bold text-[#1B2118] transition-colors hover:bg-[#bce859]"
              >
                Checkout
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
