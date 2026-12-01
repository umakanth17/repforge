import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, Check, Download, FileSpreadsheet, ShieldCheck } from "lucide-react";
import { FAQS, formatUsd, getProductBySlug, PRODUCTS } from "@/lib/products";
import { ProductPreviewVisual } from "@/components/ProductPreviewVisual";
import { FaqAccordion } from "@/components/FaqAccordion";
import { AddToCartButton } from "@/components/AddToCartButton";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  if (product.externalCheckoutUrl) {
    redirect(product.externalCheckoutUrl);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
      <Link
        href="/shop"
        className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-bold text-[#4A5445] hover:text-[#1B2118]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Shop
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-6">
          <div className="rounded-3xl border border-[#D6DDD2] bg-white p-6">
            <ProductPreviewVisual variant={product.previewVariant} />
          </div>

          <div className="rounded-2xl border border-[#D6DDD2] bg-[#DCE6EB]/65 p-5">
            <h2 className="font-display text-xl font-bold uppercase text-[#1B2118]">
              Included Digital Deliverables
            </h2>
            <ul className="mt-3 space-y-2 font-mono text-xs text-[#1B2118]">
              {product.deliverables.map((file) => (
                <li
                  key={file}
                  className="flex items-center justify-between rounded-lg border border-[#1B2118]/10 bg-white px-3 py-2"
                >
                  <span className="flex items-center gap-2">
                    <FileSpreadsheet className="h-4 w-4 text-[#4A5445]" aria-hidden="true" />
                    {file}
                  </span>
                  <span className="rounded bg-[#C9F36A] px-2 py-0.5 text-[10px] font-bold">
                    INSTANT
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-[#C9F36A] px-2.5 py-1 font-mono text-xs font-bold uppercase text-[#1B2118]">
              {product.badge}
            </span>
            <span className="rounded-md bg-[#DCE6EB] px-2.5 py-1 font-mono text-xs font-semibold uppercase text-[#1B2118]">
              {product.category}
            </span>
          </div>

          <h1 className="mt-4 font-display text-5xl font-extrabold uppercase tracking-tight text-[#1B2118]">
            {product.title}
          </h1>
          <p className="mt-1 text-lg font-medium text-[#4A5445]">
            {product.subtitle}
          </p>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="font-mono text-4xl font-bold text-[#1B2118] tabular-nums">
              {formatUsd(product.price)}
            </span>
            {product.compareAtPrice && (
              <span className="font-mono text-lg text-[#4A5445] line-through tabular-nums">
                {formatUsd(product.compareAtPrice)}
              </span>
            )}
            <span className="text-sm font-medium text-[#4A5445]">
              USD · One-time purchase
            </span>
          </div>

          <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-[#1B2118]">
            {product.description}
          </p>

          <div className="mt-6">
            <AddToCartButton productId={product.id} price={product.price} />
          </div>

          <div className="mt-6 grid gap-3 rounded-2xl border border-[#D6DDD2] bg-white p-5 sm:grid-cols-2">
            <div className="flex items-start gap-2.5">
              <Download className="mt-0.5 h-5 w-5 shrink-0 text-[#1B2118]" aria-hidden="true" />
              <div>
                <p className="text-sm font-bold text-[#1B2118]">Instant Download</p>
                <p className="text-xs text-[#4A5445]">
                  Available immediately after payment &amp; in My Downloads.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#1B2118]" aria-hidden="true" />
              <div>
                <p className="text-sm font-bold text-[#1B2118]">Lifetime Access</p>
                <p className="text-xs text-[#4A5445]">
                  Zero recurring subscriptions. Re-download anytime.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 space-y-6">
            <div>
              <h2 className="font-display text-2xl font-bold uppercase text-[#1B2118]">
                Included Features
              </h2>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {product.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2 rounded-lg border border-[#D6DDD2] bg-white p-3 text-sm text-[#1B2118]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#1B2118]"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-[#D6DDD2] bg-white p-4">
                <h3 className="font-display text-lg font-bold uppercase text-[#1B2118]">
                  Supported Formats
                </h3>
                <ul className="mt-2 space-y-1 text-sm text-[#4A5445]">
                  {product.formats.map((fmt) => (
                    <li key={fmt}>• {fmt}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-[#D6DDD2] bg-white p-4">
                <h3 className="font-display text-lg font-bold uppercase text-[#1B2118]">
                  Compatible Apps
                </h3>
                <ul className="mt-2 space-y-1 text-sm text-[#4A5445]">
                  {product.compatibleApps.map((app) => (
                    <li key={app}>• {app}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="mt-16 border-t border-[#D6DDD2] pt-12">
        <h2 className="font-display text-3xl font-extrabold uppercase text-[#1B2118]">
          Product FAQ
        </h2>
        <div className="mt-6">
          <FaqAccordion items={FAQS.slice(0, 4)} />
        </div>
      </section>
    </div>
  );
}
