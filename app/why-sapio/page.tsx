import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Why SapioOS",
  description: "An honest comparison of SapioOS against Lumary, ShiftCare, Brevity, and other NDIS software platforms — and why a CRM-led approach is different.",
};

const competitors = [
  {
    name: "Lumary",
    fit: "Large multi-program providers (100+ staff)",
    strong: "Mature NDIS workflow library, strong PRODA claiming, deep Salesforce ecosystem",
    weak: "High TCO (Salesforce + Lumary + implementation), requires in-house Salesforce expertise, can drift toward over-customisation",
    ourTake: "Right answer for large enterprise. Wrong answer if you're under 100 staff or want to ship changes quickly.",
  },
  {
    name: "ShiftCare",
    fit: "Small-to-mid providers prioritising rostering",
    strong: "Fast deploy, friendly per-user pricing ($9/user/mo), great mobile app, fast wins on rostering",
    weak: "Lighter on plan management, lighter on PRODA depending on tier, bolts on as you scale",
    ourTake: "Solid rostering tool. The front-office — referrals, intake, relationships — is not where it shines.",
  },
  {
    name: "Brevity",
    fit: "Mid-sized NDIS-native providers",
    strong: "NDIS-native data model, strong claiming and price-guide handling, Australian support",
    weak: "Smaller ecosystem than Salesforce-based products, configuration ceiling at scale",
    ourTake: "Good NDIS-native all-rounder. Same shape as the incumbents — stronger on ops than CRM.",
  },
  {
    name: "FlowLogic",
    fit: "Medium-large NDIS + Aged Care",
    strong: "ISO 27001 certified, compliance depth, PRODA/PACE integration, live dashboards",
    weak: "Designed for medium-to-large orgs; rich feature set benefits from thorough onboarding",
    ourTake: "If compliance depth is your top priority and you have the budget, it's excellent. Heavier than most providers need.",
  },
  {
    name: "Visibility (CIM)",
    fit: "SIL / accommodation-heavy providers",
    strong: "Deep SIL workflow, awake/asleep night shifts, house-based service delivery, Australian support",
    weak: "Less configurable outside SIL, reporting requires setup, mid-tier on integrations",
    ourTake: "Right answer for house-based providers. Not designed for community participation or therapy-heavy models.",
  },
  {
    name: "CareMaster / AlayaCare / others",
    fit: "Varies",
    strong: "All-in-one admin, broad feature coverage",
    weak: "Same shape — operational system of record, not a true CRM",
    ourTake: "Same fundamental problem: powerful ops, weak front-office.",
  },
];

const reasons = [
  {
    title: "We start with the front-office",
    desc: "Referrals, intake, onboarding, relationships, matching, and risk. Not rostering, not billing — those exist, we integrate.",
  },
  {
    title: "We don't force a rip-and-replace",
    desc: "If you've already invested in a rostering or billing tool, SapioOS plugs in. We're the layer that owns the relationships.",
  },
  {
    title: "We build for compliance, not checkboxes",
    desc: "Audit log written at the database layer. Consent records with version pinning. Document expiry that warns you, not surprises you.",
  },
  {
    title: "We integrate, not monopolise",
    desc: "Xero, Dropbox Sign, Twilio, Resend, your accounting stack. We win on being the best front-office, not the only tool you use.",
  },
  {
    title: "We are Australian",
    desc: "Data residency in Australia. Support team in Australia. Built for NDIS Practice Standards from day one.",
  },
];

export default function WhySapioPage() {
  return (
    <>
      <section className="bg-gradient-to-b from-rose-50 to-white pt-16 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-semibold text-rose-600 uppercase tracking-wider mb-2">Why SapioOS</p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-ink-900 mb-6">
            Honest about the alternatives
          </h1>
          <p className="text-lg text-ink-700">
            We're not the right answer for every provider. Here's how we think about the market, where SapioOS fits, and when you should pick something else.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-ink-900 mb-8">The competitive landscape</h2>
          <div className="space-y-6">
            {competitors.map((c) => (
              <div key={c.name} className="p-6 rounded-xl border border-ink-100 bg-white">
                <div className="flex flex-wrap items-baseline gap-3 mb-3">
                  <h3 className="text-lg font-bold text-ink-900">{c.name}</h3>
                  <span className="text-xs text-ink-500">Best fit: {c.fit}</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <div className="font-semibold text-ink-900 mb-1">Strong</div>
                    <div className="text-ink-700">{c.strong}</div>
                  </div>
                  <div>
                    <div className="font-semibold text-ink-900 mb-1">Weak</div>
                    <div className="text-ink-700">{c.weak}</div>
                  </div>
                  <div>
                    <div className="font-semibold text-rose-600 mb-1">Our take</div>
                    <div className="text-ink-700">{c.ourTake}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-ink-100/40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-ink-900 mb-8">Why SapioOS is different</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reasons.map((r, i) => (
              <div key={r.title} className="p-6 rounded-xl bg-white border border-ink-100">
                <div className="text-rose-600 font-bold mb-2">0{i + 1}</div>
                <h3 className="font-bold text-ink-900 mb-2">{r.title}</h3>
                <p className="text-ink-700 text-sm leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-ink-900 mb-4">
            Want a side-by-side for your team?
          </h2>
          <p className="text-lg text-ink-700 mb-8">
            Tell us your current stack and we'll send a tailored comparison — what's covered, what's missing, and what the switch would look like.
          </p>
          <Link href="/#waitlist" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-white font-semibold bg-rose-600 hover:bg-rose-700 transition-colors">
            Join the waitlist
          </Link>
        </div>
      </section>
    </>
  );
}
