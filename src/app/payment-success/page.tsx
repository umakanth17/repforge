"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Download, Mail } from "lucide-react";
import { formatUsd } from "@/lib/products";
import type { DbOrder } from "@/lib/db";

function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const refParam = searchParams.get("ref");
  const [order, setOrder] = useState<DbOrder | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    async function loadOrder() {
      try {
        const url = refParam
          ? `/api/orders?ref=${encodeURIComponent(refParam)}`
          : "/api/orders";
        const res = await fetch(url, { cache: "no-store" });
        const data = (await res.json()) as {
          order?: DbOrder;
          orders?: DbOrder[];
        };
        if (cancelled) return;
        setOrder(data.order ?? data.orders?.[0] ?? null);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    loadOrder();
    return () => {
      cancelled = true;
    };
  }, [refParam]);

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-sm text-[#4A5445]">
        Loading verified order confirmation...
      </div>
    );
  }

  if (!order) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <h1 className="font-display text-4xl font-extrabold uppercase text-[#1B2118]">
          Order Not Found
        </h1>
        <Link
          href="/downloads"
          className="mt-6 inline-flex min-h-[44px] items-center rounded-xl bg-[#C9F36A] px-5 py-2.5 text-sm font-bold text-[#1B2118]"
        >
          View My Downloads
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="rounded-3xl border border-[#1B2118]/15 bg-white p-8 shadow-sm sm:p-10">
        <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C9F36A] text-[#1B2118]">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </div>

        <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-widest text-[#4A5445]">
          Order Confirmed · Reference {order.reference}
        </p>
        <h1 className="mt-1 font-display text-5xl font-extrabold uppercase tracking-tight text-[#1B2118]">
          Payment Successful
        </h1>
        <p className="mt-3 text-base text-[#4A5445]">
          Your signed digital tracker files are ready below. Confirmation sent to{" "}
          <strong className="text-[#1B2118]">{order.email}</strong>.
        </p>

        <div className="mt-6 flex items-center gap-2.5 rounded-xl bg-[#DCE6EB]/65 px-4 py-3 text-sm text-[#1B2118]">
          <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            Order Total:{" "}
            <strong className="font-mono">{formatUsd(order.total)} USD</strong> ·
            Billing Country: <strong>{order.country}</strong>
          </span>
        </div>

        <div className="mt-8 space-y-4">
          <h2 className="font-display text-2xl font-bold uppercase text-[#1B2118]">
            Your Digital Downloads
          </h2>
          {order.items.map((item) => (
            <div
              key={item.productId}
              className="rounded-2xl border border-[#D6DDD2] bg-[#F5F5F0] p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-2xl font-bold uppercase text-[#1B2118]">
                  {item.title}
                </h3>
                <span className="font-mono text-sm font-bold text-[#1B2118]">
                  {formatUsd(item.price)}
                </span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {item.deliverables.map((file) => (
                  <a
                    key={file.filename}
                    href={`/api/downloads/${encodeURIComponent(file.token)}`}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#1B2118] px-3.5 py-2 font-mono text-xs font-semibold text-[#C9F36A] hover:bg-[#2a3326]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    {file.filename}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3 border-t border-[#D6DDD2] pt-6">
          <Link
            href="/downloads"
            className="inline-flex min-h-[44px] items-center rounded-xl bg-[#C9F36A] px-5 py-2.5 text-sm font-bold text-[#1B2118]"
          >
            Go to My Downloads
          </Link>
          <Link
            href="/shop"
            className="inline-flex min-h-[44px] items-center rounded-xl border border-[#D6DDD2] px-5 py-2.5 text-sm font-bold text-[#1B2118]"
          >
            Back to Shop
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-4 py-16 text-sm text-[#4A5445]">
          Loading order confirmation...
        </div>
      }
    >
      <PaymentSuccessContent />
    </Suspense>
  );
}
