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
        These terms govern your use of the SapioOS website at sapioos.com.au ("the website"). They do not yet govern use of the SapioOS product itself — separate product terms will apply once the product is available.
      </p>

      <h2>2. Use of the website</h2>
      <p>You agree to use the website lawfully and not to attempt to disrupt or misuse it.</p>

      <h2>3. Intellectual property</h2>
      <p>All content on this site is owned by SapioOS or our licensors. You may not reproduce it without permission.</p>

      <h2>4. No warranty</h2>
      <p>The website is provided "as is". We may update, change, or remove content at any time.</p>

      <h2>5. Liability</h2>
      <p>
        To the maximum extent permitted by law, SapioOS is not liable for any indirect or consequential loss arising from your use of the website.
      </p>

      <h2>6. Governing law</h2>
      <p>These terms are governed by the laws of New South Wales, Australia.</p>

      <h2>7. Contact</h2>
      <p>Questions: <a href="mailto:hello@sapioos.com.au">hello@sapioos.com.au</a></p>
    </article>
  );
}
