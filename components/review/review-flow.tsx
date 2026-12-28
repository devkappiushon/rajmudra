"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { analytics, EVENTS } from "@/lib/analytics";

// Pick a service, read a few questions, write the review on Google yourself.
// Google forbids asking for specific wording, a star rating or only happy
// customers, so nothing here suggests text, a score or a condition.

const SERVICES = [
  {
    id: "website",
    label: "Website or online store",
    prompts: ["What did you need the site to do, and what was wrong before?", "How were the design and the changes handled?", "What was it like in the weeks after it went live?", "What could we have done better?"],
  },
  {
    id: "software",
    label: "Software or AI",
    prompts: ["What job did you want off your team's hands?", "How clearly did we explain what we were building?", "What is different in the working day now, if anything?", "What could we have done better?"],
  },
  {
    id: "seo-ads",
    label: "SEO, social media or ads",
    prompts: ["What did you hire us for, and for how long?", "Were the reports easy to understand?", "What did you notice change, or not change?", "What could we have done better?"],
  },
  {
    id: "media",
    label: "Video, brand or animation",
    prompts: ["What did we make for you, and where did you use it?", "How close was the result to what you had in mind?", "How did the shoot or the revisions go?", "What could we have done better?"],
  },
  {
    id: "product",
    label: "One of your products",
    prompts: ["Which product do you use, and what for?", "How easy was it to get started?", "What happened when you needed help?", "What's missing?"],
  },
];

export function ReviewFlow({ googleUrl }: { googleUrl: string }) {
  const [id, setId] = useState<string | null>(null);
  const service = SERVICES.find((s) => s.id === id);

  useEffect(() => {
    analytics.track(EVENTS.REVIEW_PAGE_VIEWED);
  }, []);

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col px-6 py-8 md:py-12">
      <Link href="/" className="k-h3 w-fit">Rajmudra</Link>

      <div className="flex-1 pt-12 md:pt-16">
        {!service ? (
          <>
            <h1 className="k-h1 k-h1-sm">What did we do for you?</h1>
            <p className="mt-5 text-lg leading-relaxed text-foreground/75">Pick one. We&apos;ll show you four questions that make a review easier to write. The words are up to you.</p>
            <ul className="mt-8 border-t-[3px] border-[#0f1111]">
              {SERVICES.map((s) => (
                <li key={s.id} className="border-b-[3px] border-[#0f1111]">
                  <button type="button" onClick={() => { setId(s.id); window.scrollTo(0, 0); }} className="group flex w-full items-center justify-between gap-4 px-2 py-5 text-left text-lg font-bold transition-colors hover:bg-[#ffb703]">
                    {s.label}
                    <ArrowRight className="size-5 shrink-0" aria-hidden />
                  </button>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <>
            <button type="button" onClick={() => setId(null)} className="mb-6 inline-flex items-center gap-2 py-1 text-sm font-semibold hover:underline">
              <ArrowLeft className="size-4" aria-hidden /> Pick something else
            </button>
            <h1 className="k-h1 k-h1-sm">Answer any of these, in your own words</h1>
            <p className="mt-4 font-semibold text-foreground/75">{service.label}</p>
            <ol className="mt-8 grid gap-3">
              {service.prompts.map((p, i) => (
                <li key={p} className="flex gap-4 rounded-xl border-[3px] border-[#0f1111] bg-card p-5">
                  <span className="k-h3 text-brand-text" aria-hidden>{i + 1}</span>
                  <span className="pt-0.5 text-lg leading-snug">{p}</span>
                </li>
              ))}
            </ol>
            <p className="mt-6 leading-relaxed text-foreground/75">Two or three sentences is plenty. Give the rating you think is fair, and say what went wrong if something did.</p>
            <a
              href={googleUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => analytics.track(EVENTS.REVIEW_GOOGLE_CLICKED, { service: service.id })}
              className="btn mt-7 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#fe5100] px-6 py-4 text-base font-semibold text-[#0f1111]"
            >
              Write your review on Google <ArrowUpRight className="size-4" aria-hidden />
            </a>
            <p className="mt-3 text-center text-sm text-muted-foreground">Opens in a new tab, so these questions stay here.</p>
          </>
        )}
      </div>
    </div>
  );
}
