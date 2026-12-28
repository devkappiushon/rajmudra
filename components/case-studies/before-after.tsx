"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeftRight } from "lucide-react";
import type { CaseStudyComparison } from "@/lib/case-studies";

// Drag-to-compare screenshots. The handle is an invisible range input over the
// frame, so it works by keyboard and touch. pan-y keeps the page scrollable.
export function CaseStudyBeforeAfter({ comparison: c }: { comparison: CaseStudyComparison }) {
  const [pos, setPos] = useState(50);
  const tag = "absolute top-3 z-20 rounded-md bg-[#0f1111] px-3 py-1 text-sm font-semibold text-[#fffdf7]";
  return (
    <figure className="mt-10">
      <div className="relative w-full select-none overflow-hidden rounded-xl border-[3px] border-[#0f1111] bg-card focus-within:outline-3 focus-within:outline-offset-4 focus-within:outline-[#fe5100]" style={{ aspectRatio: c.aspect ?? "16/10" }}>
        <Image src={c.after.src} alt={c.after.alt} fill sizes="(min-width: 1152px) 1104px, 100vw" className="object-cover object-top" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Image src={c.before.src} alt={c.before.alt} fill sizes="(min-width: 1152px) 1104px, 100vw" className="object-cover object-top" />
        </div>
        <div className="pointer-events-none absolute inset-y-0 z-20 w-[3px] -translate-x-1/2 bg-[#0f1111]" style={{ left: `${pos}%` }} aria-hidden>
          <span className="absolute left-1/2 top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[3px] border-[#0f1111] bg-[#fe5100] text-[#0f1111]"><ArrowLeftRight className="size-4" /></span>
        </div>
        <span className={`${tag} left-3`}>{c.beforeLabel ?? "Before"}</span>
        <span className={`${tag} right-3`}>{c.afterLabel ?? "After"}</span>
        <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(Number(e.target.value))} aria-label="Compare the old and new website"
          className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0" style={{ touchAction: "pan-y" }} />
      </div>
      <figcaption className="mt-3 text-sm text-muted-foreground">{c.caption ?? "Drag the handle to compare"}</figcaption>
    </figure>
  );
}
