"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import Link from "next/link";
import { AlertCircle, ArrowRight, Loader2 } from "lucide-react";
import { SEVERITY, ScoreTiles, card, inkButton, urlInput, type Scores } from "@/components/seo/audit-tool";
import { cn } from "@/lib/utils";

type Finding = { title: string; severity: string; category: string };
type Result = { domain: string | null; url: string | null; pageCount: number | null; scores: Scores; findings: Finding[]; findingsTotal: number };
type Status = "idle" | "loading" | "success" | "error";

function grade(v: number | null): string {
  if (v === null) return "–";
  if (v >= 85) return "A";
  if (v >= 70) return "B";
  if (v >= 55) return "C";
  if (v >= 40) return "D";
  return "F";
}

// General reasons by category. The exact fix is never sent to the browser here
// (the API call asks for a redacted result), so the page must not promise it.
function whyItHurts(category: string): string {
  const c = category.toLowerCase();
  if (c.includes("ai") || c.includes("aeo")) return "This can make it harder for ChatGPT, Gemini and similar tools to read your site or be sure who you are.";
  if (c.includes("perf") || c.includes("speed") || c.includes("tech")) return "This can slow the page down or get in a search engine's way.";
  if (c.includes("content")) return "The words on the page may not match what your customers search for.";
  if (c.includes("local")) return "This affects how you show up for people searching nearby.";
  if (c.includes("link") || c.includes("author")) return "Search engines have less evidence that other people trust your site.";
  return "This can affect how your site shows up in Google and AI search.";
}

export function SeoReportClient() {
  // null until the query string has been read on the client (the page is static).
  const [site, setSite] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");

  const run = useCallback(async (target: string) => {
    setStatus("loading");
    setError("");
    try {
      const res = await fetch(`/api/seo-audit?full=1&redacted=1&url=${encodeURIComponent(target)}`);
      const data = await res.json();
      if (!res.ok) { setStatus("error"); setError(data?.error ?? "We couldn't run this report."); return; }
      setResult(data);
      setStatus("success");
    } catch {
      setStatus("error");
      setError("Network error, please try again.");
    }
  }, []);

  // Read ?site= from the URL on the client and run once. Reading window here
  // (instead of useSearchParams) keeps this a plain client component and avoids
  // the Suspense/prerender edge cases that were leaving the audit unstarted.
  // The ref guard stops StrictMode's double mount firing two concurrent audits.
  const ran = useRef(false);
  useEffect(() => {
    if (ran.current) return;
    ran.current = true;
    const s = new URLSearchParams(window.location.search).get("site")?.trim() ?? "";
    setSite(s);
    if (!s) return;
    run(s);
    // A shared or emailed link opens at the report, not at the page heading.
    document.getElementById("report")?.scrollIntoView();
  }, [run]);

  const domain = result?.domain || site || "";
  const rest = result ? Math.max(result.findingsTotal - result.findings.length, 0) : 0;
  const today = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

  return (
    <section id="report" className="scroll-mt-20 border-b-[3px] border-[#0f1111] bg-[#bfe0dc] text-[#0f1111]">
      <div className="mx-auto w-full max-w-4xl px-6 py-14 md:py-20">
        {/* A plain GET form: it reloads the page as /seo-report?site=..., which is also the link to share. */}
        <form method="get" action="/seo-report">
          <label htmlFor="report-site" className="k-h3 mb-3 block">{site ? "Check another website" : "Which website should we check?"}</label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input id="report-site" name="site" type="text" inputMode="url" required autoCapitalize="none" autoComplete="url" spellCheck={false} placeholder="yourbusiness.com" className={cn(urlInput, "flex-1")} />
            <button type="submit" className={cn(inkButton, "shrink-0")}>Make my report <ArrowRight className="size-4" aria-hidden /></button>
          </div>
        </form>

        {status === "loading" && (
          <div className={cn(card, "mt-10")}>
            <h2 className="break-words rounded-none bg-[#0f1111] px-5 py-4 text-xl font-bold text-[#fffdf7] sm:px-7">{domain}</h2>
            <ScoreTiles busy />
            <p role="status" className="flex items-center gap-3 p-5 sm:p-7"><Loader2 className="size-5 shrink-0 animate-spin" aria-hidden /> We&apos;re opening the site&apos;s pages one by one. This can take up to a minute.</p>
          </div>
        )}

        {status === "error" && (
          <div role="alert" className={cn(card, "mt-10 p-6 sm:p-7")}>
            <p className="flex items-start gap-2.5 text-lg font-semibold"><AlertCircle className="mt-1 size-5 shrink-0 text-[#c23400]" aria-hidden /> {error}</p>
            <button type="button" onClick={() => site && run(site)} className={cn(inkButton, "mt-5")}>Try again</button>
          </div>
        )}

        {status === "success" && result && (
          <div className={cn(card, "mt-10")}>
            <div className="flex items-center justify-between gap-5 rounded-none bg-[#0f1111] px-5 py-5 text-[#fffdf7] sm:px-7">
              <div className="min-w-0">
                <h2 className="k-h3 break-words sm:text-3xl">{domain}</h2>
                <p className="mt-2 text-sm text-white/70">{today}{result.pageCount ? `, ${result.pageCount} page${result.pageCount === 1 ? "" : "s"} read` : ""}</p>
              </div>
              <p className="shrink-0 rounded-lg bg-[#ffb703] px-4 py-2 text-center text-[#0f1111]"><span className="block text-sm font-bold">Grade</span><span className="k-h2 block">{grade(result.scores.overall)}</span></p>
            </div>
            <ScoreTiles scores={result.scores} />
            <div className="p-5 sm:p-7">
              <h3 className="k-h3">{result.findingsTotal === 0 ? "No problems found" : `${result.findingsTotal} thing${result.findingsTotal === 1 ? "" : "s"} to fix`}</h3>
              <ol className="mt-4 border-t-[3px] border-[#0f1111]">
                {result.findings.map((f, i) => (
                  <li key={i} className="grid gap-1 border-b-2 border-[#0f1111]/15 py-5 sm:grid-cols-[1fr_auto] sm:gap-x-6">
                    <h4 className="text-lg font-bold leading-snug">{f.title}</h4>
                    <span className="font-bold text-[#c23400]">{SEVERITY[f.severity] ?? f.severity}</span>
                    {/* One reason per category, so the same sentence doesn't repeat down the list. */}
                    {result.findings.findIndex((x) => x.category === f.category) === i && <p className="text-foreground/80 sm:col-span-2">{whyItHurts(f.category ?? "")}</p>}
                  </li>
                ))}
              </ol>
              {rest > 0 && <p className="mt-5 leading-relaxed">The scan found <strong>{rest} more</strong>. We&apos;ll go through the list with you and say which ones are worth your time.</p>}
              <Link href="/seo-company-in-nagpur#contact" className={cn(inkButton, "mt-6")}>Ask us what to fix first <ArrowRight className="size-4" aria-hidden /></Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
