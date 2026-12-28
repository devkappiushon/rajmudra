import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Plus } from "lucide-react";
import { Label, SceneArt, type Ground } from "@/components/kit/label";
import type { Cta, PageContent, Pic, Section } from "@/components/kit/types";
import { CaseStudyCard } from "@/components/case-studies/case-study-card";
import { LeadForm } from "@/components/shared/lead-form";
import { InPageAnchor } from "@/components/shared/in-page-anchor";
import { Reveal } from "@/components/reveal";
import { caseStudies } from "@/lib/case-studies";
import { catalog } from "@/lib/pages/catalog";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const wrap = "mx-auto w-full max-w-6xl px-6";
const pad = "py-16 md:py-24";

const TILE: Record<Ground, string> = {
  orange: "bg-[#fe5100] text-[#0f1111]", marigold: "bg-[#ffb703] text-[#0f1111]", teal: "bg-[#0b7a6e] text-[#fffdf7]",
  magenta: "bg-[#c90c69] text-[#fffdf7]", indigo: "bg-[#231a5b] text-[#fffdf7]", cream: "bg-[#fffdf7] text-[#0f1111]", sky: "bg-[#bfe0dc] text-[#0f1111]",
};
const ORDER: Ground[] = ["marigold", "teal", "orange", "indigo", "sky", "magenta"];

