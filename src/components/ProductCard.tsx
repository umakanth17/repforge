"use client";

import Link from "next/link";
import { ArrowRight, Check, ExternalLink, ShoppingBag } from "lucide-react";
import { formatUsd, Product } from "@/lib/products";
import { useCart } from "./CartProvider";
import { ProductPreviewVisual } from "./ProductPreviewVisual";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <article
      className={`flex flex-col justify-between rounded-2xl border p-5 transition-shadow hover:shadow-lg ${
        product.isBestseller
          ? "border-[#1B2118] bg-white ring-2 ring-[#C9F36A]"
          : "border-[#D6DDD2] bg-white"
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center rounded-md px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider ${
              product.isBestseller
                ? "bg-[#C9F36A] text-[#1B2118]"
                : "bg-[#DCE6EB] text-[#1B2118]"
            }`}
          >
            {product.badge}
          </span>
          <span className="font-mono text-xs font-medium text-[#4A5445]">
            {product.category}
          </span>
        </div>

        <div className="mt-4">
          <ProductPreviewVisual variant={product.previewVariant} compact />
        </div>

        <div className="mt-5 flex items-baseline justify-between gap-3">
          <h3 className="font-display text-3xl font-extrabold uppercase tracking-tight text-[#1B2118]">
            {product.title}
          </h3>
          <div className="flex items-baseline gap-2">
            {product.compareAtPrice && (
              <span className="font-mono text-sm text-[#4A5445] line-through tabular-nums">
                {formatUsd(product.compareAtPrice)}
              </span>
            )}
            <span className="font-mono text-2xl font-bold text-[#1B2118] tabular-nums">
              {formatUsd(product.price)}
            </span>
          </div>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-[#4A5445]">
          {product.shortDescription}
        </p>

        <ul className="mt-4 space-y-1.5 border-t border-[#F5F5F0] pt-4 text-sm text-[#1B2118]">
          {product.features.slice(0, 4).map((feature) => (
            <li key={feature} className="flex items-start gap-2">
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-[#1B2118]"
                aria-hidden="true"
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-2.5 pt-2">
        {product.externalCheckoutUrl ? (
          <>
            <a
              href={product.externalCheckoutUrl}
              className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-lg border border-[#D6DDD2] bg-[#F5F5F0] px-3 py-2 text-sm font-bold text-[#1B2118] transition-colors hover:border-[#1B2118] hover:bg-[#DCE6EB]"
            >
              Details
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={product.externalCheckoutUrl}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#1B2118] px-3 py-2 text-sm font-bold text-[#C9F36A] transition-colors hover:bg-[#2a3326]"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              Get Bundle
            </a>
          </>
        ) : (
          <>
            <Link
              href={`/products/${product.slug}`}
              className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-lg border border-[#D6DDD2] bg-[#F5F5F0] px-3 py-2 text-sm font-bold text-[#1B2118] transition-colors hover:border-[#1B2118] hover:bg-[#DCE6EB]"
            >
              Details
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={() => addItem(product.id, true)}
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#1B2118] px-3 py-2 text-sm font-bold text-[#C9F36A] transition-colors hover:bg-[#2a3326]"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              Add to Cart
            </button>
          </>
        )}
      </div>
    </article>
  );
}
