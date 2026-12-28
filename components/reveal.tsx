"use client";

import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { skipEntrance, useIsClientMount } from "@/components/anim/entrance";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Small rise on scroll. It never hides the block, so a fast scroll can't show an empty section. Wrap any block. `stagger` animates direct children instead.
// Skipped under reduced motion, and for blocks already painted above the fold
// on a hard load (see components/anim/entrance.ts).
export function Reveal({
  children,
  className,
  stagger,
  y = 16,
  delay = 0,
  "data-ghost": dataGhost,
}: {
  children: ReactNode;
  className?: string;
  stagger?: boolean;
  y?: number;
  delay?: number;
  "data-ghost"?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const clientMount = useIsClientMount();

  useGSAP(
    () => {
      if (skipEntrance(ref.current!, clientMount)) return;
      const targets = stagger
        ? (gsap.utils.toArray(ref.current!.children) as HTMLElement[])
        : [ref.current!];
      gsap.from(targets, {
        y,
        duration: 0.45,
        delay,
        ease: "power3.out",
        stagger: stagger ? 0.05 : 0,
        scrollTrigger: { trigger: ref.current, start: "top 100%", once: true },
      });
    },
    // Revert on every update so StrictMode's double-effect in dev can never
    // leave blocks stuck at opacity 0 (which showed as "empty" sections).
    { scope: ref, revertOnUpdate: true },
  );

  // Re-measure after full load so late layout changes never leave a trigger
  // un-fired (which also produced blank sections).
  useGSAP(
    () => {
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh);
      return () => window.removeEventListener("load", refresh);
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className} data-ghost={dataGhost}>
      {children}
    </div>
  );
}
