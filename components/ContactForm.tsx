"use client";

import { useState } from "react";

export function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", org: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Something went wrong");
      }
      setSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <div className="rounded-xl border-2 border-teal-200 bg-teal-50 p-6 text-center">
        <h3 className="font-bold text-lg text-ink-900 mb-1">Message sent</h3>
        <p className="text-sm text-ink-700">We'll get back to you within one business day.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Your name"
          className="px-4 py-3 rounded-lg border border-ink-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none"
        />
        <input
          required
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder="Email"
          className="px-4 py-3 rounded-lg border border-ink-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none"
        />
      </div>
      <input
        value={form.org}
        onChange={(e) => setForm({ ...form, org: e.target.value })}
        placeholder="Organisation (optional)"
        className="w-full px-4 py-3 rounded-lg border border-ink-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none"
      />
      <textarea
        required
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
        placeholder="How can we help?"
        rows={6}
        className="w-full px-4 py-3 rounded-lg border border-ink-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none"
      />
      <button
        type="submit"
        disabled={loading}
        className="px-6 py-3 rounded-lg bg-rose-600 hover:bg-rose-700 disabled:opacity-60 text-white font-semibold transition-colors"
      >
        {loading ? "Sending…" : "Send message"}
      </button>
      {error && <p className="text-sm text-rose-700">{error}</p>}
    </form>
  );
}
