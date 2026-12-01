"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Calendar, Download, FileSpreadsheet, Search } from "lucide-react";
import { formatUsd } from "@/lib/products";
import type { DbOrder } from "@/lib/db";

export default function DownloadsPage() {
  const [orders, setOrders] = useState<DbOrder[]>([]);
  const [emailFilter, setEmailFilter] = useState("");
  const [loading, setLoading] = useState(true);

  async function fetchOrders(email?: string) {
    setLoading(true);
    try {
      const query = email?.trim()
        ? `?email=${encodeURIComponent(email.trim())}`
        : "";
      const res = await fetch(`/api/orders${query}`, { cache: "no-store" });
      const data = (await res.json()) as { orders?: DbOrder[] };
      setOrders(data.orders ?? []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let cancelled = false;
    async function init() {
      try {
        const res = await fetch("/api/orders", { cache: "no-store" });
        const data = (await res.json()) as { orders?: DbOrder[] };
        if (!cancelled) setOrders(data.orders ?? []);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    init();
    return () => {
      cancelled = true;
    };
  }, []);

  function handleFilterSubmit(e: React.FormEvent) {
    e.preventDefault();
    void fetchOrders(emailFilter);
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[#D6DDD2] pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#4A5445]">
            Customer Library · Signed Token Delivery
          </p>
          <h1 className="mt-1 font-display text-5xl font-extrabold uppercase tracking-tight text-[#1B2118]">
            My Downloads
          </h1>
          <p className="mt-2 text-base text-[#4A5445]">
            Download real Excel (`.xlsx`), printable PDF, and Google Sheets setup
            files via time-limited signed links.
          </p>
        </div>
        <Link
          href="/shop"
          className="inline-flex min-h-[44px] items-center rounded-xl bg-[#C9F36A] px-5 py-2.5 text-sm font-bold text-[#1B2118]"
        >
          Shop More Trackers
        </Link>
      </div>

      <form
        onSubmit={handleFilterSubmit}
        className="mt-6 flex flex-wrap gap-2 rounded-2xl border border-[#D6DDD2] bg-white p-4"
      >
        <input
          type="email"
          value={emailFilter}
          onChange={(e) => setEmailFilter(e.target.value)}
          placeholder="Filter orders by customer email (leave blank for all)"
          aria-label="Filter orders by email"
          className="min-h-[42px] flex-1 rounded-lg border border-[#D6DDD2] bg-[#F5F5F0] px-3.5 text-sm text-[#1B2118]"
        />
        <button
          type="submit"
          className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-lg bg-[#1B2118] px-4 text-xs font-bold uppercase text-[#C9F36A]"
        >
          <Search className="h-3.5 w-3.5" aria-hidden="true" />
          Lookup Orders
        </button>
      </form>

      {loading ? (
        <p className="mt-8 text-sm text-[#4A5445]">Loading order library...</p>
      ) : orders.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-[#D6DDD2] bg-white p-8 text-center">
          <p className="font-display text-2xl font-bold uppercase text-[#1B2118]">
            No matching orders found
          </p>
          <p className="mt-2 text-sm text-[#4A5445]">
            Clear the email filter or purchase a tracker from the Shop.
          </p>
        </div>
      ) : (
        <div className="mt-8 space-y-6">
          {orders.map((order) => (
            <section
              key={order.reference}
              className="rounded-2xl border border-[#D6DDD2] bg-white p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F5F5F0] pb-4">
                <div>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#4A5445]">
                    Order {order.reference} · {order.email}
                  </span>
                  <p className="mt-0.5 flex items-center gap-1.5 text-sm font-semibold text-[#1B2118]">
                    <Calendar
                      className="h-4 w-4 text-[#4A5445]"
                      aria-hidden="true"
                    />
                    Purchased{" "}
                    {new Date(order.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}{" "}
                    · {order.country}
                  </p>
                </div>
                <div className="text-right">
                  <span
                    className={`inline-block rounded-md px-2.5 py-1 font-mono text-xs font-bold ${
                      order.paymentStatus === "paid"
                        ? "bg-[#C9F36A] text-[#1B2118]"
                        : "bg-[#DCE6EB] text-[#4A5445]"
                    }`}
                  >
                    {order.paymentStatus.toUpperCase()} · {formatUsd(order.total)} USD
                  </span>
                </div>
              </div>

              <div className="mt-4 space-y-4">
                {order.items.map((item) => (
                  <div
                    key={item.productId}
                    className="rounded-xl border border-[#D6DDD2] bg-[#F5F5F0] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="font-display text-2xl font-bold uppercase text-[#1B2118]">
                        {item.title}
                      </h2>
                      <span className="font-mono text-xs font-semibold text-[#4A5445]">
                        {order.downloadCount} download(s) logged
                      </span>
                    </div>

                    {order.paymentStatus === "paid" ? (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {item.deliverables.map((file) => (
                          <a
                            key={file.filename}
                            href={`/api/downloads/${encodeURIComponent(file.token)}`}
                            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#1B2118] px-3.5 py-2 font-mono text-xs font-semibold text-[#C9F36A] hover:bg-[#2a3326]"
                          >
                            <FileSpreadsheet
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            <span>{file.filename}</span>
                            <Download className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    ) : (
                      <p className="mt-2 text-xs font-semibold text-[#4A5445]">
                        Downloads revoked because this order was refunded.
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
