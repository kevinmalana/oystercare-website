"use client";

import { useState } from "react";

export function WaitlistForm({ variant = "default" }: { variant?: "default" | "compact" }) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [org, setOrg] = useState("");
  const [role, setRole] = useState("");
  const [providerSize, setProviderSize] = useState("");
  const [currentSoftware, setCurrentSoftware] = useState("");
  const [biggestPain, setBiggestPain] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          name,
          org,
          role,
          provider_size: providerSize,
          current_software: currentSoftware,
          biggest_pain: biggestPain,
        }),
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
      <div className="rounded-xl border-2 border-rose-200 bg-rose-50 p-6 text-center">
        <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-rose-600 flex items-center justify-center">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
        </div>
        <h3 className="font-bold text-lg text-ink-900 mb-1">You're on the list</h3>
        <p className="text-sm text-ink-700">
          Check your inbox for confirmation. We'll be in touch as soon as your spot opens.
        </p>
      </div>
    );
  }

  if (variant === "compact") {
    return (
      <form onSubmit={onSubmit} className="flex flex-col sm:flex-row gap-3">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@provider.com.au"
          className="flex-1 px-4 py-3 rounded-lg border border-ink-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none"
        />
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-3 rounded-lg bg-rose-600 hover:bg-rose-700 disabled:opacity-60 text-white font-semibold transition-colors"
        >
          {loading ? "Joining…" : "Join waitlist"}
        </button>
        {error && <p className="text-sm text-rose-700 sm:basis-full">{error}</p>}
      </form>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Work email *"
          className="px-4 py-3 rounded-lg border border-ink-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none"
        />
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className="px-4 py-3 rounded-lg border border-ink-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none"
        />
        <input
          type="text"
          value={org}
          onChange={(e) => setOrg(e.target.value)}
          placeholder="Organisation"
          className="px-4 py-3 rounded-lg border border-ink-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none"
        />
        <input
          type="text"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          placeholder="Your role (e.g. Ops Manager)"
          className="px-4 py-3 rounded-lg border border-ink-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none"
        />
        <select
          value={providerSize}
          onChange={(e) => setProviderSize(e.target.value)}
          className="px-4 py-3 rounded-lg border border-ink-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none bg-white"
        >
          <option value="">Provider size…</option>
          <option>Sole trader</option>
          <option>2–10 participants</option>
          <option>11–50 participants</option>
          <option>51–200 participants</option>
          <option>200+ participants</option>
        </select>
        <input
          type="text"
          value={currentSoftware}
          onChange={(e) => setCurrentSoftware(e.target.value)}
          placeholder="Current software (if any)"
          className="px-4 py-3 rounded-lg border border-ink-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none"
        />
      </div>
      <textarea
        value={biggestPain}
        onChange={(e) => setBiggestPain(e.target.value)}
        placeholder="What's the biggest admin pain you want SapioOS to solve? (optional)"
        rows={3}
        className="w-full px-4 py-3 rounded-lg border border-ink-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none"
      />
      <button
        type="submit"
        disabled={loading}
        className="w-full px-6 py-3 rounded-lg bg-rose-600 hover:bg-rose-700 disabled:opacity-60 text-white font-semibold transition-colors"
      >
        {loading ? "Joining…" : "Join the waitlist"}
      </button>
      {error && <p className="text-sm text-rose-700">{error}</p>}
      <p className="text-xs text-ink-500">
        No spam. We'll only email you about SapioOS launch and early access.
      </p>
    </form>
  );
}
