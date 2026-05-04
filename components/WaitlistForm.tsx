"use client";

import { useState, FormEvent } from "react";

type Status = "idle" | "submitting" | "success" | "error";

export default function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [region, setRegion] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("submitting");
    setMessage("");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), region: region.trim() }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Something went wrong.");
      }
      setStatus("success");
      setMessage(
        "You're on the list. We'll email you when your profile is ready to claim."
      );
    } catch (err) {
      setStatus("error");
      setMessage(
        err instanceof Error ? err.message : "Something went wrong. Try again."
      );
    }
  }

  if (status === "success") {
    return (
      <div
        className="flex flex-col gap-2 rounded-xl border border-rule bg-white px-6 py-5"
        role="status"
        aria-live="polite"
      >
        <div className="text-base font-semibold text-ink">
          Got it — {email}
        </div>
        <div className="text-sm text-muted">{message}</div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3"
      noValidate
    >
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          placeholder="you@yourdomain.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="h-14 flex-1 rounded-xl border border-rule bg-white px-5 text-base text-ink placeholder:text-muted focus:border-ink focus:outline-none focus:ring-4 focus:ring-ink/10"
          aria-label="Email"
        />
        <button
          type="submit"
          disabled={status === "submitting"}
          className="h-14 cursor-pointer rounded-xl bg-accent px-7 text-base font-semibold text-accentInk transition-all duration-200 hover:bg-[#1640B6] focus:outline-none focus:ring-4 focus:ring-accent/30 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? "Saving…" : "Claim your free profile"}
        </button>
      </div>
      <div>
        <label className="sr-only" htmlFor="region">
          City or country
        </label>
        <input
          id="region"
          type="text"
          autoComplete="address-level2"
          placeholder="Optional: city or country (so we know who's signing up)"
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          className="h-12 w-full rounded-xl border border-rule bg-transparent px-5 text-sm text-ink placeholder:text-muted focus:border-ink focus:outline-none"
        />
      </div>
      {status === "error" && (
        <div className="text-sm text-[#B42020]" role="alert">
          {message}
        </div>
      )}
      <p className="text-xs leading-relaxed text-muted">
        We&apos;ll email you when your profile is ready to claim. No marketing
        list, no resale — just one email when it&apos;s your turn.
      </p>
    </form>
  );
}
