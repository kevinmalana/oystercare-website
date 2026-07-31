import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 prose prose-slate">
      <h1>Privacy Policy</h1>
      <p className="text-sm text-ink-500">Last updated: July 2026</p>

      <h2>Who we are</h2>
      <p>
        SapioOS ("we", "us", "our") operates the website at sapioos.com.au. We are an Australian business providing CRM and operations software for NDIS providers. Our ABN will be listed on this page once registered.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li><strong>Waitlist signups:</strong> email address and any information you voluntarily provide (name, organisation, role, provider size, current software, biggest pain).</li>
        <li><strong>Contact form:</strong> name, email, organisation, and message.</li>
        <li><strong>Analytics:</strong> anonymous page views and referrers via standard analytics tooling.</li>
      </ul>

      <h2>How we use it</h2>
      <p>To respond to your enquiry, notify you when SapioOS is ready for early access, and improve our website. We do not sell your data.</p>

      <h2>Storage</h2>
      <p>
        Waitlist and contact form data is stored in Supabase (hosted in Australia). Emails are sent via Resend. We retain waitlist data until you ask us to delete it or until 24 months after your last interaction.
      </p>

      <h2>Your rights</h2>
      <p>
        Australian Privacy Principles apply. You can request access, correction, or deletion of your data at any time by emailing <a href="mailto:hello@sapioos.com.au">hello@sapioos.com.au</a>.
      </p>

      <h2>Cookies</h2>
      <p>
        We use only essential cookies and anonymous analytics. No advertising trackers run on this site.
      </p>

      <h2>Changes</h2>
      <p>We'll update this policy as the product evolves. Material changes will be announced on the homepage.</p>
    </article>
  );
}
