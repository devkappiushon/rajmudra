"use client";

import { useState } from "react";

export function MbSubscribeForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "ok" | "error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (state === "loading") return;
    setState("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setState(res.ok ? "ok" : "error");
      if (res.ok) setEmail("");
    } catch {
      setState("error");
    }
  }

  if (state === "ok") {
    return (
      <p role="status" className="rounded-xl border-[3px] border-[#0f1111] bg-[#fffdf7] p-6 text-lg font-semibold">
        Thanks, you&apos;re on the list. Look for a welcome email from Rajmudra.
      </p>
    );
  }

  const busy = state === "loading";

  return (
    <form onSubmit={submit} aria-busy={busy} className="rounded-xl border-[3px] border-[#0f1111] bg-[#fffdf7] p-6">
      <label htmlFor="mb-email" className="block font-semibold">Email address</label>
      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        <input
          id="mb-email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (state === "error") setState("idle");
          }}
          placeholder="you@company.com"
          className="min-w-0 flex-1 rounded-lg border-2 border-[#0f1111] bg-white px-4 py-3 text-base outline-none focus-visible:ring-4 focus-visible:ring-[#fe5100]/40"
        />
        <button type="submit" disabled={busy} className="btn rounded-lg bg-[#0f1111] px-6 py-3 font-semibold text-[#fffdf7] disabled:opacity-60">
          {busy ? "Subscribing…" : "Subscribe free"}
        </button>
      </div>
      {state === "error" && (
        <p role="alert" className="mt-3 text-sm font-semibold text-[#b3261e]">
          Couldn&apos;t subscribe you just now. Check the address and try again.
        </p>
      )}
    </form>
  );
}
