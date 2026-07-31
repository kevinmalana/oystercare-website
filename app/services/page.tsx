import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our support",
  description: "NDIS supports and community programs delivered by Oyster Care across Western Sydney, Central West NSW, and regional communities.",
};

const supports = [
  {
    title: "Daily living & personal care",
    body: "Support with the everyday — from morning routines and meal prep to personal care and getting out into the community. Delivered in your home, on your terms.",
  },
  {
    title: "Community participation",
    body: "Getting involved, building confidence, and finding your people. We support participants to engage with community life in ways that are meaningful to them.",
  },
  {
    title: "Supported Independent Living",
    body: "Support for participants living in shared or individual SIL arrangements. Trained staff, careful matching, and homes that work for the people in them.",
  },
  {
    title: "Capacity building",
    body: "Building skills for independence — life skills, communication, employment readiness, and the everyday capabilities that open up choices.",
  },
  {
    title: "Coordination of supports",
    body: "Help navigating a complex system. We work alongside participants, families, and support coordinators to make plans actually happen.",
  },
  {
    title: "First Nations community programs",
    body: "Delivered in partnership with communities across regional NSW. Co-designed with Elders, kin, and local organisations. Closing the Gap is how we measure our work.",
  },
];

const foundationPrograms = [
  {
    title: "IWYHS — Independence for Young people with Housing Support",
    body: "Supporting young people at risk of or experiencing homelessness. Many of the young people we support live below the poverty line and have presented alone for housing support.",
  },
  {
    title: "Community inclusion events",
    body: "Free events that bring people together — promoting inclusion and reducing social isolation across Western Sydney and regional NSW.",
  },
  {
    title: "Advocacy & co-design",
    body: "Working alongside government programs and advocacy initiatives, particularly addressing Closing the Gap in First Nations communities.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="bg-sand-50 bg-grain pt-20 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-teal-700 uppercase tracking-[0.2em] mb-4">Our support</p>
          <h1 className="font-display text-5xl md:text-6xl font-medium text-ink-900 leading-[1.05] mb-8">
            Designed with you,
            <br />
            <span className="text-teal-700">not delivered at you.</span>
          </h1>
          <p className="text-lg md:text-xl text-ink-700 leading-relaxed max-w-3xl">
            Every participant's plan is different. Here's an overview of the supports we deliver — but how we deliver them is always co-designed with you.
          </p>
        </div>
      </section>

      <section className="py-24 bg-ink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-teal-700 uppercase tracking-[0.2em] mb-3">NDIS supports</p>
          <h2 className="font-display text-3xl md:text-4xl font-medium text-ink-900 mb-12">What we deliver under the NDIS</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            {supports.map((s, i) => (
              <div key={s.title} className="flex gap-6 pb-10 border-b border-ink-100">
                <div className="flex-shrink-0">
                  <div className="font-display text-3xl text-teal-700/40">{String(i + 1).padStart(2, "0")}</div>
                </div>
                <div>
                  <h3 className="font-display text-xl font-medium text-ink-900 mb-2">{s.title}</h3>
                  <p className="text-ink-700 leading-relaxed">{s.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-teal-800 text-ink-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-teal-200 uppercase tracking-[0.2em] mb-3">Foundation programs</p>
          <h2 className="font-display text-3xl md:text-4xl font-medium mb-4">Beyond the NDIS</h2>
          <p className="text-ink-200 max-w-2xl mb-12 leading-relaxed">
            The Oyster Care Foundation runs programs the NDIS alone can't reach — community-led, often subsidised, always free at the point of need.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {foundationPrograms.map((p) => (
              <div key={p.title} className="p-7 bg-teal-900/50 rounded-2xl border border-teal-700">
                <h3 className="font-display text-xl font-medium mb-3">{p.title}</h3>
                <p className="text-ink-200 text-sm leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-ink-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-medium text-ink-900 mb-6">
            Not sure which support fits?
          </h2>
          <p className="text-lg text-ink-700 mb-10 leading-relaxed">
            Have a conversation with us. We'll help you figure out what's right — even if it's not us.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-4 rounded-full text-ink-50 font-semibold bg-teal-700 hover:bg-teal-800 shadow-md transition-all"
          >
            Start the conversation
          </Link>
        </div>
      </section>
    </>
  );
}
