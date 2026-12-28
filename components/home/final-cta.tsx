import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { RevealHeading } from "@/components/anim/reveal-heading";
import { InPageAnchor } from "@/components/shared/in-page-anchor";

// Full-bleed indigo closing banner. The rays come from .desi-indigo-panel.
export function FinalCta() {
  return (
    <section className="relative isolate overflow-hidden text-white">
      <div className="desi-indigo-panel relative px-6 py-24 md:py-28">
        <div className="relative z-10 mx-auto max-w-2xl text-center">
          <div>
            <RevealHeading
              as="h2"
              className="font-display text-3xl font-extrabold tracking-tight text-white md:text-4xl"
            >
              One connected ecosystem for modern business operations
            </RevealHeading>
            <p className="mt-4 text-white/85">
              Replace fragmented subscriptions with focused systems for bookings,
              payments, events, communities, and customer workflows, all working
              together so your business runs with more control, clarity, and
              ownership.
            </p>
            <InPageAnchor
              href="#ecosystem"
              className="btn group mt-9 inline-flex items-center gap-2 rounded-lg bg-white px-7 py-3.5 text-sm font-bold text-[var(--desi-indigo)] shadow-[0_18px_40px_-16px_rgba(0,0,0,0.6)] hover:bg-[var(--desi-cream)]"
            >
              Explore the Ecosystem
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </InPageAnchor>
          </div>
        </div>
      </div>

    </section>
  );
}
