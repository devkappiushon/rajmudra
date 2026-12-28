import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Plus } from "lucide-react";
import { Label, SceneArt, type Ground, type Scene } from "@/components/kit/label";
import type { Cta, Family, PageContent, Pic, Section } from "@/components/kit/types";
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

export function familyOf(p: PageContent): Family {
  if (p.family) return p.family;
  if (p.parent?.path === "/infrastructure") return "infra";
  if (p.parent?.path === "/multimedia-agency") return "media";
  if (p.parent?.path === "/solutions") return "product";
  return "company";
}

/** Every page opens in colour: its drawing stands on the drawing's own colour, a screenshot sits in a window. */
function lookOf({ hero: h }: PageContent) {
  return h.look ?? ("scene" in h.pic ? "band" : "screen");
}

function HeroWords({ page, big, center }: { page: PageContent; big?: boolean; center?: boolean }) {
  const h = page.hero;
  const onColour = lookOf(page) !== "split";
  return (
    <div className={cn(center && "mx-auto max-w-4xl text-center")}>
      {page.parent && (
        <nav aria-label="Breadcrumb" className={cn("mb-5 text-sm", onColour ? "opacity-80" : "text-muted-foreground")}>
          <Link href={page.parent.path} className="hover:underline">{page.parent.name}</Link>
          <span aria-hidden className="px-2">/</span><span aria-current="page">{page.name}</span>
        </nav>
      )}
      {h.kicker && <p className={cn("mb-3 font-semibold", !onColour && "text-brand-text")}>{h.kicker}</p>}
      <h1 className={cn("k-h1", !big && "k-h1-sm")}>{h.title}</h1>
      <p className={cn("mt-6 max-w-xl text-lg leading-relaxed md:text-xl", onColour ? "opacity-90" : "text-foreground/75", center && "mx-auto max-w-2xl")}>{h.lead}</p>
      <div className={cn("mt-8 flex flex-col gap-3 sm:flex-row", center && "sm:justify-center")}>
        <Button cta={h.primary} className={onColour ? "bg-[#0f1111] text-[#fffdf7]" : undefined} />
        {h.secondary && <Button cta={h.secondary} kind="ghost" />}
      </div>
    </div>
  );
}

function Facts({ items, className }: { items: { k: string; v: string }[]; className?: string }) {
  return <dl className={cn("flex flex-wrap gap-x-10 gap-y-4", className)}>{items.map((f) => <div key={f.k}><dt className="text-sm opacity-70">{f.k}</dt><dd className="font-semibold">{f.v}</dd></div>)}</dl>;
}

function FactBar({ items }: { items?: { k: string; v: string }[] }) {
  return items ? <div className="border-b-[3px] border-[#0f1111] bg-[#fffdf7]"><Facts items={items} className={cn(wrap, "py-5")} /></div> : null;
}

/** One frame of film: a drawing between two rows of sprocket holes. */
function Frame({ scene, ground }: { scene: Scene; ground: Ground }) {
  const holes = <div aria-hidden className="flex justify-between px-1.5 py-1.5">{[0, 1, 2, 3, 4, 5].map((i) => <span key={i} className="h-2.5 w-4 rounded-[3px] bg-[#fbf4e6]" />)}</div>;
  return <div className="w-56 shrink-0 bg-[#0f1111] md:w-auto md:flex-1">{holes}<div className={cn("k-square mx-1 px-4 pt-4", TILE[ground])}><SceneArt scene={scene} className="w-full" /></div>{holes}</div>;
}