export function Button({ cta, kind = "primary", className }: { cta: Cta; kind?: "primary" | "ghost" | "light"; className?: string }) {
  const cls = cn(
    "btn inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3.5 text-[15px] font-semibold",
    kind === "primary" && "bg-[#fe5100] text-[#0f1111]",
    kind === "ghost" && "border-2 border-current",
    kind === "light" && "bg-[#fffdf7] text-[#0f1111]",
    className,
  );
  const inner = <>{cta.label}{kind !== "ghost" && <ArrowRight className="size-4" aria-hidden />}</>;
  if (cta.href.startsWith("#")) return <InPageAnchor href={cta.href} className={cls}>{inner}</InPageAnchor>;
  if (/^https?:|^mailto:|^tel:/.test(cta.href)) return <a href={cta.href} className={cls} {...(cta.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{inner}</a>;
  return <Link href={cta.href} className={cls}>{inner}</Link>;
}

export function Picture({ pic, className, priority }: { pic: Pic; className?: string; priority?: boolean }) {
  if ("scene" in pic) return <Label {...pic} className={cn("h-auto w-full", className)} />;
  return (
    <Image src={pic.src} alt={pic.alt} width={pic.width} height={pic.height} priority={priority} sizes="(max-width: 768px) 100vw, 560px"
      className={cn("h-auto w-full rounded-xl border-[3px] border-[#0f1111] bg-card object-cover", className)} />
  );
}

export function Heading({ title, intro, className }: { title: string; intro?: string; className?: string }) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <h2 className="k-h2">{title}</h2>
      {intro && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">{intro}</p>}
    </div>
  );
}

export function Hero({ page }: { page: PageContent }) {
  const h = page.hero;
  const scene = "scene" in h.pic;
  return (
    <section className="border-b-[3px] border-[#0f1111] bg-[var(--desi-cream)]">
      <div className={cn(wrap, "grid items-center gap-10 py-12 md:gap-14 md:py-16", scene ? "lg:grid-cols-[1.35fr_0.65fr]" : "lg:grid-cols-[1.05fr_0.95fr]")}>
        <div>
          {page.parent && (
            <nav aria-label="Breadcrumb" className="mb-5 text-sm text-muted-foreground">
              <Link href={page.parent.path} className="hover:text-foreground hover:underline">{page.parent.name}</Link>
              <span aria-hidden className="px-2">/</span><span aria-current="page">{page.name}</span>
            </nav>
          )}
          {h.kicker && <p className="mb-3 font-semibold text-brand-text">{h.kicker}</p>}
          <h1 className="k-h1 k-h1-sm">{h.title}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/75 md:text-xl">{h.lead}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button cta={h.primary} />
            {h.secondary && <Button cta={h.secondary} kind="ghost" />}
          </div>
          {h.facts && (
            <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t-2 border-[#0f1111] pt-5">
              {h.facts.map((f) => (
                <div key={f.k}><dt className="text-sm text-muted-foreground">{f.k}</dt><dd className="font-semibold">{f.v}</dd></div>
              ))}
            </dl>
          )}
        </div>
        <Picture pic={h.pic} priority className={scene ? "mx-auto max-w-[300px] lg:max-w-none" : undefined} />
      </div>
    </section>
  );
}

function Block({ s, alt }: { s: Section; alt: boolean }) {
  const ground = alt ? "bg-[var(--desi-cream)]" : "";
  switch (s.kind) {
    case "answer":
      return (
        <section className={ground}>
          <div className={cn(wrap, pad, "grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-14")}>
            <h2 className="k-h2">{s.q}</h2>
            <div>
              <p className="text-xl leading-relaxed md:text-2xl md:leading-relaxed">{s.a}</p>
              {s.points && <Ticks items={s.points} className="mt-7 sm:grid-cols-2" />}
            </div>
          </div>
        </section>
      );
    case "tiles":
      return (
        <section className={ground}>
          <div className={cn(wrap, pad)}>
            <Heading title={s.title} intro={s.intro} />
            <Reveal stagger className={cn("mt-10 grid gap-4 sm:grid-cols-2", s.items.length % 3 === 0 && "lg:grid-cols-3", s.items.length === 4 && "lg:grid-cols-4")}>
              {s.items.map((it, i) => {
                const cls = cn("group flex h-full flex-col overflow-hidden rounded-xl border-[3px] border-[#0f1111]", TILE[it.ground ?? ORDER[i % ORDER.length]]);
                const inner = (
                  <>
                    {it.scene && <div className="border-b-[3px] border-[#0f1111] px-6 pt-5"><SceneArt scene={it.scene} className="mx-auto h-36 w-auto" /></div>}
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="k-h3 flex items-start justify-between gap-3">{it.title}{it.href && <ArrowUpRight className="mt-1 size-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />}</h3>
                      <p className="mt-2.5 text-[15px] leading-relaxed">{it.body}</p>
                    </div>
                  </>
                );
                return it.href ? <Link key={it.title} href={it.href} className={cls}>{inner}</Link> : <div key={it.title} className={cls}>{inner}</div>;
              })}
            </Reveal>
          </div>
        </section>
      );
    case "rows":
      return (
        <section className={ground}>
          <div className={cn(wrap, pad)}>
            <Heading title={s.title} intro={s.intro} />
            <div className="mt-10 border-t-[3px] border-[#0f1111]">
              {s.items.map((it) => (
                <div key={it.title} className="grid gap-3 border-b-2 border-[#0f1111]/15 py-7 md:grid-cols-[0.85fr_1.15fr] md:gap-12">
                  <h3 className="k-h3">{it.href ? <Link href={it.href} className="k-link">{it.title}</Link> : it.title}</h3>
                  <div>
                    <p className="leading-relaxed text-foreground/80">{it.body}</p>
                    {it.list && <Ticks items={it.list} className="mt-4 sm:grid-cols-2" />}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    case "steps":
      return (
        <section className="bg-[#0f1111] text-[#fffdf7]">
          <div className={cn(wrap, pad)}>
            <h2 className="k-h2 max-w-3xl">{s.title}</h2>
            {s.intro && <p className="mt-4 max-w-2xl text-lg text-white/70">{s.intro}</p>}
            <ol className={cn("mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2", s.items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4")}>
              {s.items.map((it, i) => (
                <li key={it.title} className="border-t-[3px] border-[#ffb703] pt-5">
                  <p className="flex items-baseline justify-between"><span className="k-h2 text-[#ffb703]">{i + 1}</span>{it.time && <span className="text-sm text-white/60">{it.time}</span>}</p>
                  <h3 className="k-h3 mt-3">{it.title}</h3>
                  <p className="mt-2 leading-relaxed text-white/75">{it.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      );
    case "split":
      return (
        <section className={s.dark ? "bg-[#231a5b] text-[#fffdf7]" : ground}>
          <div className={cn(wrap, pad, "grid items-center gap-10 md:grid-cols-2 md:gap-16")}>
            <div className={cn(s.flip && "md:order-2")}>
              <h2 className="k-h2">{s.title}</h2>
              {s.body.map((b) => <p key={b} className={cn("mt-5 text-lg leading-relaxed", s.dark ? "text-white/80" : "text-foreground/75")}>{b}</p>)}
              {s.list && <Ticks items={s.list} className="mt-6" />}
              {s.cta && <div className="mt-8"><Button cta={s.cta} kind={s.dark ? "light" : "primary"} /></div>}
            </div>
            <Picture pic={s.pic} className={"scene" in s.pic ? "mx-auto max-w-[340px]" : undefined} />
          </div>
        </section>
      );
    case "table":
      return (
        <section className={ground}>
          <div className={cn(wrap, pad)}>
            <Heading title={s.title} intro={s.intro} />
            <p className="mt-8 text-sm text-muted-foreground md:hidden">Swipe the table sideways to see every column.</p>
            <div className="mt-3 overflow-x-auto rounded-xl border-[3px] md:mt-10  border-[#0f1111] bg-card" tabIndex={0} role="region" aria-label={s.title}>
              <table className="w-full min-w-[560px] border-collapse text-left text-[15px]">
                <thead className="bg-[#0f1111] text-[#fffdf7]"><tr>{s.head.map((h) => <th key={h} scope="col" className="px-5 py-4 font-semibold">{h}</th>)}</tr></thead>
                <tbody>{s.rows.map((r) => (
                  <tr key={r[0]} className="border-t border-border align-top">{r.map((c, i) => i === 0 ? <th key={i} scope="row" className="px-5 py-4 font-semibold">{c}</th> : <td key={i} className="px-5 py-4 text-foreground/80">{c}</td>)}</tr>
                ))}</tbody>
              </table>
            </div>
            {s.note && <p className="mt-4 text-sm text-muted-foreground">{s.note}</p>}
          </div>
        </section>
      );
    case "price":
      return (
        <section className={ground}>
          <div className={cn(wrap, pad)}>
            <Heading title={s.title} intro={s.intro} />
            <div className={cn("mt-10 grid gap-4", s.items.length > 1 && "md:grid-cols-2", s.items.length === 3 && "lg:grid-cols-3")}>
              {s.items.map((it) => (
                <div key={it.name} className={cn("rounded-xl border-[3px] border-[#0f1111] bg-card p-7", s.items.length === 1 ? "grid gap-x-12 md:grid-cols-[0.8fr_1.2fr] md:p-10" : "flex flex-col")}>
                  <div><h3 className="k-h3">{it.name}</h3>
                  <p className="mt-4"><span className="text-sm text-muted-foreground">from</span> <span className="k-h2">{it.from}</span>{it.unit && <span className="text-muted-foreground"> {it.unit}</span>}</p></div>
                  <Ticks items={it.includes} className={s.items.length === 1 ? "mt-6 sm:grid-cols-2 md:mt-1" : "mt-6"} />
                  {it.note && <p className="mt-5 text-sm text-muted-foreground">{it.note}</p>}
                </div>
              ))}
            </div>
            {s.note && <p className="mt-5 text-sm text-muted-foreground">{s.note}</p>}
          </div>
        </section>
      );
    case "work": {
      const list = s.slugs.map((x) => caseStudies.find((c) => c.slug === x && !c.placeholder)).filter((c) => c !== undefined);
      if (!list.length) return null;
      return (
        <section className={ground}>
          <div className={cn(wrap, pad)}>
            <Heading title={s.title} intro={s.intro} />
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{list.map((c) => <CaseStudyCard key={c.slug} cs={c} />)}</div>
            <p className="mt-8"><Link href="/case-studies" className="k-link font-semibold">See all our work</Link></p>
          </div>
        </section>
      );
    }
    case "products": {
      const list = s.slugs.map((x) => catalog.find((c) => c.slug === x)).filter((c) => c !== undefined);
      return (
        <section className={ground}>
          <div className={cn(wrap, pad)}>
            <Heading title={s.title} intro={s.intro} />
            <ProductLabels items={list} className="mt-10" />
          </div>
        </section>
      );
    }
    case "faq":
      return (
        <section className={ground}>
          <div className={cn(wrap, pad, "grid gap-10 md:grid-cols-[0.7fr_1.3fr] md:gap-14")}>
            <h2 className="k-h2">{s.title}</h2>
            <div className="border-t-[3px] border-[#0f1111]">
              {s.items.map((f, i) => (
                <details key={f.q} className="k-faq border-b-2 border-[#0f1111]/15" open={i === 0}>
                  <summary className="flex items-start justify-between gap-5 py-5"><h3 className="text-lg font-bold leading-snug">{f.q}</h3><Plus className="k-plus mt-0.5 size-6 shrink-0 text-brand-text transition-transform" aria-hidden /></summary>
                  <p className="pb-6 pr-10 leading-relaxed text-foreground/80">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      );
    case "links":
      return (
        <section className={ground}>
          <div className={cn(wrap, pad)}>
            <h2 className="k-h2">{s.title}</h2>
            <ul className="mt-8 grid gap-x-10 border-t-[3px] border-[#0f1111] md:grid-cols-2">
              {s.items.map((l) => (
                <li key={l.href} className="border-b-2 border-[#0f1111]/15">
                  <Link href={l.href} className="group flex items-center justify-between gap-4 py-5"><span><span className="block text-lg font-bold group-hover:text-brand-text">{l.label}</span><span className="text-sm text-muted-foreground">{l.note}</span></span><ArrowUpRight className="size-5 shrink-0" aria-hidden /></Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      );
    case "cta":
      return (
        <section className="border-t-[3px] border-[#0f1111] bg-[#fe5100] text-[#0f1111]">
          <div className={cn(wrap, "grid items-end gap-8 py-16 md:grid-cols-[1.4fr_0.6fr] md:py-20")}>
            <div><h2 className="k-h1 k-h1-sm">{s.title}</h2><p className="mt-5 max-w-xl text-lg leading-relaxed">{s.body}</p></div>
            <div className="flex flex-col gap-3 md:items-stretch"><Button cta={s.primary} kind="primary" className="bg-[#0f1111] text-[#fffdf7]" />{s.secondary && <Button cta={s.secondary} kind="ghost" />}</div>
          </div>
        </section>
      );
    case "form":
      return (
        <LeadForm heading={s.heading} blurb={s.blurb} serviceOptions={s.services} source={s.source} idPrefix="lead" submitLabel="Send enquiry"
          successHeading="Thank you. We have your enquiry." successBody="A person on our team will read it and reply within one business day."
          infoRows={[{ k: "Email", v: site.contact.email }, { k: "Phone", v: site.contact.phone }, { k: "Response", v: site.contact.responseTime }, { k: "Based in", v: "Nagpur, India" }]} />
      );
    case "custom":
      return <>{s.node}</>;
  }
}

export function Ticks({ items, className }: { items: string[]; className?: string }) {
  return <ul className={cn("grid gap-x-8 gap-y-2.5", className)}>{items.map((x) => <li key={x} className="flex gap-3"><Check className="mt-1 size-4 shrink-0 text-[#fe5100]" strokeWidth={3} aria-hidden /><span>{x}</span></li>)}</ul>;
}

/** Our products as a set of matchbox labels. */
export function ProductLabels({ items, className }: { items: typeof catalog; className?: string }) {
  return (
    <ul className={cn("grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5", className)}>
      {items.map((p) => (
        <li key={p.slug}>
          <Link href={p.href} className="group block">
            <Label scene={p.scene} name={p.name} ground={p.ground} left="Rajmudra" right={p.live ? "In use" : ""} className="h-auto w-full transition-transform duration-200 group-hover:-translate-y-1" title={`${p.name}: ${p.line}`} />
            <span className="mt-3 block text-sm leading-snug text-muted-foreground group-hover:text-foreground">{p.line}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Sections({ items }: { items: Section[] }) {
  return <>{items.map((s, i) => s.id ? <div key={i} id={s.id}><Block s={s} alt={i % 2 === 1} /></div> : <Block key={i} s={s} alt={i % 2 === 1} />)}</>;
}
