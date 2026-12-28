import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { RevealHeading } from "@/components/anim/reveal-heading";

// Full-bleed indigo closing banner. The rays come from .desi-indigo-panel.
export function AboutCta() {
  return (
    <section className="relative isolate overflow-hidden text-white">

      <div className="desi-indigo-panel relative px-6 py-20 md:py-24">

        <div className="relative z-10 mx-auto max-w-2xl text-center">
          <div>
            <RevealHeading as="h2" className="text-3xl font-extrabold leading-[1.1] tracking-tight text-white md:text-4xl">
              Have an idea? Let&apos;s build
              <br />
              <span className="text-[var(--desi-marigold)]">something great.</span>
            </RevealHeading>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
              Whether you need a new website, a better digital experience, or a
              clear direction for your next project, we&apos;d love to hear what
              you&apos;re working on.
            </p>
            <div className="mt-9 flex flex-col items-center gap-5">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-lg bg-white px-7 py-3.5 text-sm font-bold text-[var(--desi-indigo)] transition-colors duration-300 hover:bg-[var(--desi-cream)]"
              >
                Start a Project
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/contact"
                className="text-xs font-semibold uppercase tracking-[0.18em] text-white/55 underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                Tell us about your project
              </Link>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
