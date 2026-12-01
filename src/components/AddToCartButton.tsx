"use client";

import Link from "next/link";
import { ExternalLink, ShoppingBag, Zap } from "lucide-react";
import { useCart } from "./CartProvider";
import { formatUsd, PRODUCTS } from "@/lib/products";

export function AddToCartButton({
  productId,
  price,
}: {
  productId: string;
  price: number;
}) {
  const { addItem } = useCart();
  const product = PRODUCTS.find((p) => p.id === productId);

  if (product?.externalCheckoutUrl) {
    return (
      <div className="flex flex-wrap gap-3">
        <a
          href={product.externalCheckoutUrl}
          className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#C9F36A] px-6 py-3 text-base font-bold text-[#1B2118] transition-colors hover:bg-[#bce859]"
        >
          <ExternalLink className="h-5 w-5" aria-hidden="true" />
          Get Bundle on Whop · {formatUsd(price)}
        </a>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-3">
      <button
        type="button"
        onClick={() => addItem(productId, true)}
        className="inline-flex min-h-[48px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#C9F36A] px-6 py-3 text-base font-bold text-[#1B2118] transition-colors hover:bg-[#bce859]"
      >
        <ShoppingBag className="h-5 w-5" aria-hidden="true" />
        Add to Cart · {formatUsd(price)}
      </button>
      <Link
        href="/checkout"
        onClick={() => addItem(productId, false)}
        className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#1B2118] px-6 py-3 text-base font-bold text-[#F5F5F0] transition-colors hover:bg-[#2a3326]"
      >
        <Zap className="h-4 w-4 text-[#C9F36A]" aria-hidden="true" />
        Buy Now
      </Link>
    </div>
  );
}