export function Hero({ page }: { page: PageContent }) {
  const h = page.hero;
  const scene = "scene" in h.pic ? h.pic.scene : undefined;
  const look = lookOf(page);
  const ground = h.ground ?? ("ground" in h.pic ? h.pic.ground : undefined) ?? ORDER[page.path.length % ORDER.length];
  if (look === "band" && scene) {
    return (
      <>
        <section className={cn("overflow-hidden border-b-[3px] border-[#0f1111]", TILE[ground])}>
          <div className={cn(wrap, "grid items-end gap-6 pt-12 md:pt-16 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10")}>
            <div className="pb-4 lg:self-center lg:pb-16"><HeroWords page={page} /></div>
            <SceneArt scene={scene} className="mx-auto w-full max-w-[340px] md:max-w-[440px] lg:max-w-none lg:scale-110 lg:origin-bottom" />
          </div>
        </section>
        <FactBar items={h.facts} />
      </>
    );
  }
  if (h.look === "reel" && h.frames) {
    return (
      <>
        <section className={cn("overflow-hidden border-b-[3px] border-[#0f1111]", TILE[h.ground ?? "orange"])}>
          <div className={cn(wrap, "py-12 md:py-16")}><HeroWords page={page} center /></div>
          <div className="flex gap-1 overflow-x-auto bg-[#0f1111] pb-0 [scrollbar-width:none] md:overflow-visible">{h.frames.map((f, i) => <Frame key={i} {...f} />)}</div>
        </section>
        <FactBar items={h.facts} />
      </>
    );
  }
  if (look === "screen" && !scene) {
    return (
      <>
        <section className={cn("overflow-hidden border-b-[3px] border-[#0f1111]", TILE[ground])}>
          <div className={cn(wrap, "pt-12 md:pt-16")}>
            <HeroWords page={page} center />
            <div className="relative mt-12">
              <div className="k-square max-h-[230px] overflow-hidden rounded-t-xl border-[3px] border-b-0 border-[#0f1111] bg-[#0f1111] sm:max-h-[360px] md:max-h-[500px]">
                <div aria-hidden className="flex gap-1.5 px-3 py-2.5">{["#fe5100", "#ffb703", "#0e9384"].map((c) => <span key={c} className="size-2.5 rounded-full" style={{ background: c }} />)}</div>
                {"src" in h.pic && <Image src={h.pic.src} alt={h.pic.alt} width={h.pic.width} height={h.pic.height} priority sizes="(max-width: 1152px) 100vw, 1104px" className="h-auto w-full" />}
              </div>
              {"src" in h.pic && h.pic.phone && (
                <div className="k-square absolute bottom-0 right-3 w-[27%] max-w-[230px] rounded-t-2xl border-[3px] border-b-0 border-[#0f1111] bg-[#0f1111] p-1 pb-0 outline-2 outline-[#fffdf7] md:right-10 md:rounded-t-[1.75rem] md:p-2 md:pb-0">
                  <Image src={h.pic.phone} alt="The same page on a phone" width={560} height={896} sizes="(max-width: 768px) 27vw, 230px" className="h-auto w-full rounded-t-xl md:rounded-t-[1.25rem]" />
                </div>
              )}
            </div>
          </div>
        </section>
        <FactBar items={h.facts} />
      </>
    );
  }
  return (
    <section className="border-b-[3px] border-[#0f1111] bg-[var(--desi-cream)]">
      <div className={cn(wrap, "grid items-center gap-10 py-12 md:gap-14 md:py-16", scene ? "lg:grid-cols-[1.35fr_0.65fr]" : "lg:grid-cols-[1.05fr_0.95fr]")}>
        <div>
          <HeroWords page={page} />
          {h.facts && <Facts items={h.facts} className="mt-10 border-t-2 border-[#0f1111] pt-5" />}
        </div>
        <Picture pic={h.pic} priority className={scene ? "mx-auto max-w-[300px] lg:max-w-none" : undefined} />
      </div>
    </section>
  );
}

