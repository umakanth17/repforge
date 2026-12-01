import Link from "next/link";
import { FAQS } from "@/lib/products";
import { FaqAccordion } from "@/components/FaqAccordion";

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="border-b border-[#D6DDD2] pb-6">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#4A5445]">
          Help Center
        </p>
        <h1 className="mt-1 font-display text-5xl font-extrabold uppercase tracking-tight text-[#1B2118]">
          Frequently Asked Questions
        </h1>
        <p className="mt-2 text-base text-[#4A5445]">
          Everything you need to know about formats, worldwide USD checkout, and
          instant digital delivery.
        </p>
      </div>

      <div className="mt-8">
        <FaqAccordion items={FAQS} />
      </div>

      <div className="mt-10 rounded-2xl border border-[#D6DDD2] bg-[#DCE6EB]/70 p-6">
        <h2 className="font-display text-2xl font-bold uppercase text-[#1B2118]">
          Still have a question?
        </h2>
        <p className="mt-1 text-sm text-[#4A5445]">
          Reach out to our support team for help with file formats, order references,
          or team licensing.
        </p>
        <Link
          href="/contact"
          className="mt-4 inline-flex min-h-[44px] items-center rounded-xl bg-[#1B2118] px-5 py-2.5 text-sm font-bold text-[#C9F36A]"
        >
          Contact Support
        </Link>
      </div>
    </div>
  );
}
