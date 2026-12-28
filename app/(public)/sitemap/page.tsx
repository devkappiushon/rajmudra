import Link from "next/link";
import { KitPage, pageMetadata } from "@/components/kit/page";
import type { PageContent, Section } from "@/components/kit/types";
import { programPath, programs } from "@/lib/academy";
import { getAllPosts } from "@/lib/blog";
import { jobs } from "@/lib/jobs";
import { realCaseStudies } from "@/lib/services";
import { footerRows, type SiteLinkGroup } from "@/lib/site-links";

const base: PageContent = {
  path: "/sitemap",
  name: "Sitemap",
  meta: {
    title: "Sitemap: Every Page on the Rajmudra Website",
    description: "Every page on rajmudramedia.com in one list: infrastructure and media services, products, case studies, Academy programs, open roles, blog posts and legal.",
  },
  hero: {
    title: "Every page, in one list",
    lead: "If the menu didn't have it, it's here.",
    primary: { label: "Ask us instead", href: "/contact" },
    secondary: { label: "Go to the homepage", href: "/" },
    pic: { scene: "map", name: "Sitemap", ground: "teal" },
  },
  sections: [],
};

export const metadata = pageMetadata(base);
export const revalidate = 3600;

const wrap = "mx-auto w-full max-w-6xl px-6 py-16 md:py-20";
const list = (links: SiteLinkGroup["links"]) => links.map((l) => <li key={l.href}><Link href={l.href} className="inline-block py-1.5 hover:text-brand-text hover:underline hover:underline-offset-4">{l.label}</Link></li>);

// Human sitemap. Footer groups first, then the lists that change often.
// /sitemap.xml is the machine version.
export default async function SitemapPage() {
  const posts = await getAllPosts();
  const groups: SiteLinkGroup[] = [
    ...footerRows.flat(),
    { title: "Work", href: "/case-studies", links: realCaseStudies.map((c) => ({ label: c.name, href: c.href })) },
    { title: "Academy programs", href: "/academy/programs", links: programs.map((p) => ({ label: p.title, href: programPath(p) })) },
    { title: "Open roles", href: "/careers", links: jobs.map((j) => ({ label: j.title, href: `/careers/${j.slug}` })) },
  ].filter((g) => g.links.length > 0);

  const sections: Section[] = [
    { kind: "custom", node: (
      <section>
        <div className={`${wrap} columns-1 gap-10 sm:columns-2 lg:columns-3`}>
          {groups.map((g) => (
            <div key={g.title} className="mb-10 break-inside-avoid border-t-[3px] border-[#0f1111] pt-4">
              <h2 className="k-h3">{g.href ? <Link href={g.href} className="k-link">{g.title}</Link> : g.title}</h2>
              <ul className="mt-3">{list(g.links)}</ul>
            </div>
          ))}
        </div>
      </section>
    ) },
  ];
  if (posts.length > 0) sections.push({ kind: "custom", node: (
    <section className="bg-[var(--desi-cream)]">
      <div className={wrap}>
        <h2 className="k-h2"><Link href="/blog" className="k-link">Blog posts</Link></h2>
        <ul className="mt-6 grid gap-x-10 border-t-[3px] border-[#0f1111] pt-4 md:grid-cols-2">{list(posts.map((p) => ({ label: p.title, href: `/blog/${p.slug}` })))}</ul>
      </div>
    </section>
  ) });

  return <KitPage page={{ ...base, sections }} />;
}
