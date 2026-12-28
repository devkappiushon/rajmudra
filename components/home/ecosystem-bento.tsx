import Link from "next/link";
import { ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react";
import {
  Code,
  FileText,
  MagnifyingGlass,
  PenNib,
  ShareNetwork,
} from "@phosphor-icons/react/dist/ssr";
import type { Icon } from "@phosphor-icons/react";
import { caseStudies, type CaseStudy } from "@/lib/case-studies";
import { CaseStudyCard } from "@/components/case-studies/case-study-card";
import { Reveal } from "@/components/reveal";
import { RevealHeading } from "@/components/anim/reveal-heading";

// Homepage "ecosystem" bento: the five services we sell, as mixed-size tiles.
// Colour comes from solid tiles, one per service; no borders or ornament.

type Service = {
  name: string;
  tagline: string;
  href: string;
  icon: Icon;
  accent: string;
  points?: string[];
  /** dark text, for tiles too bright for white */
  ink?: boolean;
};

const services: Service[] = [
  {
    name: "Website Development",
    tagline: "Fast, clean builds that ship on time.",
    href: "/web-development-company-in-nagpur",
    icon: Code,
    accent: "#fe5100",
    points: ["Websites & landing pages", "Web apps & dashboards", "API & integrations"],
  },
  {
    name: "Website Design",
    tagline: "Interfaces built to convert, not just impress.",
    href: "/website-design-company-in-nagpur",
    icon: PenNib,
    accent: "#c90c69",
  },
  {
    name: "Social Media Marketing",
    tagline: "Content that stops the scroll.",
    href: "/social-media-marketing-company-in-nagpur",
    icon: ShareNetwork,
    accent: "#231a5b",
  },
  {
    name: "Search Engine Optimization",
    tagline: "Rank higher. Get found. Get leads.",
    href: "/seo-company-in-nagpur",
    icon: MagnifyingGlass,
    accent: "#0b7a6e",
  },
  {
    name: "Digital Marketing",
    tagline: "Ad spend that pays back.",
    href: "/digital-marketing-company-in-nagpur",
    icon: FileText,
    accent: "#fe5100",
    ink: true,
  },
];

const anchor = services[0];
const rest = services.slice(1);

const PROOF_SLUGS = ["meeticulous", "alluminaty", "eureka-coworking"];
const proof = PROOF_SLUGS.map((slug) => caseStudies.find((cs) => cs.slug === slug)).filter(
  (cs): cs is CaseStudy => Boolean(cs),
);

function ServiceTile({ service }: { service: Service }) {
  const { icon: Icon, accent, name, tagline, href, ink } = service;
  return (
    <Link
      href={href}
      style={{ backgroundColor: accent, color: ink ? "var(--desi-ink)" : "#fff" }}
      className="group flex flex-col justify-between rounded-[18px] p-5 transition-transform hover:-translate-y-0.5"
    >
      <span className="grid size-11 place-items-center rounded-xl bg-white/15">
        <Icon className="size-5" />
      </span>
      <div className="mt-6">
        <p className="flex items-center gap-1 font-bold">
          {name}
          <ArrowUpRight className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </p>
        <p className="mt-0.5 text-sm">{tagline}</p>
      </div>
    </Link>
  );
}

export function EcosystemBento() {
  const { icon: Icon, accent, href, name, tagline, points } = anchor;

  return (
    <section id="ecosystem" className="relative overflow-hidden py-12 md:py-16">
      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal>
          <RevealHeading as="h2" className="font-display max-w-2xl text-3xl font-extrabold tracking-tight md:text-4xl">
            One connected system. Every service, one team.
          </RevealHeading>
        </Reveal>

        <Reveal stagger className="mt-8 grid auto-rows-[minmax(150px,auto)] grid-cols-2 gap-4 md:grid-cols-4">
          {/* stat — festive orange poster tile */}
          <div
            className="col-span-2 flex flex-col justify-between rounded-[18px] bg-[var(--desi-marigold)] p-5 text-ink md:col-span-1"
          >
            <p className="relative font-display text-4xl font-black tracking-tight">10+</p>
            <p className="relative text-sm font-semibold">Products designed, built &amp; shipped</p>
          </div>

          {/* ownership — deep festive panel with a block-print design, wide */}
          <div
            className="relative col-span-2 flex flex-col justify-between overflow-hidden rounded-[18px] bg-ink p-7 text-white md:col-span-3"
          >
            <ShieldCheck className="relative size-6 text-[var(--desi-marigold)]" />
            <div className="relative mt-6">
              <p className="font-display text-xl font-extrabold">You own the whole stack.</p>
              <p className="mt-1.5 max-w-md text-sm text-white/75">
                Your code, your data, your infrastructure, no platform commissions, no SaaS rent, no lock-in.
              </p>
            </div>
          </div>

          {/* anchor service, 2x2 */}
          <Link
            href={href}
            className="group relative col-span-2 row-span-2 flex flex-col justify-between overflow-hidden rounded-[18px] border border-border bg-card p-7 transition-transform hover:-translate-y-0.5"
          >
            <span className="relative grid size-12 place-items-center rounded-2xl" style={{ backgroundColor: `${accent}1f`, color: accent }}>
              <Icon className="size-6" />
            </span>
            <div className="relative mt-6 space-y-2.5">
              {points?.map((p) => (
                <div key={p} className="flex items-center gap-3 rounded-xl border border-border bg-secondary/50 px-3 py-2.5">
                  <span className="size-5 shrink-0 rounded-md" style={{ backgroundColor: `${accent}26` }} />
                  <span className="text-sm font-medium text-foreground/80">{p}</span>
                </div>
              ))}
            </div>
            <div className="relative mt-6">
              <p className="flex items-center gap-1 text-xl font-extrabold text-foreground">
                {name}
                <ArrowUpRight className="size-5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </p>
              <p className="mt-1 max-w-sm text-sm text-muted-foreground">{tagline}</p>
            </div>
          </Link>

          {rest.slice(0, 4).map((s) => (
            <ServiceTile key={s.name} service={s} />
          ))}
        </Reveal>

        {/* Case studies — same cards and grid as /case-studies, three of them. */}
        <Reveal className="mt-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <RevealHeading
                as="h2"
                className="font-display max-w-2xl text-3xl font-black tracking-tight md:text-4xl"
              >
                Work we designed, built and shipped
              </RevealHeading>
              <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
                The challenges, decisions and results behind real builds by Rajmudra.
              </p>
            </div>
            <Link
              href="/case-studies"
              className="group inline-flex items-center gap-1.5 text-sm font-bold text-foreground"
            >
              All case studies
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {proof.map((cs) => (
            <Reveal key={cs.slug} className="h-full">
              <CaseStudyCard cs={cs} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
