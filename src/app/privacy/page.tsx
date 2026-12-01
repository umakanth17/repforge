export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#4A5445]">
        Legal · Last Updated November 2026
      </p>
      <h1 className="mt-2 font-display text-5xl font-extrabold uppercase tracking-tight text-[#1B2118]">
        Privacy Policy
      </h1>

      <div className="mt-8 space-y-6 text-base leading-relaxed text-[#1B2118]">
        <section>
          <h2 className="font-display text-2xl font-bold uppercase">
            1. Information We Collect
          </h2>
          <p className="mt-2 text-[#4A5445]">
            RepForge collects only the information needed to deliver your digital
            products and maintain your purchase library: your email address, billing
            country for applicable tax calculation, and order records.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold uppercase">
            2. Payment Security
          </h2>
          <p className="mt-2 text-[#4A5445]">
            Online payments are processed through PCI-compliant third-party payment
            gateways (such as Stripe). Credit or debit card numbers are never stored in
            the RepForge database.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold uppercase">
            3. Digital Delivery &amp; Emails
          </h2>
          <p className="mt-2 text-[#4A5445]">
            Your email is used to send order confirmations, time-limited download links,
            and critical product file updates. You may request access to or deletion of
            your account data anytime via{" "}
            <span className="font-mono text-[#1B2118]">support@repforge.fit</span>.
          </p>
        </section>
      </div>
    </article>
  );
}
