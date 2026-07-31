import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing",
  description: "SapioOS pricing is being finalised with our beta partners. Join the waitlist for early access.",
};

const tiers = [
  {
    name: "Starter",
    blurb: "For small providers (up to ~25 active participants)",
    includes: [
      "Referrals pipeline",
      "Participant + contacts + relationships",
      "Notes, tasks, timeline",
      "Document upload + version control",
      "Consent records",
      "Email support",
    ],
  },
  {
    name: "Practice",
    blurb: "For growing providers (~25–200 active participants)",
    includes: [
      "Everything in Starter",
      "Onboarding workflows",
      "Document expiry tracking",
      "Capacity matching",
      "“What needs attention now” dashboard",
      "Xero integration",
      "Priority support",
    ],
    featured: true,
  },
  {
    name: "Enterprise",
    blurb: "For multi-site providers and complex programs",
    includes: [
      "Everything in Practice",
      "Incident workflows",
      "Custom role permissions",
      "Audit export packs",
      "Single sign-on",
      "Dedicated success manager",
    ],
  },
];

export default function PricingPage() {
  return (
    <>
      <section className="bg-gradient-to-b from-rose-50 to-white pt-16 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-semibold text-rose-600 uppercase tracking-wider mb-2">Pricing</p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-ink-900 mb-6">
            Pricing is finalised with our beta partners
          </h1>
          <p className="text-lg text-ink-700">
            We're pricing with our first cohort, not for them. Join the waitlist to lock in early-access pricing before we go public.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {tiers.map((t) => (
              <div
                key={t.name}
                className={`p-6 rounded-2xl border ${t.featured ? "border-rose-600 ring-2 ring-rose-600/20" : "border-ink-100"} bg-white flex flex-col`}
              >
                {t.featured && (
                  <div className="text-xs font-semibold uppercase tracking-wider text-rose-600 mb-3">
                    Most popular
                  </div>
                )}
                <h3 className="text-xl font-bold text-ink-900 mb-1">{t.name}</h3>
                <p className="text-sm text-ink-500 mb-5">{t.blurb}</p>
                <ul className="space-y-2 mb-6 flex-1">
                  {t.includes.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-ink-700">
                      <svg className="w-4 h-4 text-rose-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/#waitlist"
                  className={`text-center px-4 py-2.5 rounded-lg font-semibold text-sm transition-colors ${
                    t.featured ? "bg-rose-600 hover:bg-rose-700 text-white" : "bg-ink-100 hover:bg-ink-300 text-ink-900"
                  }`}
                >
                  Join waitlist
                </Link>
              </div>
            ))}
          </div>
          <p className="text-sm text-ink-500 text-center mt-8">
            AU$ pricing. Per-organisation pricing with no per-user surprises. Final numbers confirmed before your billing goes live.
          </p>
        </div>
      </section>

      <section className="py-12 bg-ink-100/40">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-xl font-bold text-ink-900 mb-3">Not for profit or registered charity?</h2>
          <p className="text-ink-700 mb-6">We have a discounted plan for NFP and charity-registered NDIS providers. Mention it when you join the waitlist.</p>
        </div>
      </section>
    </>
  );
}
