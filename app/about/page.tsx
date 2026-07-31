import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Oyster Care is two organisations working as one — a registered NDIS provider and a registered charity. Our story, our people, our regions.",
};

const timeline = [
  {
    era: "Where we started",
    body: "Oyster Care grew from a simple belief: that disability support should be designed with people, not delivered at them. What began as community-led work in Western Sydney grew into a registered NDIS provider serving hundreds of participants across NSW.",
  },
  {
    era: "The Foundation",
    body: "The Oyster Care Foundation is the registered charity arm — delivering subsidised community programs and free events that promote inclusion and reduce social isolation. The Foundation is how we reach people the NDIS alone can't.",
  },
  {
    era: "Today",
    body: "Over 300 staff. Two organisations, one mission. More than 20,000 connections to First Nations communities in regional NSW. Programs spanning Western Sydney, Central West NSW, and regional communities.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-sand-50 bg-grain pt-20 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-teal-700 uppercase tracking-[0.2em] mb-4">About</p>
          <h1 className="font-display text-5xl md:text-6xl font-medium text-ink-900 leading-[1.05] mb-8">
            Two organisations.
            <br />
            <span className="text-teal-700">One mission.</span>
          </h1>
          <p className="text-lg md:text-xl text-ink-700 leading-relaxed max-w-3xl">
            Oyster Care Pty Ltd is a registered NDIS provider supporting people with disabilities across Western Sydney, Central West NSW, and surrounding regions. Through our sister organisation, the Oyster Care Foundation, we also deliver subsidised community programs and free events that promote inclusion and reduce social isolation.
          </p>
        </div>
      </section>

      <section className="py-24 bg-ink-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="p-10 bg-white border border-ink-100 rounded-2xl">
              <div className="text-xs uppercase tracking-[0.2em] text-teal-700 font-semibold mb-3">Provider</div>
              <h2 className="font-display text-3xl font-medium text-ink-900 mb-4">Oyster Care Pty Ltd</h2>
              <p className="text-ink-700 leading-relaxed mb-4">
                Registered NDIS provider delivering person-centred disability supports under the NDIS. Core services include daily living, community participation, capacity building, and supported independent living across our regions.
              </p>
              <p className="text-ink-700 leading-relaxed">
                We work with participants, families, support coordinators, and plan managers to deliver support that genuinely fits.
              </p>
            </div>
            <div className="p-10 bg-teal-800 text-ink-100 rounded-2xl">
              <div className="text-xs uppercase tracking-[0.2em] text-teal-200 font-semibold mb-3">Charity</div>
              <h2 className="font-display text-3xl font-medium mb-4">Oyster Care Foundation</h2>
              <p className="text-ink-200 leading-relaxed mb-4">
                Registered charity delivering subsidised community programs and free events that the NDIS alone can't reach. We work on Closing the Gap in First Nations communities, support young people facing homelessness through the Independence for Young people with Housing Support (IWYHS) program, and run community inclusion events.
              </p>
              <p className="text-ink-200 leading-relaxed">
                The Foundation is how we turn advocacy into action — for people, families, and communities the system often misses.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-sand-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-teal-700 uppercase tracking-[0.2em] mb-4">Our story</p>
          <div className="space-y-12">
            {timeline.map((t) => (
              <div key={t.era} className="border-l-2 border-teal-700/30 pl-8 relative">
                <div className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-teal-700" />
                <h3 className="font-display text-2xl font-medium text-ink-900 mb-3">{t.era}</h3>
                <p className="text-ink-700 leading-relaxed">{t.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-ink-900 text-ink-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-teal-300 uppercase tracking-[0.2em] mb-4">Acknowledgement of Country</p>
          <p className="font-display text-2xl md:text-3xl leading-snug">
            Oyster Care acknowledges the Traditional Custodians of the lands on which we live and work, and pays its respects to Elders past and present. We recognise their continuing connection to land, water, and community, and we commit to working alongside First Nations peoples in the spirit of Closing the Gap.
          </p>
        </div>
      </section>
    </>
  );
}
