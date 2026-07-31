import Link from "next/link";

const columns = [
  {
    title: "Our work",
    links: [
      { href: "/about", label: "About Oyster Care" },
      { href: "/services", label: "Our support" },
      { href: "/impact", label: "Our impact" },
      { href: "/careers", label: "Careers" },
    ],
  },
  {
    title: "Get in touch",
    links: [
      { href: "/contact", label: "Contact us" },
      { href: "/contact#referral", label: "Refer a participant" },
      { href: "/contact#family", label: "For families" },
      { href: "/contact#partner", label: "Partner with us" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/legal/privacy", label: "Privacy" },
      { href: "/legal/terms", label: "Terms" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-ink-900 text-ink-100 mt-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-full bg-teal-700 flex items-center justify-center">
                <svg viewBox="0 0 32 32" className="w-7 h-7 text-sand-100" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M4 20 Q16 4 28 20" strokeLinecap="round" />
                  <path d="M4 22 Q16 10 28 22" strokeLinecap="round" opacity="0.6" />
                  <path d="M4 24 Q16 16 28 24" strokeLinecap="round" opacity="0.3" />
                </svg>
              </div>
              <div className="leading-tight">
                <div className="font-display text-2xl font-semibold">Oyster Care</div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-teal-300 font-semibold">NDIS · NSW</div>
              </div>
            </div>
            <p className="text-ink-300 max-w-md leading-relaxed mb-6">
              We don't just deliver services — we build futures. A registered NDIS provider and registered charity supporting people with disability across Western Sydney, Central West NSW, and regional communities.
            </p>
            <div className="space-y-1 text-sm text-ink-300">
              <div><span className="text-teal-300 font-semibold">Oyster Care Pty Ltd</span> · Registered NDIS Provider</div>
              <div><span className="text-teal-300 font-semibold">Oyster Care Foundation</span> · Registered Charity</div>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title} className="md:col-span-2">
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">{col.title}</h3>
              <ul className="space-y-2.5 text-sm">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-ink-300 hover:text-teal-300 transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="md:col-span-1">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Regions</h3>
            <ul className="space-y-2.5 text-sm text-ink-300">
              <li>Western Sydney</li>
              <li>Central West NSW</li>
              <li>Regional NSW</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-ink-700 pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <p className="text-xs text-ink-300">
            © {new Date().getFullYear()} Oyster Care. We acknowledge the Traditional Custodians of the lands on which we live and work, and pay our respects to Elders past and present.
          </p>
          <p className="text-xs text-ink-300">
            ABN to be registered · hello@oystercare.org.au
          </p>
        </div>
      </div>
    </footer>
  );
}
