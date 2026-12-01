"use client";

import { useEffect, useState } from "react";
import { BarChart3, DollarSign, Package, ShoppingCart, Users } from "lucide-react";
import { ADMIN_DEMO_DATA, formatUsd } from "@/lib/products";
import type { DbCoupon, DbOrder, DbProduct } from "@/lib/db";

interface AdminAnalytics {
  totalRevenue: number;
  totalOrders: number;
  uniqueCustomers: number;
  totalDownloads: number;
  bestsellers: { title: string; units: number; revenue: number }[];
  recentOrders: DbOrder[];
  products: DbProduct[];
  coupons: DbCoupon[];
  contactCount: number;
}

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState<
    "overview" | "products" | "orders" | "coupons"
  >("overview");
  const [analytics, setAnalytics] = useState<AdminAnalytics | null>(null);
  const [loading, setLoading] = useState(true);

  async function refreshAnalytics() {
    const res = await fetch("/api/admin", { cache: "no-store" });
    const data = (await res.json()) as AdminAnalytics;
    setAnalytics(data);
    setLoading(false);
  }

  useEffect(() => {
    let cancelled = false;
    async function init() {
      try {
        const res = await fetch("/api/admin", { cache: "no-store" });
        const data = (await res.json()) as AdminAnalytics;
        if (!cancelled) setAnalytics(data);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    init();
    return () => {
      cancelled = true;
    };
  }, []);

  async function toggleProductStatus(product: DbProduct) {
    await fetch("/api/products", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: product.id, active: !product.active }),
    });
    await refreshAnalytics();
  }

  async function updateProductPrice(product: DbProduct, nextPrice: number) {
    if (!Number.isFinite(nextPrice) || nextPrice <= 0) return;
    await fetch("/api/products", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: product.id, price: nextPrice }),
    });
    await refreshAnalytics();
  }

  async function handleRefund(reference: string) {
    await fetch("/api/orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reference, action: "refund" }),
    });
    await refreshAnalytics();
  }

  const maxRev = Math.max(...ADMIN_DEMO_DATA.monthlyRevenue.map((m) => m.revenue));

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[#D6DDD2] pb-6 md:flex-row md:items-end">
        <div>
          <span className="inline-block rounded bg-[#C9F36A] px-2.5 py-0.5 font-mono text-xs font-bold uppercase text-[#1B2118]">
            Live Store Operations
          </span>
          <h1 className="mt-2 font-display text-5xl font-extrabold uppercase tracking-tight text-[#1B2118]">
            RepForge Admin Dashboard
          </h1>
          <p className="mt-1 text-sm text-[#4A5445]">
            Connected to server persistence: manage products, pricing, orders,
            downloads, and USD revenue analytics.
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Admin sections">
          {(
            [
              ["overview", "Overview"],
              ["products", "Products"],
              ["orders", "Orders"],
              ["coupons", "Coupons"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={activeTab === id}
              onClick={() => setActiveTab(id)}
              className={`min-h-[42px] cursor-pointer rounded-lg border px-4 text-sm font-bold transition-colors ${
                activeTab === id
                  ? "border-[#1B2118] bg-[#1B2118] text-[#C9F36A]"
                  : "border-[#D6DDD2] bg-white text-[#1B2118] hover:bg-[#DCE6EB]/60"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {loading || !analytics ? (
        <p className="mt-8 text-sm text-[#4A5445]">Loading live store metrics...</p>
      ) : (
        <>
          {activeTab === "overview" && (
            <div className="mt-8 space-y-8">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    label: "Live Gross Revenue",
                    value: formatUsd(analytics.totalRevenue),
                    delta: "Verified paid orders",
                    icon: DollarSign,
                  },
                  {
                    label: "Paid Orders",
                    value: String(analytics.totalOrders),
                    delta: `${analytics.recentOrders.length} total records`,
                    icon: ShoppingCart,
                  },
                  {
                    label: "Customers",
                    value: String(analytics.uniqueCustomers),
                    delta: `${analytics.contactCount} support inquiries`,
                    icon: Users,
                  },
                  {
                    label: "Verified Downloads",
                    value: String(analytics.totalDownloads),
                    delta: "Signed token deliveries",
                    icon: BarChart3,
                  },
                ].map((kpi) => {
                  const Icon = kpi.icon;
                  return (
                    <div
                      key={kpi.label}
                      className="rounded-2xl border border-[#D6DDD2] bg-white p-5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#4A5445]">
                          {kpi.label}
                        </span>
                        <Icon className="h-4 w-4 text-[#1B2118]" aria-hidden="true" />
                      </div>
                      <p className="mt-2 font-mono text-3xl font-bold text-[#1B2118] tabular-nums">
                        {kpi.value}
                      </p>
                      <p className="mt-1 text-xs font-medium text-[#4A5445]">
                        {kpi.delta}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="grid gap-6 lg:grid-cols-12">
                <div className="rounded-2xl border border-[#D6DDD2] bg-[#1B2118] p-6 text-[#F5F5F0] lg:col-span-7">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-2xl font-bold uppercase">
                      Monthly Revenue Trend (USD)
                    </h2>
                    <span className="font-mono text-xs text-[#C9F36A]">
                      Jun–Nov 2026
                    </span>
                  </div>

                  <div className="mt-6 grid grid-cols-6 items-end gap-3 pt-4">
                    {ADMIN_DEMO_DATA.monthlyRevenue.map((item) => {
                      const pct = Math.round((item.revenue / maxRev) * 100);
                      return (
                        <div
                          key={item.month}
                          className="flex flex-col items-center gap-2"
                        >
                          <span className="font-mono text-[11px] text-[#C9F36A] tabular-nums">
                            ${item.revenue}
                          </span>
                          <div className="flex h-36 w-full items-end rounded-md bg-[#232B1F] p-1">
                            <div
                              className="w-full rounded-sm bg-[#C9F36A]"
                              style={{ height: `${pct}%` }}
                            />
                          </div>
                          <span className="font-mono text-xs text-[#DCE6EB]">
                            {item.month}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="rounded-2xl border border-[#D6DDD2] bg-white p-6 lg:col-span-5">
                  <h2 className="font-display text-2xl font-bold uppercase text-[#1B2118]">
                    Best-Selling Trackers
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {analytics.bestsellers.map((row) => (
                      <li
                        key={row.title}
                        className="rounded-xl border border-[#D6DDD2] bg-[#F5F5F0] p-4"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-[#1B2118]">
                            {row.title}
                          </span>
                          <span className="font-mono text-sm font-bold text-[#1B2118] tabular-nums">
                            {formatUsd(row.revenue)}
                          </span>
                        </div>
                        <p className="mt-1 font-mono text-xs text-[#4A5445]">
                          {row.units} unit(s) sold
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === "products" && (
            <div className="mt-8 overflow-x-auto rounded-2xl border border-[#D6DDD2] bg-white">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#D6DDD2] bg-[#DCE6EB]/55 font-mono text-xs uppercase text-[#1B2118]">
                    <th className="px-5 py-3.5">Product</th>
                    <th className="px-5 py-3.5">Category</th>
                    <th className="px-5 py-3.5">Price (USD)</th>
                    <th className="px-5 py-3.5">Files</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F5F5F0]">
                  {analytics.products.map((product) => (
                    <tr key={product.id}>
                      <td className="px-5 py-4 font-bold text-[#1B2118]">
                        <span className="inline-flex items-center gap-2">
                          <Package
                            className="h-4 w-4 text-[#4A5445]"
                            aria-hidden="true"
                          />
                          {product.title}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-[#4A5445]">
                        {product.category}
                      </td>
                      <td className="px-5 py-4 font-mono font-bold tabular-nums">
                        {formatUsd(product.price)}
                      </td>
                      <td className="px-5 py-4 font-mono text-xs text-[#4A5445]">
                        {product.deliverables.length} files
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={`inline-block rounded px-2 py-0.5 font-mono text-xs font-bold ${
                            product.active
                              ? "bg-[#C9F36A] text-[#1B2118]"
                              : "bg-[#DCE6EB] text-[#4A5445]"
                          }`}
                        >
                          {product.active ? "ACTIVE" : "PAUSED"}
                        </span>
                      </td>
                      <td className="space-x-2 px-5 py-4 text-right">
                        <button
                          type="button"
                          onClick={() =>
                            void updateProductPrice(product, product.price + 1)
                          }
                          className="min-h-[36px] cursor-pointer rounded-lg border border-[#D6DDD2] px-2.5 text-xs font-bold text-[#1B2118] hover:border-[#1B2118]"
                        >
                          +$1
                        </button>
                        <button
                          type="button"
                          onClick={() => void toggleProductStatus(product)}
                          className="min-h-[36px] cursor-pointer rounded-lg border border-[#D6DDD2] px-3 text-xs font-bold text-[#1B2118] hover:border-[#1B2118]"
                        >
                          {product.active ? "Pause" : "Activate"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === "orders" && (
            <div className="mt-8 overflow-x-auto rounded-2xl border border-[#D6DDD2] bg-white">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[#D6DDD2] bg-[#DCE6EB]/55 font-mono text-[11px] uppercase text-[#1B2118]">
                    <th className="px-3.5 py-3">Order ID</th>
                    <th className="px-3.5 py-3">Customer</th>
                    <th className="px-3.5 py-3">Country</th>
                    <th className="px-3.5 py-3">Items</th>
                    <th className="px-3.5 py-3">Total</th>
                    <th className="px-3.5 py-3">DL</th>
                    <th className="px-3.5 py-3">Status</th>
                    <th className="px-3.5 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F5F5F0]">
                  {analytics.recentOrders.map((tx) => (
                    <tr key={tx.reference}>
                      <td className="whitespace-nowrap px-3.5 py-3.5 font-mono font-bold text-[#1B2118]">
                        {tx.reference}
                      </td>
                      <td className="max-w-[180px] truncate px-3.5 py-3.5 text-[#4A5445]">
                        {tx.email}
                      </td>
                      <td className="whitespace-nowrap px-3.5 py-3.5 text-[#1B2118]">
                        {tx.country}
                      </td>
                      <td className="max-w-[200px] truncate px-3.5 py-3.5 font-medium text-[#1B2118]">
                        {tx.items.map((i) => i.title).join(", ")}
                      </td>
                      <td className="whitespace-nowrap px-3.5 py-3.5 font-mono font-bold tabular-nums">
                        {formatUsd(tx.total)}
                      </td>
                      <td className="whitespace-nowrap px-3.5 py-3.5 font-mono text-xs text-[#4A5445]">
                        {tx.downloadCount}x
                      </td>
                      <td className="whitespace-nowrap px-3.5 py-3.5">
                        <span
                          className={`rounded px-2 py-0.5 font-mono text-xs font-bold ${
                            tx.paymentStatus === "paid"
                              ? "bg-[#C9F36A] text-[#1B2118]"
                              : "bg-[#DCE6EB] text-[#4A5445]"
                          }`}
                        >
                          {tx.paymentStatus.toUpperCase()}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-3.5 py-3.5 text-right">
                        {tx.paymentStatus === "paid" && (
                          <button
                            type="button"
                            onClick={() => void handleRefund(tx.reference)}
                            className="min-h-[34px] cursor-pointer rounded-lg border border-[#D6DDD2] px-2.5 text-xs font-bold text-[#1B2118] hover:border-[#1B2118]"
                          >
                            Refund
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === "coupons" && (
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {analytics.coupons.map((coupon) => (
                <div
                  key={coupon.code}
                  className="rounded-2xl border border-[#D6DDD2] bg-white p-6"
                >
                  <span className="rounded bg-[#1B2118] px-3 py-1 font-mono text-sm font-bold text-[#C9F36A]">
                    {coupon.code}
                  </span>
                  <p className="mt-3 font-display text-2xl font-bold uppercase text-[#1B2118]">
                    {coupon.discountPercent}% Off Storewide
                  </p>
                  <p className="mt-1 text-sm text-[#4A5445]">{coupon.label}</p>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
