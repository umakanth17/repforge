"use client";

import { useState } from "react";
import { PRODUCTS, Product } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";

const CATEGORIES: ("All" | Product["category"])[] = [
  "All",
  "Workout Logs",
  "Strength & Analytics",
  "Bundles",
];

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | Product["category"]
  >("All");

  const filtered =
    selectedCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="flex flex-col justify-between gap-6 border-b border-[#D6DDD2] pb-8 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#4A5445]">
            RepForge Digital Catalogue
          </p>
          <h1 className="mt-1 font-display text-5xl font-extrabold uppercase tracking-tight text-[#1B2118]">
            Shop Gym Trackers
          </h1>
          <p className="mt-2 max-w-xl text-base text-[#4A5445]">
            One-time USD purchases with instant Excel, Google Sheets, and PDF delivery
            worldwide.
          </p>
        </div>

        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter trackers by category"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={active}
                className={`min-h-[44px] cursor-pointer rounded-lg border px-4 py-2 text-sm font-bold transition-colors ${
                  active
                    ? "border-[#1B2118] bg-[#1B2118] text-[#C9F36A]"
                    : "border-[#D6DDD2] bg-white text-[#1B2118] hover:border-[#1B2118] hover:bg-[#DCE6EB]/60"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
