import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Product",
  description: "A CRM-led operating layer for Australian NDIS providers. Referrals, intake, onboarding, relationships, capacity matching, and risk intelligence.",
};

const layers = [
  {
    name: "CRM layer",
    desc: "Referrals, participant records, contacts, relationship graph, communications, tasks, notes — built around people, not rosters.",
    points: [
      "Referral capture from web, email, phone, or manual entry",
      "Pipeline stages from enquiry to active participant",
      "Relationship mapping: family, guardian, plan manager, support coordinator",
      "Full communication timeline per record",
      "Tasks, reminders, follow-ups, and notes in one place",
    ],
  },
  {
    name: "Operations layer",
    desc: "Onboarding workflows, capacity matching, waitlists, alerts, dashboards — the orchestration layer your team needs.",
    points: [
      "Configurable onboarding workflows per service type",
      "Document and consent collection with version pinning",
      "Vacancy management and capacity matching",
      "Waitlist ranking and allocation tools",
      "“What needs attention now” exception dashboard",
    ],
  },
  {
    name: "Compliance layer",
    desc: "Audit trail, document expiry, incident workflows, consent tracking — designed for NDIS Practice Standards from day one.",
    points: [
      "Tamper-resistant audit log (DB-level, every mutation)",
      "Consent records with versioning and revocation history",
      "Document expiry and review cycle tracking",
      "Incident reporting with escalation workflows",
      "Exportable audit packs for the NDIS Commission",
    ],
  },
  {
    name: "Integration layer",
    desc: "API-first, ready to talk to Xero, your accounting stack, e-signature, SMS, and (where appropriate) PRODA-adjacent flows.",
    points: [
      "Xero integration for invoicing and plan reconciliation",
      "Dropbox Sign for service agreements and consents",
      "Twilio SMS for reminders and updates",
      "Email integration with full timeline capture",
      "Public API for partner integrations",
    ],
  },
  {
    name: "Intelligence layer",
    desc: "Practical AI that reduces admin time and improves consistency — never a chatbot bolted on top.",
    points: [
      "Voice note → structured case note",
      "Referral document extraction and summarisation",
      "Participant summary before a visit or call",
      "Incident triage prompts and severity scoring",
      "Suggested next actions for coordinators",
    ],
  },
];

export default function ProductPage() {
  return (
    <>
      <section className="bg-gradient-to-b from-rose-50 to-white pt-16 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-semibold text-rose-600 uppercase tracking-wider mb-2">Product</p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-ink-900 mb-6">
            Five layers, one operating system
          </h1>
          <p className="text-lg text-ink-700">
            SapioOS is structured around five connected layers. Each is useful on its own — together they replace the spreadsheets, inboxes, and side-tools that currently run your front-office.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {layers.map((layer, i) => (
            <div key={layer.name} className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
              <div className="md:sticky md:top-24">
                <div className="text-sm font-bold text-rose-600 mb-2">Layer {String(i + 1).padStart(2, "0")}</div>
                <h2 className="text-2xl font-bold text-ink-900 mb-2">{layer.name}</h2>
                <p className="text-ink-700">{layer.desc}</p>
              </div>
              <ul className="md:col-span-2 space-y-3 p-6 rounded-xl bg-ink-100/40 border border-ink-100">
                {layer.points.map((p) => (
                  <li key={p} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-rose-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    <span className="text-ink-700">{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 bg-ink-100/40">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-ink-900 mb-4">
            Built for providers who want to win the front-office
          </h2>
          <p className="text-lg text-ink-700 mb-8">
            SapioOS is for Australian NDIS providers who want to convert more referrals, onboard faster, and sleep better before an audit.
          </p>
          <Link href="/#waitlist" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-white font-semibold bg-rose-600 hover:bg-rose-700 transition-colors">
            Join the waitlist
          </Link>
        </div>
      </section>
    </>
  );
}