function Block({ s, alt, fam }: { s: Section; alt: boolean; fam: Family }) {
  const ground = alt ? "bg-[var(--desi-cream)]" : "";
  switch (s.kind) {
    case "answer":
      if (fam === "media") return (
        <section className="bg-[#0f1111] text-[#fffdf7]">
          <div className={cn(wrap, "py-16 text-center md:py-24")}>
            <h2 className="text-lg font-semibold text-[#ffb703]">{s.q}</h2>
            <p className="mx-auto mt-6 max-w-4xl text-xl font-medium leading-relaxed md:text-[1.75rem] md:leading-[1.5]">{s.a}</p>
            {s.points && <Ticks items={s.points} className="mx-auto mt-9 max-w-3xl text-left sm:grid-cols-2" />}
          </div>
        </section>
      );
      if (fam === "infra") return (
        <section className={ground}>
          <div className={cn(wrap, pad)}>
            <div className="overflow-hidden rounded-xl border-[3px] border-[#0f1111] bg-[#fffdf7]">
              <div className="k-square flex items-center gap-4 border-b-[3px] border-[#0f1111] bg-[#231a5b] px-6 py-5 text-[#fffdf7] md:px-10">
                <span aria-hidden className="flex shrink-0 gap-2">{["#fe5100", "#ffb703", "#bfe0dc"].map((c) => <span key={c} className="size-3 rounded-full" style={{ background: c }} />)}</span>
                <h2 className="k-h3">{s.q}</h2>
              </div>
              <div className="px-6 py-8 md:px-10 md:py-11">
                <p className="max-w-4xl text-lg leading-relaxed md:text-[1.4rem] md:leading-relaxed">{s.a}</p>
                {s.points && <Ticks items={s.points} className="mt-7 border-t-2 border-[#0f1111]/15 pt-6 sm:grid-cols-2" />}
              </div>
            </div>
          </div>
        </section>
      );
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
      if (fam === "media") return (
        <section className={ground}>
          <div className={cn(wrap, pad)}>
            <Heading title={s.title} intro={s.intro} />
            <div className="mt-10 grid gap-x-10 gap-y-11 md:grid-cols-2">
              {s.items.map((it, i) => (
                <div key={it.title} className="border-t-[10px] pt-5" style={{ borderColor: ["#fe5100", "#c90c69", "#0b7a6e", "#ffb703"][i % 4] }}>
                  <h3 className="k-h3">{it.href ? <Link href={it.href} className="k-link">{it.title}</Link> : it.title}</h3>
                  <p className="mt-3 leading-relaxed text-foreground/80">{it.body}</p>
                  {it.list && <Ticks items={it.list} className="mt-4" />}
                </div>
              ))}
            </div>
          </div>
        </section>
      );
      if (fam === "product") return (
        <section className={ground}>
          <div className={cn(wrap, pad)}>
            <Heading title={s.title} intro={s.intro} />
            <div className="mt-10 grid overflow-hidden rounded-xl border-[3px] border-[#0f1111] bg-[#0f1111] md:grid-cols-2 md:gap-x-[3px]">
              {s.items.map((it, i) => (
                <div key={it.title} className={cn("k-square bg-[#fffdf7] p-6 md:p-8", i > 0 && "mt-[3px]", i === 1 && "md:mt-0", i === s.items.length - 1 && i % 2 === 0 && "md:col-span-2")}>
                  <h3 className="k-h3">{it.href ? <Link href={it.href} className="k-link">{it.title}</Link> : it.title}</h3>
                  <p className="mt-2.5 leading-relaxed text-foreground/80">{it.body}</p>
                  {it.list && <Ticks items={it.list} className="mt-4" />}
                </div>
              ))}
            </div>
          </div>
        </section>
      );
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
      if (fam === "infra") return (
        <section className="border-y-[3px] border-[#0f1111] bg-[#bfe0dc] text-[#0f1111]">
          <div className={cn(wrap, pad)}>
            <h2 className="k-h2 max-w-3xl">{s.title}</h2>
            {s.intro && <p className="mt-4 max-w-2xl text-lg">{s.intro}</p>}
            <ol className={cn("relative mt-12 grid gap-9 before:absolute before:bottom-6 before:left-[25px] before:top-6 before:w-[4px] before:bg-[#0f1111] lg:gap-8 lg:before:bottom-auto lg:before:left-0 lg:before:right-0 lg:before:top-[25px] lg:before:h-[4px] lg:before:w-auto", s.items.length === 3 ? "lg:grid-cols-3" : s.items.length >= 5 ? "lg:grid-cols-5" : "lg:grid-cols-4")}>
              {s.items.map((it, i) => (
                <li key={it.title} className="relative grid grid-cols-[54px_1fr] gap-5 lg:block">
                  <span className="grid size-[54px] place-items-center rounded-lg border-[3px] border-[#0f1111] bg-[#ffb703] text-xl font-extrabold">{i + 1}</span>
                  <div><h3 className="k-h3 lg:mt-5">{it.title}</h3>{it.time && <p className="mt-1 text-sm font-semibold">{it.time}</p>}<p className="mt-2 leading-relaxed">{it.body}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      );
      if (fam === "media") return (
        <section className="border-y-[3px] border-[#0f1111] bg-[#ffb703] text-[#0f1111]">
          <div className={cn(wrap, pad)}>
            <h2 className="k-h2 max-w-3xl">{s.title}</h2>
            {s.intro && <p className="mt-4 max-w-2xl text-lg">{s.intro}</p>}
            <ol className={cn("mt-10 grid gap-5 sm:grid-cols-2", s.items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4")}>
              {s.items.map((it, i) => (
                <li key={it.title} className="flex flex-col bg-[#0f1111] px-1.5">
                  {[0, 1].map((r) => <span key={r} aria-hidden className={cn("flex justify-between px-1 py-2", r && "order-last")}>{[0, 1, 2, 3, 4, 5].map((h) => <span key={h} className="h-2.5 w-4 rounded-[3px] bg-[#ffb703]" />)}</span>)}
                  <div className="k-square flex-1 bg-[#fffdf7] p-5"><p className="flex items-baseline justify-between"><span className="k-h2 text-[#fe5100]">{i + 1}</span>{it.time && <span className="text-sm text-muted-foreground">{it.time}</span>}</p><h3 className="k-h3 mt-2">{it.title}</h3><p className="mt-2 text-[15px] leading-relaxed text-foreground/80">{it.body}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      );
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
        <LeadForm tint={fam === "media" ? "bg-[#fe5100]" : fam === "product" ? "bg-[#ffb703]" : undefined} heading={s.heading} blurb={s.blurb} serviceOptions={s.services} source={s.source} idPrefix="lead" submitLabel="Send enquiry"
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

export function Sections({ items, family = "company" }: { items: Section[]; family?: Family }) {
  return <>{items.map((s, i) => <div key={i} id={s.id} className={i % 2 ? "bg-[var(--desi-cream)]" : "bg-[#fffdf7]"}><Block s={s} alt={i % 2 === 1} fam={family} /></div>)}</>;
}
