import Link from "next/link";
import { WaitlistForm } from "@/components/WaitlistForm";

export const metadata = {
  title: "SapioOS — The CRM NDIS providers actually want to use",
};

const problems = [
  {
    title: "Referrals fall through the cracks",
    desc: "Email chains, spreadsheets, missed calls. By the time a referral gets to intake, the family has already moved on.",
  },
  {
    title: "Onboarding drags for weeks",
    desc: "Documents, consents, service agreements, intake forms — none of it tracked in one place. Nobody knows what's actually blocking commencement.",
  },
  {
    title: "Relationships live in inboxes",
    desc: "Plan managers, support coordinators, families, guardians — context is scattered across staff members' email and memory.",
  },
  {
    title: "Compliance is reactive, not proactive",
    desc: "Expiries and missing items surface during an audit, not before. Risk is invisible until it's a problem.",
  },
];

const features = [
  {
    title: "Referral pipeline",
    desc: "Capture from web, email, phone, or manual entry. Source tracking. Stages from enquiry to active. Conversion analytics.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 7.5L12 3l9 4.5M3 7.5v9L12 21l9-4.5v-9M3 7.5L12 12m0 0l9-4.5M12 12v9" />
      </svg>
    ),
  },
  {
    title: "Intake & onboarding",
    desc: "Task lists with owners and due dates. Document and consent collection. Blocker surfacing before service commencement.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h7l5 5v11a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    title: "Relationships & timeline",
    desc: "Every participant, family member, support coordinator, and plan manager mapped. One timeline for every call, note, and task.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
      </svg>
    ),
  },
  {
    title: "Capacity & matching",
    desc: "Vacancy management. Worker skill and availability matching. Waitlist ranking. Serviceability by location and risk profile.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
      </svg>
    ),
  },
  {
    title: "Budget & risk intelligence",
    desc: "Funding line visibility. Forecast under- and overspend. Service continuity risk alerts. Claim blockers surfaced early.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
      </svg>
    ),
  },
  {
    title: "What needs attention now",
    desc: "One dashboard. Stalled intakes, expiring docs, missing consents, unfilled services, claims not ready. No more digging.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
      </svg>
    ),
  },
];

const pillars = [
  { label: "Multi-tenant", detail: "Strict org isolation at the DB level" },
  { label: "AU data residency", detail: "Hosted in Australia, stays in Australia" },
  { label: "NDIS-aware", detail: "Practice Standards, PRODA, worker screening" },
  { label: "Audit-ready", detail: "Every record action logged, exportable" },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-rose-50 via-white to-white pt-16 pb-20 lg:pt-24 lg:pb-32">
        <div className="absolute top-0 left-0 w-full h-1 bg-rose-600" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-rose-200/30 rounded-full blur-3xl -z-0" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-100 border border-rose-200 text-rose-700 text-xs font-semibold mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-600"></span>
              </span>
              Now in private beta · Australian NDIS providers
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-ink-900 leading-[1.1] mb-6">
              The CRM NDIS providers <span className="text-rose-600">actually want to use</span>
            </h1>
            <p className="text-lg md:text-xl text-ink-700 leading-relaxed mb-8">
              SapioOS is the front-office for Australian NDIS providers. Manage referrals, intake, onboarding, relationships, and risk — before admin becomes chaos.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 mb-12">
              <Link href="#waitlist" className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg text-white font-semibold bg-rose-600 hover:bg-rose-700 shadow-lg shadow-rose-600/20 transition-all">
                Join the waitlist
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
              </Link>
              <Link href="/product" className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg font-semibold text-ink-900 bg-white hover:bg-ink-100 border border-ink-300 transition-colors">
                See the product
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {pillars.map((p) => (
                <div key={p.label} className="text-sm">
                  <div className="font-semibold text-ink-900">{p.label}</div>
                  <div className="text-ink-500 text-xs">{p.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-semibold text-rose-600 uppercase tracking-wider mb-2">The problem</p>
            <h2 className="text-3xl md:text-4xl font-bold text-ink-900 mb-4">
              NDIS providers drown in admin before service starts
            </h2>
            <p className="text-lg text-ink-700">
              Existing platforms are good at rostering and billing. They're not good at the front-office — the part where a referral becomes a participant, where consent and onboarding actually get done, and where risk gets seen early.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {problems.map((p) => (
              <div key={p.title} className="p-6 rounded-xl border border-ink-100 bg-ink-100/40">
                <h3 className="font-bold text-ink-900 mb-2">{p.title}</h3>
                <p className="text-ink-700 text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-gradient-to-b from-white to-rose-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-semibold text-rose-600 uppercase tracking-wider mb-2">The product</p>
            <h2 className="text-3xl md:text-4xl font-bold text-ink-900 mb-4">
              One operating layer for the front-office
            </h2>
            <p className="text-lg text-ink-700">
              SapioOS is built around the workflows that actually drive conversion, retention, and audit readiness — not the workflows your software vendor thought were table stakes.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div key={f.title} className="p-6 rounded-xl bg-white border border-ink-100 hover:border-rose-200 hover:shadow-lg hover:shadow-rose-600/5 transition-all">
                <div className="w-11 h-11 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center mb-4">
                  {f.icon}
                </div>
                <h3 className="font-bold text-ink-900 mb-2">{f.title}</h3>
                <p className="text-ink-700 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Link href="/product" className="inline-flex items-center gap-2 font-semibold text-rose-600 hover:text-rose-700">
              Read the full product breakdown
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Positioning */}
      <section className="py-20 bg-ink-900 text-ink-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-semibold text-rose-400 uppercase tracking-wider mb-3">Positioning</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            We're not another all-in-one NDIS platform.
          </h2>
          <p className="text-lg text-ink-300 leading-relaxed mb-10">
            We're the CRM-led layer that owns referrals, intake, relationships, and risk intelligence. We integrate with the rest of your stack — rostering, billing, claiming — instead of forcing a rip-and-replace.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="p-5 rounded-xl bg-ink-700/40 border border-ink-700">
              <div className="text-rose-400 font-bold text-2xl mb-2">CRM-first</div>
              <div className="text-ink-300 text-sm">Designed around relationships, not rosters.</div>
            </div>
            <div className="p-5 rounded-xl bg-ink-700/40 border border-ink-700">
              <div className="text-rose-400 font-bold text-2xl mb-2">Integrate, don't replace</div>
              <div className="text-ink-300 text-sm">Plays well with Xero, PRODA, and your existing rostering tool.</div>
            </div>
            <div className="p-5 rounded-xl bg-ink-700/40 border border-ink-700">
              <div className="text-rose-400 font-bold text-2xl mb-2">Outcomes, not features</div>
              <div className="text-ink-300 text-sm">Faster intake, higher conversion, fewer audit surprises.</div>
            </div>
          </div>
        </div>
      </section>

      {/* Waitlist */}
      <section id="waitlist" className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-sm font-semibold text-rose-600 uppercase tracking-wider mb-2">Get early access</p>
            <h2 className="text-3xl md:text-4xl font-bold text-ink-900 mb-4">Join the waitlist</h2>
            <p className="text-lg text-ink-700">
              We're onboarding a small number of Australian NDIS providers for our private beta. Tell us about your team and we'll be in touch.
            </p>
          </div>
          <div className="p-6 md:p-8 rounded-2xl border border-ink-100 bg-ink-100/30">
            <WaitlistForm />
          </div>
        </div>
      </section>
    </>
  );
}
