"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, ShoppingBag, X, Download } from "lucide-react";
import { RepForgeMark } from "./RepForgeMark";
import { useCart } from "./CartProvider";

const NAV_LINKS = [
  { href: "/shop", label: "Shop" },
  { href: "/#preview", label: "Live Preview" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/downloads", label: "My Downloads" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { itemCount, openDrawer } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#D6DDD2] bg-[#F5F5F0]/95 backdrop-blur-md">
      <div
        data-surface="dark"
        className="bg-[#1B2118] px-4 py-2 text-center text-xs font-medium tracking-wide text-[#F5F5F0]"
      >
        <span className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
          <span className="inline-block rounded bg-[#C9F36A] px-1.5 py-0.5 font-mono text-[11px] font-semibold text-[#1B2118]">
            WORLDWIDE USD
          </span>
          <span>
            Instant digital download in Excel, Google Sheets &amp; PDF · Use code{" "}
            <strong className="font-mono text-[#C9F36A]">REPFORGE10</strong> for 10% off
          </span>
        </span>
      </div>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="rounded-md py-1"
          onClick={() => setMobileOpen(false)}
          aria-label="RepForge home"
        >
          <RepForgeMark />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href !== "/#preview" && pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? "bg-[#DCE6EB] text-[#1B2118]"
                    : "text-[#1B2118]/80 hover:bg-[#DCE6EB]/60 hover:text-[#1B2118]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/admin"
            className="hidden rounded-lg border border-[#D6DDD2] bg-white px-3 py-2 text-xs font-semibold uppercase tracking-wider text-[#1B2118] transition-colors hover:border-[#1B2118] lg:inline-flex"
          >
            Admin
          </Link>

          <button
            type="button"
            onClick={openDrawer}
            className="relative inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#1B2118] px-3.5 py-2 text-sm font-semibold text-[#F5F5F0] transition-colors hover:bg-[#2a3326]"
            aria-label={`Open shopping cart, ${itemCount} item${itemCount === 1 ? "" : "s"}`}
          >
            <ShoppingBag className="h-4 w-4 text-[#C9F36A]" aria-hidden="true" />
            <span className="hidden sm:inline">Cart</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C9F36A] px-1.5 font-mono text-xs font-bold text-[#1B2118] tabular-nums">
              {itemCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-lg border border-[#D6DDD2] bg-white text-[#1B2118] md:hidden"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#D6DDD2] bg-[#F5F5F0] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center justify-between rounded-lg px-3 py-2 text-base font-semibold text-[#1B2118] hover:bg-[#DCE6EB]/70"
              >
                <span>{link.label}</span>
                {link.href === "/downloads" && (
                  <Download className="h-4 w-4 text-[#4A5445]" aria-hidden="true" />
                )}
              </Link>
            ))}
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex min-h-[44px] items-center rounded-lg border border-[#D6DDD2] bg-white px-3 py-2 text-sm font-semibold text-[#1B2118]"
            >
              Admin Dashboard Preview
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
