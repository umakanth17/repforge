import Link from "next/link";
import { ArrowRight, CheckCircle2, Globe, Target } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#4A5445]">
        About RepForge
      </p>
      <h1 className="mt-2 font-display text-5xl font-extrabold uppercase tracking-tight text-[#1B2118] sm:text-6xl">
        Train with intention. Leave complicated apps behind.
      </h1>
      <p className="mt-5 max-w-[65ch] text-lg leading-relaxed text-[#4A5445]">
        RepForge was created to solve a simple gym-floor problem: too many lifters train
        hard every week without remembering last session&apos;s weights, reps, or volume
        progression—and existing fitness apps bury simple logging behind subscriptions.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {[
          {
            icon: Target,
            title: "Simple & Structured",
            body: "Every spreadsheet and PDF is built for speed between sets: open, check last week's numbers, log your set, and get back under the bar.",
          },
          {
            icon: CheckCircle2,
            title: "One-Time Ownership",
            body: "No monthly renewals or locked data. Buy once in USD ($9–$19) and customize your trackers forever in Excel, Google Sheets, or print.",
          },
          {
            icon: Globe,
            title: "Built For Worldwide Lifters",
            body: "Designed for beginners, intermediate lifters, advanced athletes, and personal trainers across the US, UK, Canada, Australia, India, and beyond.",
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="rounded-2xl border border-[#D6DDD2] bg-white p-6"
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#1B2118] text-[#C9F36A]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-2xl font-bold uppercase text-[#1B2118]">
                {item.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5445]">
                {item.body}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#1B2118] p-8 text-[#F5F5F0]">
        <div>
          <h2 className="font-display text-3xl font-extrabold uppercase">
            Explore the RepForge Collection
          </h2>
          <p className="mt-1 text-sm text-[#DCE6EB]/85">
            Start with The Workout Log ($9) or get everything in the Gym Essentials
            Bundle ($19).
          </p>
        </div>
        <Link
          href="/shop"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#C9F36A] px-5 py-2.5 text-sm font-bold text-[#1B2118]"
        >
          Shop Trackers
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
