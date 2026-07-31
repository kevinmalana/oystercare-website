import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the SapioOS team — for partnership enquiries, beta access, or just a chat.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-gradient-to-b from-rose-50 to-white pt-16 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-semibold text-rose-600 uppercase tracking-wider mb-2">Contact</p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-ink-900 mb-6">Talk to the team</h1>
          <p className="text-lg text-ink-700">
            For partnership enquiries, beta access, or to tell us what your team needs — we'd love to hear from you.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-6 md:p-8 rounded-2xl border border-ink-100 bg-white">
            <ContactForm />
          </div>
          <div className="mt-8 text-center text-sm text-ink-700">
            <p>Or email us directly: <a href="mailto:hello@sapioos.com.au" className="text-rose-600 hover:text-rose-700 font-semibold">hello@sapioos.com.au</a></p>
          </div>
        </div>
      </section>
    </>
  );
}
