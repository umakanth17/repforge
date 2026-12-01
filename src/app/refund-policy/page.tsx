import Link from "next/link";

export default function RefundPolicyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#4A5445]">
        Legal · Last Updated November 2026
      </p>
      <h1 className="mt-2 font-display text-5xl font-extrabold uppercase tracking-tight text-[#1B2118]">
        Refund Policy
      </h1>

      <div className="mt-8 space-y-6 text-base leading-relaxed text-[#1B2118]">
        <section>
          <h2 className="font-display text-2xl font-bold uppercase">
            1. Digital Delivery Standard
          </h2>
          <p className="mt-2 text-[#4A5445]">
            Because RepForge products are downloadable digital files delivered
            immediately upon payment verification, all sales are generally final once
            files have been accessed or downloaded.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold uppercase">
            2. When Refunds Are Approved
          </h2>
          <p className="mt-2 text-[#4A5445]">
            We gladly issue a full refund or replacement within 14 days of purchase if:
            (a) a file is corrupted or technically defective and cannot be resolved by
            support, (b) you were billed twice for the same order, or (c) your digital
            download could not be delivered.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold uppercase">
            3. How to Request Support
          </h2>
          <p className="mt-2 text-[#4A5445]">
            Visit our{" "}
            <Link href="/contact" className="font-bold text-[#1B2118] underline">
              Contact Us
            </Link>{" "}
            page with your order reference and email address.
          </p>
        </section>
      </div>
    </article>
  );
}
