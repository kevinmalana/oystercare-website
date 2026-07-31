"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { href: "/product", label: "Product" },
  { href: "/why-sapio", label: "Why SapioOS" },
  { href: "/pricing", label: "Pricing" },
  { href: "/security", label: "Security" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-ink-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-rose-600 flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M5.6 18.4L18.4 5.6" />
              </svg>
            </div>
            <span className="font-bold text-lg text-ink-900">SapioOS</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-ink-700 hover:text-rose-600 transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/contact"
              className="text-sm font-medium text-ink-700 hover:text-rose-600 px-3 py-2"
            >
              Contact
            </Link>
            <Link
              href="/#waitlist"
              className="text-sm font-semibold text-white bg-rose-600 hover:bg-rose-700 px-4 py-2 rounded-lg transition-colors"
            >
              Join waitlist
            </Link>
          </div>

          <button
            type="button"
            aria-label="Toggle menu"
            className="md:hidden p-2 text-ink-700"
            onClick={() => setOpen((v) => !v)}
          >
            <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {open && (
          <div className="md:hidden border-t border-ink-100 py-3 space-y-1">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block px-2 py-2 text-sm font-medium text-ink-700 hover:bg-ink-100 rounded"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="block px-2 py-2 text-sm font-medium text-ink-700 hover:bg-ink-100 rounded"
            >
              Contact
            </Link>
            <Link
              href="/#waitlist"
              onClick={() => setOpen(false)}
              className="block mx-2 mt-2 text-center text-sm font-semibold text-white bg-rose-600 hover:bg-rose-700 px-4 py-2 rounded-lg"
            >
              Join waitlist
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
