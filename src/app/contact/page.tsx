"use client";

import { useState } from "react";
import { CheckCircle2, Mail, MessageSquare } from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Order & Download Help");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, topic, message }),
    });
    if (!res.ok) {
      const data = (await res.json()) as { error?: string };
      setError(data.error || "Unable to send message.");
      return;
    }
    setSubmitted(true);
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="border-b border-[#D6DDD2] pb-6">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#4A5445]">
          Customer Support
        </p>
        <h1 className="mt-1 font-display text-5xl font-extrabold uppercase tracking-tight text-[#1B2118]">
          Contact Us
        </h1>
        <p className="mt-2 text-base text-[#4A5445]">
          Need help accessing a download, switching units, or requesting a trainer
          pack? Send us a note.
        </p>
      </div>

      <div className="mt-8 grid gap-8 md:grid-cols-12">
        <div className="space-y-4 md:col-span-5">
          <div className="rounded-2xl border border-[#D6DDD2] bg-white p-5">
            <Mail className="h-5 w-5 text-[#1B2118]" aria-hidden="true" />
            <h2 className="mt-3 font-display text-xl font-bold uppercase text-[#1B2118]">
              Direct Email
            </h2>
            <p className="mt-1 font-mono text-sm text-[#4A5445]">
              support@repforge.fit
            </p>
            <p className="mt-2 text-xs text-[#4A5445]">
              Typical response within 1 business day worldwide.
            </p>
          </div>
          <div className="rounded-2xl border border-[#D6DDD2] bg-[#DCE6EB]/65 p-5">
            <MessageSquare className="h-5 w-5 text-[#1B2118]" aria-hidden="true" />
            <h2 className="mt-3 font-display text-xl font-bold uppercase text-[#1B2118]">
              Include Your Order Ref
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#4A5445]">
              For missing downloads or billing questions, include your order reference
              (e.g., <span className="font-mono">RF-948201</span>) and purchase email.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-[#D6DDD2] bg-white p-6 md:col-span-7">
          {submitted ? (
            <div className="py-8 text-center">
              <CheckCircle2
                className="mx-auto h-10 w-10 text-[#1B2118]"
                aria-hidden="true"
              />
              <h2 className="mt-4 font-display text-3xl font-bold uppercase text-[#1B2118]">
                Message Saved
              </h2>
              <p className="mt-2 text-sm text-[#4A5445]">
                Thanks, {name}. Your support ticket has been logged for{" "}
                <span className="font-mono">{email}</span>.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setMessage("");
                }}
                className="mt-6 min-h-[44px] cursor-pointer rounded-xl bg-[#C9F36A] px-5 py-2.5 text-sm font-bold text-[#1B2118]"
              >
                Send Another Note
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-bold text-[#1B2118]"
                >
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D6DDD2] bg-[#F5F5F0] px-3.5 text-sm text-[#1B2118]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-bold text-[#1B2118]"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D6DDD2] bg-[#F5F5F0] px-3.5 text-sm text-[#1B2118]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="block text-sm font-bold text-[#1B2118]"
                >
                  Topic
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D6DDD2] bg-[#F5F5F0] px-3.5 text-sm text-[#1B2118]"
                >
                  <option>Order &amp; Download Help</option>
                  <option>Excel / Google Sheets Question</option>
                  <option>Refund Request</option>
                  <option>Personal Trainer / Bulk Licensing</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-bold text-[#1B2118]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-[#D6DDD2] bg-[#F5F5F0] p-3.5 text-sm text-[#1B2118]"
                />
              </div>

              {error && (
                <p role="alert" className="text-sm font-semibold text-red-900">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="min-h-[48px] w-full cursor-pointer rounded-xl bg-[#1B2118] px-5 py-3 text-sm font-bold text-[#C9F36A] hover:bg-[#2a3326]"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
