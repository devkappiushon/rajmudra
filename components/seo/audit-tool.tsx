"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AlertCircle, ArrowRight, Loader2 } from "lucide-react";
import { AuditLeadPanel } from "@/components/seo/audit-lead-modal";
import { cn } from "@/lib/utils";

export type Scores = { overall: number | null; ai: number | null; seo: number | null };
type Finding = { title: string; severity: string; category: string; recommendation: string };
type Result = { domain: string | null; scores: Scores; findings: Finding[]; findingsTotal: number };
type Status = "idle" | "loading" | "success" | "error";

export const card = "overflow-hidden rounded-xl border-[3px] border-[#0f1111] bg-[#fffdf7] text-[#0f1111]";
export const inkButton = "btn inline-flex items-center justify-center gap-2 rounded-lg bg-[#0f1111] px-6 py-3.5 text-[15px] font-semibold text-[#fffdf7] disabled:opacity-70";
export const urlInput = "w-full rounded-lg border-[3px] border-[#0f1111] bg-[#fffdf7] px-4 py-3 text-base text-[#0f1111] outline-none placeholder:text-[#6c685f] focus-visible:ring-4 focus-visible:ring-[#231a5b]/40";

const MARKS: { key: keyof Scores; label: string; about: string }[] = [
  { key: "overall", label: "Overall", about: "The other two marks, averaged" },
  { key: "ai", label: "AI search", about: "Can AI read and quote you?" },
  { key: "seo", label: "Technical SEO", about: "Can Google open and index you?" },
];

export const SEVERITY: Record<string, string> = { high: "Fix first", medium: "Fix soon", low: "Small" };

function band(v: number | null) {
  if (v === null) return { word: "No mark", tile: "bg-[#fffdf7]" };
  if (v >= 70) return { word: "Good", tile: "bg-[#0b7a6e] text-[#fffdf7]" };
  if (v >= 45) return { word: "Needs work", tile: "bg-[#ffb703]" };
  return { word: "Weak", tile: "bg-[#c90c69] text-[#fffdf7]" };
}

