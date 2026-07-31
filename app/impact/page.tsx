import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our impact",
  description: "The numbers behind Oyster Care — staff, communities, and the people we work alongside.",
};

const headlineStats = [
  { value: "300+", label: "Dedicated staff across Australia", context: "Diverse, highly trained, and deeply rooted in the communities they serve." },
  { value: "20,000+", label: "Connections to First Nations communities in regional NSW", context: "Built over years, in partnership with Elders and local organisations." },
  { value: "1 in 4", label: "Young Australians report high levels of psychological distress", context: "Why the work matters. Why IWYHS exists. Why we keep going." },
  { value: "100%", label: "Co-designed plans", context: "Every participant's plan is built with them, not for them." },
];

const stories = [
  {
    title: "Closing the Gap",
    body: "Our strategic goals focus on collaborating with government programs and advocacy initiatives, particularly addressing Closing the Gap in First Nations communities — to empower individuals with disabilities and those facing disadvantage.",
  },
  {
    title: "IWYHS — housing and independence",
    body: "Many of the young people supported by our IWYHS program live below the poverty line and have presented alone for homelessness support. We meet them where they are, with dignity and a real path forward.",
  },
  {
    title: "Community, not isolation",
    body: "Through the Oyster Care Foundation, we deliver subsidised programs and free events that promote inclusion and reduce social isolation — reaching people the NDIS alone can't.",
  },
];

export default function ImpactPage() {
  return (
    <>
      <section className="bg-sand-50 bg-grain pt-20 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-teal-700 uppercase tracking-[0.2em] mb-4">Our impact</p>
          <h1 className="font-display text-5xl md:text-6xl font-medium text-ink-900 leading-[1.05] mb-8">
            The numbers,
            <br />
            <span className="text-teal-700">and the people behind them.</span>
          </h1>
          <p className="text-lg md:text-xl text-ink-700 leading-relaxed max-w-3xl">
            We measure success in independence, dignity, and what people can do next — not just shifts logged. But the scale of the work matters too.
          </p>
        </div>
      </section>

      <section className="py-20 bg-ink-900 text-ink-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-14">
            {headlineStats.map((s) => (
              <div key={s.label} className="border-t border-ink-700 pt-6">
                <div className="font-display text-5xl md:text-6xl text-sand-200 mb-3">{s.value}</div>
                <div className="text-lg text-ink-100 mb-2 font-medium">{s.label}</div>
                <div className="text-ink-300 text-sm leading-relaxed">{s.context}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-ink-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-teal-700 uppercase tracking-[0.2em] mb-4">Where we focus</p>
          <h2 className="font-display text-3xl md:text-4xl font-medium text-ink-900 mb-12">
            What the work is really for
          </h2>
          <div className="space-y-10">
            {stories.map((s) => (
              <div key={s.title} className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-10 border-b border-ink-100">
                <div className="md:col-span-4">
                  <h3 className="font-display text-2xl font-medium text-ink-900">{s.title}</h3>
                </div>
                <div className="md:col-span-8">
                  <p className="text-ink-700 leading-relaxed text-lg">{s.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-sand-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-display text-2xl md:text-3xl text-ink-900 leading-snug italic">
            "We believe in the potential of every participant and encourage them to achieve extraordinary things."
          </p>
        </div>
      </section>
    </>
  );
}
