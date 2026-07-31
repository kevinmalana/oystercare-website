import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
};

export default function TermsPage() {
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 prose prose-slate">
      <h1>Terms of Service</h1>
      <p className="text-sm text-ink-500">Last updated: July 2026</p>

      <h2>1. About these terms</h2>
      <p>
        These terms govern your use of the Oyster Care website at oystercare.org.au. They do not govern the delivery of NDIS supports, which are subject to separate service agreements.
      </p>

      <h2>2. Use of the website</h2>
      <p>You agree to use the website lawfully and not to attempt to disrupt or misuse it.</p>

      <h2>3. Intellectual property</h2>
      <p>All content on this site is owned by Oyster Care or our licensors. You may not reproduce it without permission.</p>

      <h2>4. No warranty</h2>
      <p>The website is provided "as is". We may update, change, or remove content at any time.</p>

      <h2>5. NDIS service enquiries</h2>
      <p>
        Enquiries submitted via this website do not constitute a service agreement. Provision of NDIS supports requires a signed service agreement and is subject to NDIS Practice Standards.
      </p>

      <h2>6. Liability</h2>
      <p>
        To the maximum extent permitted by law, Oyster Care is not liable for any indirect or consequential loss arising from your use of the website.
      </p>

      <h2>7. Governing law</h2>
      <p>These terms are governed by the laws of New South Wales, Australia.</p>

      <h2>8. Contact</h2>
      <p>Questions: <a href="mailto:hello@oystercare.org.au">hello@oystercare.org.au</a></p>
    </article>
  );
}
