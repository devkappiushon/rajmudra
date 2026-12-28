import { Boxes, ServerCog, UserCheck } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { RevealHeading } from "@/components/anim/reveal-heading";

const props = [
  {
    icon: Boxes,
    title: "Replace fragmented workflows",
    body: "Run bookings, payments, events, and communities from one connected system without juggling tools.",
    accent: "var(--desi-orange)",
  },
  {
    icon: UserCheck,
    title: "Own your customer relationships",
    body: "Keep your users, revenue, and audience under your control instead of platform dependency.",
    accent: "var(--desi-magenta)",
  },
  {
    icon: ServerCog,
    title: "Build on infrastructure you control",
    body: "Own your operational systems and keep your business stable without recurring platform lock-ins.",
    accent: "var(--desi-teal)",
  },
];

export function ValueProps() {
  return (
    <section className="relative overflow-hidden py-12 md:py-16">
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <RevealHeading as="h2" className="font-display text-3xl font-extrabold md:text-4xl">
            Built with ownership-first systems for modern businesses
          </RevealHeading>
        </div>

        <Reveal stagger className="mt-8 grid gap-6 md:grid-cols-3">
          {props.map((p) => (
            <div
              key={p.title}
              className="rounded-[22px] border border-border bg-card p-7"
            >

              <div className="relative flex items-center gap-4">
                <span
                  className="grid size-14 shrink-0 place-items-center rounded-2xl text-white"
                  style={{ background: p.accent }}
                >
                  <p.icon className="size-7" strokeWidth={1.6} />
                </span>
                <h3 className="font-display text-xl font-extrabold leading-tight">{p.title}</h3>
              </div>
              <p className="relative mt-4 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
