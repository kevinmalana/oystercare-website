import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Security",
  description: "How SapioOS handles data security, privacy, audit, and compliance for Australian NDIS providers.",
};

const items = [
  {
    title: "Australian data residency",
    body: "Production data is hosted in Australia. We do not transfer participant data outside of Australian infrastructure.",
  },
  {
    title: "Multi-tenant isolation at the database",
    body: "Every table enforces organisation-level access via Postgres Row Level Security. Tenants cannot see each other's data — even via application bugs.",
  },
  {
    title: "Tamper-resistant audit log",
    body: "Every record mutation writes to an append-only audit log via database triggers. Audit logs are not editable from application code.",
  },
  {
    title: "Encryption in transit and at rest",
    body: "TLS 1.3 for all traffic. AES-256 encryption at rest for storage. Document access via short-lived signed URLs.",
  },
  {
    title: "Role-based access control",
    body: "Configurable roles per organisation (owner, ops manager, intake coordinator, support coordinator, finance, support worker, external stakeholder).",
  },
  {
    title: "Soft delete and retention",
    body: "PII supports soft delete with restoration paths. Retention policy is configurable per organisation and aligned to NDIS record-keeping requirements.",
  },
  {
    title: "Consent with versioning",
    body: "Consent records capture version, signer, timestamp, and revocation history. Service agreements are version-pinned to the consent in force at signing.",
  },
  {
    title: "Single sign-on and 2FA",
    body: "SSO (SAML/OIDC) and two-factor authentication available on Practice and Enterprise tiers.",
  },
  {
    title: "Audit export",
    body: "Exportable audit packs in CSV and JSON for the NDIS Quality and Safeguards Commission.",
  },
];

export default function SecurityPage() {
  return (
    <>
      <section className="bg-gradient-to-b from-rose-50 to-white pt-16 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-semibold text-rose-600 uppercase tracking-wider mb-2">Security & compliance</p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-ink-900 mb-6">
            Built to be audit-ready, not just checkbox-ready
          </h1>
          <p className="text-lg text-ink-700">
            Participant data is sensitive. We treat it that way — from how it's stored to how it's accessed to how it's logged.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {items.map((i) => (
              <div key={i.title} className="p-6 rounded-xl border border-ink-100 bg-white">
                <div className="w-9 h-9 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center mb-3">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                  </svg>
                </div>
                <h2 className="font-bold text-ink-900 mb-2">{i.title}</h2>
                <p className="text-sm text-ink-700 leading-relaxed">{i.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 p-6 rounded-xl bg-ink-100/50 border border-ink-100 text-sm text-ink-700">
            <p className="font-semibold text-ink-900 mb-2">Compliance roadmap</p>
            <p>
              SapioOS is designed against the NDIS Practice Standards. We're working towards ISO 27001 certification as our first cohort matures. Security architecture and penetration testing reports available to enterprise customers under NDA.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
