"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Clock, Globe, Loader2, Mail, MapPin, Phone, ShieldCheck, Timer } from "lucide-react";
import { trackLead } from "@/lib/track";
import { useFormTracking } from "@/hooks/use-form-tracking";
import { Reveal } from "@/components/reveal";
import { RevealHeading } from "@/components/anim/reveal-heading";
import { Honeypot, useHoneypot } from "@/components/shared/honeypot";

// Reusable lead-capture section. Submits to /api/lead. Copy is passed per page.
type FieldName = "name" | "business" | "email" | "phone" | "website" | "service" | "message";

type Props = {
  heading: string;
  blurb: string;
  infoRows: { k: string; v: string }[];
  serviceOptions: string[];
  serviceLabel?: string;
  submitLabel: string;
  successHeading: string;
  successBody: string;
  idPrefix: string;
  /** Where the lead came from, included in the notification email. */
  source: string;
  /** Background class, so each part of the site has its own form colour. */
  tint?: string;
};

type FormState = { values: Record<FieldName, string>; errors: Partial<Record<FieldName, string>> };

const empty: FormState = {
  values: { name: "", business: "", email: "", phone: "", website: "", service: "", message: "" },
  errors: {},
};

function validate(v: FormState["values"]): Partial<Record<FieldName, string>> {
  const e: Partial<Record<FieldName, string>> = {};
  if (!v.name.trim()) e.name = "Please enter your name.";
  if (!v.business.trim()) e.business = "Please enter your business name.";
  if (!v.email.trim()) e.email = "Please enter your email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = "Please enter a valid email address.";
  if (!v.phone.trim()) e.phone = "Please enter your phone number.";
  else if (!/^[+\d][\d\s-]{7,14}$/.test(v.phone.trim())) e.phone = "Please enter a valid phone number.";
  if (v.website.trim() && !/^https?:\/\/.+\..+/.test(v.website.trim())) e.website = "Please enter a valid URL.";
  if (!v.service) e.service = "Please select an option.";
  if (!v.message.trim() || v.message.trim().length < 10) e.message = "Please tell us a little more.";
  return e;
}

const inputBase =
  "w-full min-w-0 rounded-lg border-2 bg-white px-3.5 py-3 text-base sm:text-[15px] text-foreground outline-none transition-colors placeholder:text-muted-foreground/70";

function fc(hasError: boolean) {
  return [
    inputBase,
    hasError
      ? "border-destructive focus:border-destructive focus:ring-2 focus:ring-destructive/20"
      : "border-[#0f1111]/35 focus:border-[#0f1111] focus:ring-2 focus:ring-brand/20",
  ].join(" ");
}

