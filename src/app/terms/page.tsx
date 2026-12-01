export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#4A5445]">
        Legal · Last Updated November 2026
      </p>
      <h1 className="mt-2 font-display text-5xl font-extrabold uppercase tracking-tight text-[#1B2118]">
        Terms &amp; Conditions
      </h1>

      <div className="mt-8 space-y-6 text-base leading-relaxed text-[#1B2118]">
        <section>
          <h2 className="font-display text-2xl font-bold uppercase">
            1. Digital Product License
          </h2>
          <p className="mt-2 text-[#4A5445]">
            All RepForge workout trackers, spreadsheets, and PDFs are licensed for
            personal fitness use by the purchaser. Redistribution, reselling, or public
            file sharing is not permitted without a separate commercial agreement.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold uppercase">
            2. Pricing &amp; Taxes
          </h2>
          <p className="mt-2 text-[#4A5445]">
            All listed prices are one-time charges in United States Dollars (USD).
            Applicable VAT, GST, or regional digital sales taxes are calculated at
            checkout based on your billing country.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold uppercase">
            3. Fitness Disclaimer
          </h2>
          <p className="mt-2 text-[#4A5445]">
            RepForge provides organizational tracking templates only and does not
            provide medical advice. Consult a qualified professional before starting any
            new resistance training program.
          </p>
        </section>
      </div>
    </article>
  );
}
