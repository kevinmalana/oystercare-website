import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Oyster Care — for participants, families, support coordinators, and partners.",
};

const audiencePaths = [
  {
    id: "referral",
    title: "Refer a participant",
    body: "For support coordinators, plan managers, and clinicians looking to refer someone into our service.",
  },
  {
    id: "family",
    title: "For families",
    body: "If you're a family member exploring NDIS supports for a loved one, we'd love to talk through what's possible.",
  },
  {
    id: "partner",
    title: "Partner with us",
    body: "Community organisations, government, and advocacy groups — let's explore how we can work together.",
  },
];

const offices = [
  {
    region: "Western Sydney",
    body: "Our home base. Office and operational hub for the Sydney metro region.",
    email: "westernsydney@oystercare.org.au",
  },
  {
    region: "Central West NSW",
    body: "Bathurst, Orange, Dubbo and surrounds. Regional presence, real relationships.",
    email: "centralwest@oystercare.org.au",
  },
  {
    region: "Foundation & community programs",
    body: "IWYHS, community events, First Nations programs, and Closing the Gap initiatives.",
    email: "foundation@oystercare.org.au",
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="bg-sand-50 bg-grain pt-20 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-teal-700 uppercase tracking-[0.2em] mb-4">Contact</p>
          <h1 className="font-display text-5xl md:text-6xl font-medium text-ink-900 leading-[1.05] mb-8">
            Start a conversation.
          </h1>
          <p className="text-lg md:text-xl text-ink-700 leading-relaxed max-w-3xl">
            Whether you're a participant, a family member, a support coordinator, or a community organisation — there's a way in below. We respond within one business day.
          </p>
        </div>
      </section>

      <section className="py-20 bg-ink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-teal-700 uppercase tracking-[0.2em] mb-3">I am a…</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {audiencePaths.map((p) => (
              <a
                key={p.id}
                href={`mailto:hello@oystercare.org.au?subject=${encodeURIComponent(p.title)}`}
                id={p.id}
                className="block p-8 bg-white border border-ink-100 rounded-2xl hover:border-teal-700 hover:shadow-lg transition-all"
              >
                <h2 className="font-display text-2xl font-medium text-ink-900 mb-3">{p.title}</h2>
                <p className="text-ink-700 text-sm leading-relaxed mb-5">{p.body}</p>
                <span className="text-teal-700 font-semibold text-sm inline-flex items-center gap-1.5">
                  Send a note
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </a>
            ))}
          </div>

          <p className="text-sm font-semibold text-teal-700 uppercase tracking-[0.2em] mb-3">Our regions</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {offices.map((o) => (
              <div key={o.region} className="p-8 bg-sand-50 border border-ink-100 rounded-2xl">
                <h3 className="font-display text-xl font-medium text-ink-900 mb-2">{o.region}</h3>
                <p className="text-ink-700 text-sm leading-relaxed mb-4">{o.body}</p>
                <a href={`mailto:${o.email}`} className="text-teal-700 font-semibold text-sm hover:underline">
                  {o.email}
                </a>
              </div>
            ))}
          </div>

          <div className="mt-16 p-8 md:p-10 bg-ink-900 text-ink-100 rounded-2xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-teal-300 font-semibold mb-3">General enquiries</p>
                <h2 className="font-display text-3xl font-medium mb-2">Reach the team</h2>
                <p className="text-ink-300 leading-relaxed">
                  For anything that doesn't fit a region or audience above, drop us a note at the general inbox.
                </p>
              </div>
              <div className="md:text-right">
                <a
                  href="mailto:hello@oystercare.org.au"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-ink-900 font-semibold bg-sand-200 hover:bg-sand-300 transition-colors"
                >
                  hello@oystercare.org.au
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
