import Link from "next/link";

export const metadata = {
  title: "Oyster Care — Person-centred NDIS support across NSW",
};

const regions = [
  { name: "Western Sydney", detail: "Our home base. Deep roots in the communities we serve." },
  { name: "Central West NSW", detail: "Bathurst, Orange, Dubbo and surrounds. Regional presence, real relationships." },
  { name: "Regional NSW", detail: "20,000+ connections to First Nations communities across the region." },
];

const pillars = [
  {
    title: "Person-centred, not system-centred",
    body: "Your plan, your goals, your pace. We design support around the person — not the other way around.",
  },
  {
    title: "With you, not just for you",
    body: "We co-design every step. Family, kin, community, support coordinators — at the table from day one.",
  },
  {
    title: "Culture is care",
    body: "First Nations communities aren't a checkbox. Closing the Gap is how we measure our work, not a slogan.",
  },
  {
    title: "Build futures, not just deliver services",
    body: "We measure success in independence, dignity, and what people can do next — not in shifts logged.",
  },
];

const stats = [
  { value: "300+", label: "Dedicated staff across Australia" },
  { value: "20,000+", label: "Connections to First Nations communities in regional NSW" },
  { value: "2", label: "Organisations — Provider + Foundation, working as one" },
  { value: "1:1", label: "Co-designed plans, every participant" },
];

export default function HomePage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-sand-50 bg-grain pt-20 pb-24 lg:pt-28 lg:pb-36">
        {/* subtle line accents */}
        <div className="absolute top-0 left-0 w-full h-px bg-teal-700/20" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-700/10 border border-teal-700/20 text-teal-700 text-xs font-semibold mb-8 tracking-wide">
                <span className="w-1.5 h-1.5 rounded-full bg-ochre-500" />
                Registered NDIS Provider · Registered Charity · NSW
              </div>

              <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-medium text-ink-900 leading-[1.05] mb-8 tracking-tight">
                We don't just deliver services.
                <br />
                <span className="text-teal-700">We build futures.</span>
              </h1>

              <p className="text-lg md:text-xl text-ink-700 leading-relaxed mb-10 max-w-2xl">
                Oyster Care is a registered NDIS provider and registered charity supporting people with disability across Western Sydney, Central West NSW, and regional communities. We work <em>with</em> you, not just <em>for</em> you.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 mb-12">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-ink-50 font-semibold bg-teal-700 hover:bg-teal-800 shadow-md transition-all hover:shadow-lg"
                >
                  Refer a participant
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full font-semibold text-ink-900 bg-transparent hover:bg-ink-100 border border-ink-300 transition-colors"
                >
                  How we can help
                </Link>
              </div>

              <p className="text-sm text-ink-500">
                Or call us — <a href="tel:1300000000" className="text-teal-700 font-semibold hover:underline">1300 OYSTER</a>
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl bg-ink-900 text-sand-100 p-7 shadow-xl">
                <div className="text-[10px] uppercase tracking-[0.2em] text-teal-300 font-semibold mb-3">Heard us lately?</div>
                <p className="font-display text-2xl leading-snug mb-4">
                  "Did you hear us on Radio or TV?"
                </p>
                <p className="text-ink-300 text-sm leading-relaxed">
                  Our team has been talking with communities across NSW about disability, the NDIS, and Closing the Gap. Catch the conversations, then come talk to us.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS BAND ───────────────────────────────────────── */}
      <section className="bg-ink-900 text-ink-100 py-12 border-y border-ink-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="font-display text-4xl md:text-5xl text-sand-200 mb-2">{s.value}</div>
                <div className="text-sm text-ink-300 leading-snug">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INTRO / MISSION ──────────────────────────────────── */}
      <section className="py-24 lg:py-32 bg-ink-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-teal-700 uppercase tracking-[0.2em] mb-4">Our approach</p>
          <h2 className="font-display text-4xl md:text-5xl font-medium text-ink-900 leading-tight mb-10">
            Looking for an NDIS provider that truly understands your journey?
          </h2>
          <div className="prose prose-lg max-w-none text-ink-700 leading-relaxed space-y-6">
            <p>
              At Oyster Care, we go beyond providing services — we provide empowerment, dignity, and real outcomes tailored to you. We are deeply rooted in advocacy and disability awareness, working closely with regional communities and First Nations groups to co-design NDIS supports that spark independence and inclusion.
            </p>
            <p>
              We don't just deliver services. We build futures. With a diverse and highly trained team of over 300 staff, our holistic support covers mental, physical, and emotional wellbeing — because care that only addresses part of a person isn't care at all.
            </p>
          </div>
        </div>
      </section>

      {/* ── PILLARS ──────────────────────────────────────────── */}
      <section className="py-20 bg-sand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            {pillars.map((p, i) => (
              <div key={p.title} className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="font-display text-3xl text-teal-700/40">{String(i + 1).padStart(2, "0")}</div>
                </div>
                <div>
                  <h3 className="font-display text-2xl font-medium text-ink-900 mb-3">{p.title}</h3>
                  <p className="text-ink-700 leading-relaxed">{p.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── REGIONS ──────────────────────────────────────────── */}
      <section className="py-24 bg-ink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <p className="text-sm font-semibold text-teal-700 uppercase tracking-[0.2em] mb-4">Where we work</p>
            <h2 className="font-display text-4xl md:text-5xl font-medium text-ink-900 max-w-2xl">
              Three regions. One mission.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {regions.map((r) => (
              <div key={r.name} className="p-8 bg-white border border-ink-100 rounded-2xl">
                <div className="w-12 h-12 rounded-full bg-teal-700/10 flex items-center justify-center mb-5">
                  <svg className="w-6 h-6 text-teal-700" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </div>
                <h3 className="font-display text-xl font-medium text-ink-900 mb-2">{r.name}</h3>
                <p className="text-ink-700 text-sm leading-relaxed">{r.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PULL QUOTE ───────────────────────────────────────── */}
      <section className="py-24 bg-teal-800 text-ink-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <svg className="w-12 h-12 mx-auto mb-6 text-sand-200/60" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </svg>
          <p className="font-display text-3xl md:text-4xl leading-snug mb-8">
            "We work with you, not just for you — creating a collaborative path to independence and success."
          </p>
          <p className="text-teal-200 text-sm uppercase tracking-[0.2em]">The Oyster Care promise</p>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section className="py-24 bg-ink-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-4xl md:text-5xl font-medium text-ink-900 mb-6">
            Start a conversation.
          </h2>
          <p className="text-lg text-ink-700 mb-10 leading-relaxed">
            Whether you're a participant, a family member, a support coordinator, or a community organisation — we'd love to hear from you.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-ink-50 font-semibold bg-teal-700 hover:bg-teal-800 shadow-md transition-all"
            >
              Get in touch
            </Link>
            <Link
              href="/careers"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full font-semibold text-ink-900 bg-transparent hover:bg-ink-100 border border-ink-300 transition-colors"
            >
              Join the team
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
