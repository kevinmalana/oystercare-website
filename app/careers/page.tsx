import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join the Oyster Care team. Discover your calling and what it takes to change lives for the better.",
};

const why = [
  {
    title: "Work that matters",
    body: "Every shift is someone building a future. We don't just deliver services — we co-design independence, dignity, and real outcomes with participants.",
  },
  {
    title: "A team that has your back",
    body: "Over 300 staff across Australia. Diverse, highly trained, deeply rooted in their communities. You'll learn from people who actually know the work.",
  },
  {
    title: "Real training, real support",
    body: "We invest in our people. SCHADS Award compliance, ongoing professional development, and the kind of supervision that means you never feel alone in the work.",
  },
  {
    title: "Two organisations, one mission",
    body: "Work that reaches beyond the NDIS — into community programs, Foundation initiatives, and the kind of impact the funding system alone can't deliver.",
  },
];

const roles = [
  { title: "Support workers", region: "Western Sydney · Central West NSW" },
  { title: "SIL house leaders", region: "Western Sydney · Central West NSW" },
  { title: "Support coordinators", region: "Western Sydney" },
  { title: "Intake & onboarding coordinators", region: "Western Sydney" },
  { title: "Allied health assistants", region: "Central West NSW" },
  { title: "Community engagement roles", region: "Regional NSW" },
];

export default function CareersPage() {
  return (
    <>
      <section className="bg-sand-50 bg-grain pt-20 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-teal-700 uppercase tracking-[0.2em] mb-4">Careers</p>
          <h1 className="font-display text-5xl md:text-6xl font-medium text-ink-900 leading-[1.05] mb-8">
            Instead of just finding a job,
            <br />
            <span className="text-teal-700">discover your calling.</span>
          </h1>
          <p className="text-lg md:text-xl text-ink-700 leading-relaxed max-w-3xl">
            Join a team that takes the work — and each other — seriously. We're hiring across Western Sydney, Central West NSW, and regional communities.
          </p>
        </div>
      </section>

      <section className="py-24 bg-ink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-teal-700 uppercase tracking-[0.2em] mb-3">Why Oyster Care</p>
          <h2 className="font-display text-3xl md:text-4xl font-medium text-ink-900 mb-12">What it takes to change lives for the better</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            {why.map((w, i) => (
              <div key={w.title} className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="font-display text-3xl text-teal-700/40">{String(i + 1).padStart(2, "0")}</div>
                </div>
                <div>
                  <h3 className="font-display text-xl font-medium text-ink-900 mb-2">{w.title}</h3>
                  <p className="text-ink-700 leading-relaxed">{w.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-teal-800 text-ink-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-teal-200 uppercase tracking-[0.2em] mb-3">Open roles</p>
          <h2 className="font-display text-3xl md:text-4xl font-medium mb-12">Where we're hiring</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {roles.map((r) => (
              <div key={r.title} className="flex items-center justify-between p-6 bg-teal-900/50 rounded-xl border border-teal-700">
                <div>
                  <div className="font-display text-lg font-medium mb-1">{r.title}</div>
                  <div className="text-teal-200 text-sm">{r.region}</div>
                </div>
                <a
                  href={`mailto:careers@oystercare.org.au?subject=Application: ${encodeURIComponent(r.title)}`}
                  className="text-sand-200 hover:text-white text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap"
                >
                  Apply
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            ))}
          </div>
          <p className="text-teal-200 text-sm mt-8">
            Don't see your role? Send us a note at <a href="mailto:careers@oystercare.org.au" className="text-sand-200 underline hover:text-white">careers@oystercare.org.au</a> — we're always meeting good people.
          </p>
        </div>
      </section>

      <section className="py-20 bg-sand-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-display text-2xl md:text-3xl text-ink-900 leading-snug italic">
            "With countless success stories and satisfied clients, we are a trusted name in delivering quality care as a leading NDIS provider in Australia."
          </p>
        </div>
      </section>
    </>
  );
}
