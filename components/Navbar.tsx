"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Our support" },
  { href: "/impact", label: "Our impact" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-ink-50/85 backdrop-blur-md border-b border-ink-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-teal-700 flex items-center justify-center shadow-sm">
              {/* abstract oyster shell mark */}
              <svg viewBox="0 0 32 32" className="w-6 h-6 text-sand-100" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M4 20 Q16 4 28 20" strokeLinecap="round" />
                <path d="M4 22 Q16 10 28 22" strokeLinecap="round" opacity="0.6" />
                <path d="M4 24 Q16 16 28 24" strokeLinecap="round" opacity="0.3" />
              </svg>
            </div>
            <div className="leading-tight">
              <div className="font-display text-xl font-semibold text-ink-900">Oyster Care</div>
              <div className="text-[10px] uppercase tracking-[0.18em] text-teal-700 font-semibold">NDIS · NSW</div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-9">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-ink-700 hover:text-teal-700 transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:1300number"
              className="text-sm font-medium text-ink-700 hover:text-teal-700"
            >
              1300 OYSTER
            </a>
            <Link
              href="/contact"
              className="text-sm font-semibold text-ink-50 bg-teal-700 hover:bg-teal-800 px-5 py-2.5 rounded-full transition-colors shadow-sm"
            >
              Refer a participant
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
              className="block mx-2 mt-2 text-center text-sm font-semibold text-ink-50 bg-teal-700 hover:bg-teal-800 px-4 py-2.5 rounded-full"
            >
              Refer a participant
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
