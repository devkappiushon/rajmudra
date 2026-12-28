import { KitPage } from "@/components/kit/page";
import type { PageContent, Section } from "@/components/kit/types";
import { CaseStudyBeforeAfter } from "@/components/case-studies/before-after";
import { studyGround, studyPicture } from "@/components/case-studies/case-study-card";
import type { CaseStudy, CaseStudySection } from "@/lib/case-studies";
import { productCaseStudies } from "@/lib/case-studies-products";
import { publicAssetsExist } from "@/lib/public-assets";
import { realCaseStudies, servicesFor } from "@/lib/services";
import { infrastructureLinks, mediaLinks } from "@/lib/site-links";

const isProduct = (cs: CaseStudy) => productCaseStudies.includes(cs);

function toSection(s: CaseStudySection): Section[] {
  if (s.comparison) {
    if (!publicAssetsExist([s.comparison.before.src, s.comparison.after.src])) return [];
    return [{ kind: "custom", node: (
      <section className="bg-[var(--desi-cream)]">
        <div className="mx-auto w-full max-w-6xl px-6 py-16 md:py-24">
          <h2 className="k-h2">{s.title}</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">{s.body}</p>
          <CaseStudyBeforeAfter comparison={s.comparison} />
        </div>
      </section>
    ) }];
  }
  if (s.table) return [{ kind: "rows", title: s.title, intro: s.body || undefined, items: s.table.rows.map((r) => ({ title: r.key, body: r.value })) }];
  return [{ kind: "answer", q: s.title, a: s.body, points: s.bullets }];
}

/** Turns a case study into a kit page. */
export function studyPage(cs: CaseStudy): PageContent {
  const { hero, sections, closing } = cs.content;
  const own = isProduct(cs);
  const external = cs.liveUrl?.startsWith("http");
  const cta = { label: closing?.ctaLabel ?? "Contact us", href: closing?.ctaHref ?? "/contact" };
  const services = servicesFor(cs);
  const links = [...infrastructureLinks, ...mediaLinks]
    .filter((l) => services.some((s) => s.href === l.href))
    .map((l) => ({ label: l.label, href: l.href, note: l.note ?? "" }));
  const related = realCaseStudies.filter((c) => c.slug !== cs.slug && isProduct(c) === own);
  // Start from the next study in the list, so every study gets linked and not only the first three.
  const at = realCaseStudies.filter((c) => isProduct(c) === own).findIndex((c) => c.slug === cs.slug);
  const next = [...related.slice(at), ...related.slice(0, at)].slice(0, 3);

  const phone = `/work/phone/${cs.slug}.jpg`;
  const pic = studyPicture(cs);

  return {
    path: cs.href,
    name: cs.name,
    parent: { name: "Work", path: "/case-studies" },
    updated: "2026-12-28",
    meta: { title: `${cs.name}: ${cs.tagline}`, description: cs.metaDescription ?? cs.summary },
    hero: {
      kicker: cs.name,
      title: hero.title,
      lead: cs.summary,
      primary: cs.liveUrl ? { label: external ? "Open the live site" : "See the product", href: cs.liveUrl } : cta,
      secondary: cs.liveUrl ? { label: own ? "Book a demo" : "Start a project", href: cta.href } : { label: "All our work", href: "/case-studies" },
      pic: "src" in pic && publicAssetsExist([phone]) ? { ...pic, phone } : pic,
      ground: studyGround(cs),
      facts: [
        { k: own ? "Status" : "Type", v: hero.badge ?? cs.category },
        ...(cs.meta?.services?.length ? [{ k: own ? "Our part" : "What we did", v: cs.meta.services.join(", ") }] : []),
      ],
    },
    sections: [
      ...sections.flatMap(toSection),
      { kind: "work", title: own ? "More of our own products" : "More client work", slugs: next.map((c) => c.slug) },
      { kind: "links", title: "The services behind it", items: [...links, { label: "Pricing", href: "/pricing", note: "What each kind of project starts from" }, ...(own ? [{ label: "All ten products", href: "/solutions", note: "What we've built for ourselves" }] : [])] },
      { kind: "cta", title: closing?.title ?? "Have something similar in mind?", body: closing?.body ?? "", primary: cta, secondary: { label: "WhatsApp us", href: "https://wa.me/917904109359" } },
    ],
  };
}

export function CaseStudyDetail({ cs }: { cs: CaseStudy }) {
  return <KitPage page={studyPage(cs)} />;
}