/** The three marks. Without `scores` it shows what will be marked; `busy` pulses while a check runs. */
export function ScoreTiles({ scores, busy }: { scores?: Scores; busy?: boolean }) {
  return (
    <dl className="grid grid-cols-3 border-b-[3px] border-[#0f1111]">
      {MARKS.map(({ key, label, about }, i) => {
        const b = scores && band(scores[key]);
        return (
          <div key={key} className={cn("flex flex-col rounded-none p-3.5 sm:p-5", i > 0 && "border-l-[3px] border-[#0f1111]", b ? b.tile : ["bg-[#bfe0dc]", "bg-[#fffdf7]", "bg-[#bfe0dc]"][i])}>
            <dt className="text-sm font-bold leading-tight">{label}</dt>
            <dd className="mt-auto pt-3">
              <span className={cn("k-h2 block", busy && "motion-safe:animate-pulse")}>{scores ? scores[key] ?? "–" : "?"}</span>
              <span className="mt-1 block text-[13px] leading-snug">{b ? b.word : about}</span>
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

function ResultCard({ data, onGetFixes }: { data: Result; onGetFixes: () => void }) {
  const domain = data.domain ?? "your site";
  const shown = data.findings.slice(0, 3);
  return (
    <div className={card}>
      <p className="truncate rounded-none bg-[#0f1111] px-5 py-3 font-semibold text-[#fffdf7]">{domain}</p>
      <ScoreTiles scores={data.scores} />
      <div className="p-5 sm:p-6">
        <h3 className="k-h3">{data.findingsTotal === 0 ? "No problems found" : `${data.findingsTotal} thing${data.findingsTotal === 1 ? "" : "s"} to fix`}</h3>
        {shown.length > 0 && (
          <ul className="mt-3 divide-y-2 divide-[#0f1111]/15">
            {shown.map((f, i) => (
              <li key={i} className="flex items-baseline justify-between gap-4 py-2.5">
                <span className="leading-snug">{f.title}</span>
                <span className="shrink-0 text-sm font-bold text-[#c23400]">{SEVERITY[f.severity] ?? f.severity}</span>
              </li>
            ))}
          </ul>
        )}
        <button type="button" onClick={onGetFixes} className={cn(inkButton, "mt-5 w-full")}>Ask us how to fix them <ArrowRight className="size-4" aria-hidden /></button>
        {data.domain && <p className="mt-4 text-center text-sm"><Link href={`/seo-report?site=${encodeURIComponent(data.domain)}`} className="k-link font-semibold">Open it as a page you can share</Link></p>}
      </div>
    </div>
  );
}

function WaitingCard({ busy }: { busy: boolean }) {
  return (
    <div className={card}>
      <p className="rounded-none bg-[#0f1111] px-5 py-3 font-semibold text-[#fffdf7]">{busy ? "Reading your site" : "What we mark, out of 100"}</p>
      <ScoreTiles busy={busy} />
      <p className="flex items-center gap-3 p-5 leading-relaxed sm:p-6">
        {busy && <Loader2 className="size-5 shrink-0 animate-spin" aria-hidden />}
        {busy ? "We're opening your pages one by one. This can take up to a minute, so keep the tab open." : "You'll also see the first few problems we find, and how many there are in all."}
      </p>
    </div>
  );
}

/** Free website check. Calls /api/seo-audit, then offers the lead panel in place of the result. */
export function AuditTool() {
  const [url, setUrl] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const busy = status === "loading";

  // Aborted on unmount so a slow audit can't resolve into a page that's gone.
  const inflight = useRef<AbortController | null>(null);
  useEffect(() => () => inflight.current?.abort(), []);

  async function run(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    if (!url.trim()) {
      setStatus("error");
      setError("Enter your website address first, for example yourbusiness.com.");
      return;
    }
    const ctrl = (inflight.current = new AbortController());
    setStatus("loading");
    setError("");
    setShowForm(false);
    try {
      const res = await fetch(`/api/seo-audit?url=${encodeURIComponent(url.trim())}`, { signal: ctrl.signal });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setError(data?.error ?? "Couldn't run the audit. Try again.");
        return;
      }
      setResult(data);
      setStatus("success");
    } catch {
      if (ctrl.signal.aborted) return;
      setStatus("error");
      setError("Network error, please try again.");
    }
  }

  return (
    <section id="audit" className="scroll-mt-20 border-b-[3px] border-[#0f1111] bg-[#ffb703] text-[#0f1111]">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-6 py-14 md:py-20 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="k-h2">Check your website, free</h2>
          <p className="mt-4 max-w-lg text-lg leading-relaxed">See how ready your site is for Google and for AI search. You don&apos;t need to sign up or leave a phone number.</p>
          <form onSubmit={run} aria-busy={busy} noValidate className="mt-7 max-w-lg">
            <label htmlFor="audit-url" className="mb-2 block font-bold">Your website address</label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="audit-url" type="text" inputMode="url" autoCapitalize="none" autoComplete="url" spellCheck={false}
                value={url} onChange={(e) => setUrl(e.target.value)} placeholder="yourbusiness.com" disabled={busy}
                aria-invalid={status === "error"} aria-describedby={status === "error" ? "audit-error" : undefined}
                className={cn(urlInput, "flex-1 disabled:opacity-70")}
              />
              <button type="submit" disabled={busy} className={cn(inkButton, "shrink-0")}>
                {busy ? <><Loader2 className="size-4 animate-spin" aria-hidden /> Checking</> : <>Check my site <ArrowRight className="size-4" aria-hidden /></>}
              </button>
            </div>
          </form>
          {status === "error" && (
            <p id="audit-error" role="alert" className="mt-4 flex max-w-lg items-start gap-2.5 rounded-lg border-[3px] border-[#0f1111] bg-[#fffdf7] px-4 py-3 font-semibold">
              <AlertCircle className="mt-0.5 size-5 shrink-0 text-[#c23400]" aria-hidden /> {error}
            </p>
          )}
          <p role="status" className="sr-only">{busy ? "Checking your site. This can take up to a minute." : status === "success" ? "Your result is ready." : ""}</p>
        </div>

        {status === "success" && result ? (
          showForm ? (
            <AuditLeadPanel onClose={() => setShowForm(false)} domain={result.domain} scores={result.scores} findings={result.findings} findingsTotal={result.findingsTotal} />
          ) : (
            <ResultCard data={result} onGetFixes={() => setShowForm(true)} />
          )
        ) : (
          <WaitingCard busy={busy} />
        )}
      </div>
    </section>
  );
}