export function LeadForm(p: Props) {
  const [form, setForm] = useState<FormState>(empty);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const hp = useHoneypot();
  const ft = useFormTracking(p.source);

  function set(field: FieldName, value: string) {
    ft.onInteract();
    setForm((f) => ({ values: { ...f.values, [field]: value }, errors: { ...f.errors, [field]: undefined } }));
  }
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "submitting") return;
    const errors = validate(form.values);
    if (Object.keys(errors).length) { setForm((f) => ({ ...f, errors })); ft.onErrors(Object.keys(errors)); return; }
    setStatus("submitting");
    setErrorMsg("");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form.values, source: p.source, ...hp.payload() }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data?.error ?? "Something went wrong. Please try again.");
        return;
      }
      ft.onSubmitted();
      setStatus("success");
      trackLead(p.source, { service: form.values.service, eventId: data?.eventId });
    } catch {
      setStatus("error");
      setErrorMsg("Network error, please try again.");
    }
  }

  const id = (f: string) => `${p.idPrefix}-${f}`;

  if (status === "success") {
    return (
      <section id="contact" className={`border-t-[3px] border-[#0f1111] text-[#0f1111] ${p.tint ?? "bg-[#bfe0dc]"}`}>
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <Reveal className="rounded-xl border-[3px] border-[#0f1111] bg-[#fffdf7] px-8 py-16 text-center">
            <span className="mx-auto grid size-14 place-items-center rounded-full bg-rating/10 text-rating">
              <CheckCircle2 className="size-8" />
            </span>
            <RevealHeading as="h2" className="k-h2 mt-6">{p.successHeading}</RevealHeading>
            <p className="mx-auto mt-4 max-w-md text-muted-foreground">{p.successBody}</p>
          </Reveal>
        </div>
      </section>
    );
  }

  const text = (field: FieldName, label: string, type: string, ph: string, auto: string, optional = false) => (
    <div>
      <label htmlFor={id(field)} className="mb-1.5 block text-sm font-semibold">
        {label}{optional && <span className="font-normal text-muted-foreground"> (optional)</span>}
      </label>
      <input
        id={id(field)} type={type} required={!optional} autoComplete={auto}
        value={form.values[field]} onChange={(e) => set(field, e.target.value)}
        aria-invalid={!!form.errors[field]} placeholder={ph} className={fc(!!form.errors[field])}
      />
      {form.errors[field] && <p className="mt-1.5 text-xs text-destructive">{form.errors[field]}</p>}
    </div>
  );

  return (
    <section id="contact" className={`border-t-[3px] border-[#0f1111] text-[#0f1111] ${p.tint ?? "bg-[#bfe0dc]"}`}>
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <RevealHeading as="h2" className="k-h2">{p.heading}</RevealHeading>
            <p className="mt-4 max-w-md leading-relaxed md:text-lg">{p.blurb}</p>
            <div className="mt-8 border-t-[3px] border-[#0f1111]">
              {p.infoRows.map((row) => {
                const Icon =
                  row.k === "Email" ? Mail :
                  row.k === "Phone" ? Phone :
                  row.k === "Location" || row.k === "Based in" ? MapPin :
                  row.k.includes("turnaround") || row.k.includes("Response") ? Timer :
                  row.k.includes("hours") || row.k.includes("Hours") ? Clock :
                  row.k === "You own" ? ShieldCheck :
                  row.k === "Serving" ? Globe : undefined;
                return (
                  <div key={row.k} className="flex items-center gap-4 border-b-2 border-[#0f1111]/20 py-3.5 text-[15px]">
                    {Icon && (
                      <span className="shrink-0">
                        <Icon className="size-4" strokeWidth={1.9} />
                      </span>
                    )}
                    <div className="flex min-w-0 flex-1 items-center justify-between gap-4">
                      <span className="font-semibold text-foreground">{row.k}</span>
                      <span className="text-right [overflow-wrap:anywhere]">{row.v}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={submit} noValidate aria-busy={status === "submitting"} className="rounded-xl border-[3px] border-[#0f1111] bg-[#fffdf7] p-5 sm:p-7 md:p-9">
              <Honeypot {...hp.field} />
              <div className="grid gap-4 sm:grid-cols-2">
                {text("name", "Name", "text", "Your full name", "name")}
                {text("business", "Business Name", "text", "Your company", "organization")}
                {text("email", "Email", "email", "you@company.com", "email")}
                {text("phone", "Phone", "tel", "+91 00000 00000", "tel")}
                {text("website", "Website", "url", "https://yourwebsite.com", "url", true)}
                <div>
                  <label htmlFor={id("service")} className="mb-1.5 block text-sm font-semibold">
                    {p.serviceLabel ?? "Service"}
                  </label>
                  <select
                    id={id("service")} value={form.values.service}
                    onChange={(e) => set("service", e.target.value)}
                    aria-invalid={!!form.errors.service} className={fc(!!form.errors.service)}
                  >
                    <option value="">Select…</option>
                    {p.serviceOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                  {form.errors.service && <p className="mt-1.5 text-xs text-destructive">{form.errors.service}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor={id("message")} className="mb-1.5 block text-sm font-semibold">Message</label>
                  <textarea
                    id={id("message")} required rows={4}
                    value={form.values.message} onChange={(e) => set("message", e.target.value)}
                    aria-invalid={!!form.errors.message}
                    placeholder="Tell us about your business and goals."
                    className={fc(!!form.errors.message)}
                  />
                  {form.errors.message && <p className="mt-1.5 text-xs text-destructive">{form.errors.message}</p>}
                </div>
              </div>
              <button
                type="submit" disabled={status === "submitting"}
                className="group btn mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0f1111] px-6 py-4 font-semibold text-[#fffdf7] disabled:opacity-60"
              >
                {status === "submitting" ? (
                  <><Loader2 className="size-4 animate-spin" /> Sending…</>
                ) : (
                  <>{p.submitLabel} <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" /></>
                )}
              </button>
              {status === "error" && (
                <p role="alert" className="mt-3 text-center text-sm text-destructive">{errorMsg}</p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
