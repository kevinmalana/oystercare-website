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
        Oyster Care operates this website and the related services of Oyster Care Pty Ltd (registered NDIS provider) and the Oyster Care Foundation (registered charity). ABN to be listed on this page once registered.
      </p>

      <h2>What we collect on this website</h2>
      <p>
        This is a marketing website. We do not run analytics trackers, advertising pixels, or data-collection forms. If you email us, we receive whatever you choose to send us, plus standard email metadata.
      </p>

      <h2>NDIS participant information</h2>
      <p>
        NDIS participant data is collected only through secure operational systems, never through this website. Our operational systems follow the NDIS Practice Standards and the Australian Privacy Principles. Contact us for a copy of our full participant privacy collection notice.
      </p>

      <h2>Hosting</h2>
      <p>
        This site is hosted on Vercel. Vercel may collect standard server logs (IP address, user agent, request path). Refer to Vercel's privacy policy for details.
      </p>

      <h2>Cookies</h2>
      <p>We do not set non-essential cookies. No advertising or analytics cookies run on this site.</p>

      <h2>Your rights</h2>
      <p>
        You can request access, correction, or deletion of any information we hold about you by emailing <a href="mailto:hello@oystercare.org.au">hello@oystercare.org.au</a>. Australian Privacy Principles apply.
      </p>

      <h2>Changes</h2>
      <p>We'll update this policy as the organisation evolves.</p>
    </article>
  );
}
