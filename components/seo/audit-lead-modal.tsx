"use client";

import { useState } from "react";
import { ArrowLeft, Loader2, MailCheck, ArrowRight } from "lucide-react";
import { trackLead } from "@/lib/track";
import { useFormTracking } from "@/hooks/use-form-tracking";
import { Honeypot, useHoneypot } from "@/components/shared/honeypot";

type Scores = { overall: number | null; ai: number | null; seo: number | null };
type Finding = { title: string; severity: string; category: string; recommendation: string };

type Props = {
  onClose: () => void;
  domain: string | null;
  scores: Scores;
  findings: Finding[];
  findingsTotal: number;
};

// Inline lead-capture panel for components/seo/audit-tool.tsx. Takes the place
// of the result card (not a full-screen modal).
export function AuditLeadPanel({ onClose, domain, scores, findings, findingsTotal }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const hp = useHoneypot();
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const ft = useFormTracking("seo-audit");

  const site = domain || "your site";

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "submitting") return;
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setStatus("error");
      setError("Please fill in your name, email and phone.");
      ft.onErrors(
        [["name", name], ["email", email], ["phone", phone]].filter(([, v]) => !v.trim()).map(([k]) => k as string),
      );
      return;
    }
    setStatus("submitting");
    setError("");
    const message =
      `Requested full SEO fixes by email for ${site}.\n` +
      `Scores — SEO Health: ${scores.overall ?? "–"}, AI Search: ${scores.ai ?? "–"}, Technical: ${scores.seo ?? "–"}.\n` +
      `${findingsTotal} issues found. Top: ${findings.slice(0, 5).map((f) => f.title).join("; ") || "—"}`;
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          business: site,
          email: email.trim(),
          phone: phone.trim(),
          website: domain ? `https://${site}` : "",
          service: "SEO",
          message,
          source: "SEO Audit — email my fixes",
          ...hp.payload(),
          sendReport: true,
          domain: site,
          scores,
          findings, // admin-only: full titles + exact fixes for the team email
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus("error");
        setError(data?.error ?? "Something went wrong. Please try again.");
        return;
      }
      ft.onSubmitted();
      setStatus("success");
      trackLead("seo-audit", { service: "SEO", eventId: data?.eventId });
    } catch {
      setStatus("error");
      setError("Network error, please try again.");
    }
  }

  const box = "rounded-xl border-[3px] border-[#0f1111] bg-[#fffdf7] p-6 text-[#0f1111] sm:p-7";
  const field = "w-full rounded-lg border-2 border-[#0f1111] bg-[#fffdf7] px-4 py-3 text-base outline-none focus-visible:ring-4 focus-visible:ring-[#231a5b]/40";
  const back = "btn inline-flex items-center gap-1.5 text-sm font-semibold underline underline-offset-4";

  if (status === "success") {
    return (
      <div className={box} role="status">
        <MailCheck className="size-9 text-[#0b7a6e]" aria-hidden />
        <h3 className="k-h3 mt-4">Thank you. We have it.</h3>
        <p className="mt-2 leading-relaxed">
          We&apos;re emailing a link to the report for <strong>{site}</strong> to <strong>{email}</strong>. A person on
          our team will reply within one business day about what to fix first.
        </p>
        <button type="button" onClick={onClose} className={`${back} mt-5`}><ArrowLeft className="size-4" aria-hidden /> Back to the result</button>
      </div>
    );
  }

  const inputs = [
    { id: "audit-name", label: "Your name", type: "text", auto: "name", value: name, set: setName },
    { id: "audit-email", label: "Email", type: "email", auto: "email", value: email, set: setEmail },
    { id: "audit-phone", label: "Phone", type: "tel", auto: "tel", value: phone, set: setPhone },
  ];

  return (
    <form onSubmit={submit} noValidate aria-busy={status === "submitting"} className={box}>
      <button type="button" onClick={onClose} className={back}><ArrowLeft className="size-4" aria-hidden /> Back to the result</button>
      <h3 className="k-h3 mt-4">Get help with the fixes</h3>
      <p className="mt-2 leading-relaxed">
        We&apos;ll email you a link to the report for <strong>{site}</strong>, and a person on our team will tell you
        what to fix first.
      </p>

      <Honeypot {...hp.field} />

      <div className="mt-5 space-y-4">
        {inputs.map((f) => (
          <div key={f.id}>
            <label htmlFor={f.id} className="mb-1.5 block text-sm font-bold">{f.label}</label>
            <input id={f.id} type={f.type} autoComplete={f.auto} required value={f.value}
              onChange={(e) => { ft.onInteract(); f.set(e.target.value); }} className={field} />
          </div>
        ))}
      </div>

      {status === "error" && <p role="alert" className="mt-4 font-semibold text-[#c23400]">{error}</p>}

      <button type="submit" disabled={status === "submitting"}
        className="btn mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#fe5100] px-6 py-3.5 text-[15px] font-semibold text-[#0f1111] disabled:opacity-70">
        {status === "submitting" ? <><Loader2 className="size-4 animate-spin" aria-hidden /> Sending</> : <>Send my details <ArrowRight className="size-4" aria-hidden /></>}
      </button>
      <p className="mt-3 text-sm text-[#6c685f]">We use this to send the report and to contact you about it.</p>
    </form>
  );
}
