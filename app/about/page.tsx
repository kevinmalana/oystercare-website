import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Why we built SapioOS — and what we believe NDIS providers actually need.",
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-gradient-to-b from-rose-50 to-white pt-16 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-semibold text-rose-600 uppercase tracking-wider mb-2">About</p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-ink-900 mb-6">
            We build the CRM the NDIS sector actually needs
          </h1>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-slate">
          <div className="space-y-6 text-lg text-ink-700 leading-relaxed">
            <p>
              SapioOS exists because we kept hearing the same thing from Australian NDIS providers: <em>"the rostering tool is fine, the billing tool is fine, but the front-office is held together with spreadsheets, email, and memory."</em>
            </p>
            <p>
              Most NDIS software treats participants like rows in a roster. We think they're relationships — between a participant, their family, a support coordinator, a plan manager, and a team of workers. That relationship starts long before service commencement, and it deserves software built around it.
            </p>
            <p>
              The name <strong>SapioOS</strong> comes from the Latin <em>sapio</em> — to taste, to know, to be wise. We picked it because the best front-office software doesn't just record what happened. It helps teams know what to do next.
            </p>
            <p>
              We're an Australian team. Our data lives in Australia. We're building for the NDIS Quality and Safeguards Commission, NDIS Practice Standards, and the day-to-day reality of running a provider — not for a US enterprise SaaS market.
            </p>
            <p>
              We're in private beta with a small cohort of providers. If that sounds like you, we'd love to talk.
            </p>
          </div>

          <div className="mt-12 text-center">
            <Link href="/#waitlist" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-white font-semibold bg-rose-600 hover:bg-rose-700 transition-colors">
              Join the waitlist
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
