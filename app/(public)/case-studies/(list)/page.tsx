import type { ReactNode } from "react";
import { CaseStudyCard } from "@/components/case-studies/case-study-card";
import { JsonLd } from "@/components/json-ld";
import { KitPage, pageMetadata } from "@/components/kit/page";
import { Heading } from "@/components/kit/sections";
import type { PageContent } from "@/components/kit/types";
import { caseStudies, type CaseStudy } from "@/lib/case-studies";
import { clientSiteCaseStudies } from "@/lib/case-studies-clients";
import { productCaseStudies } from "@/lib/case-studies-products";
import { itemListLd } from "@/lib/jsonld";

const grid = (id: string, title: string, intro: string, list: CaseStudy[], ground = ""): { kind: "custom"; node: ReactNode } => ({
  kind: "custom",
  node: (
    <section id={id} className={`scroll-mt-20 ${ground}`}>
      <div className="mx-auto w-full max-w-6xl px-6 py-16 md:py-24">
        <Heading title={title} intro={intro} />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{list.map((cs) => <CaseStudyCard key={cs.slug} cs={cs} />)}</div>
      </div>
    </section>
  ),
});

const founder = clientSiteCaseStudies.filter((c) => c.slug === "shubham-datarkar");
const clients = clientSiteCaseStudies.filter((c) => !founder.includes(c));

const page: PageContent = {
  path: "/case-studies",
  name: "Work",
  updated: "2026-12-28",
  meta: {
    title: "Case Studies: Websites, Stores and Software We Built",
    description: "Case studies from Rajmudra in Nagpur: client websites, online stores and our own software. Most link to the live site, so you can check the work yourself.",
  },
  hero: {
    title: "Don't take our word for it. Open the sites.",
    lead: "Websites and stores for clients in Nagpur, Mumbai and beyond, and software we built for ourselves. Each case study tells you what to look for once you're there.",
    primary: { label: "See client work", href: "#clients" },
    secondary: { label: "See our own products", href: "#own" },
    pic: { scene: "signboard", name: "Our work", ground: "marigold" },
  },
  sections: [
    grid("clients", "Client work", "An NGO, a coffee brand founded in 1910, two architects and a trekking company, among others.", clients),
    grid("own", "What we built for ourselves", "Our own products teach us what breaks after launch. These studies are about the decisions behind them.", [...productCaseStudies, ...founder], "bg-[var(--desi-cream)]"),
    {
      kind: "faq",
      title: "About these case studies",
      items: [
        { q: "Why don't you publish results like \"200% more traffic\"?", a: "Because you couldn't check them. Those figures sit in our clients' private accounts. On this page we stick to what anyone can open and see. On a call, we'll explain how we would measure results for you." },
        { q: "Can I speak to one of your clients?", a: "Ask us, and we'll check with a client whose project is close to yours. We don't hand out anyone's number without their permission." },
        { q: "Do your clients own their websites?", a: "Yes. The code, the domain, the content and the accounts belong to the client. If they want to move to another team, they can." },
        { q: "What does a website like these cost?", a: "Websites and stores start from ₹25,000, and custom software from ₹1.5 lakh. You get a fixed quote before work starts." },
      ],
    },
    { kind: "cta", title: "Yours could be the next one here", body: "Tell us what you do and send your current site if you have one. We reply within one business day.", primary: { label: "Start a project", href: "/contact" }, secondary: { label: "See pricing", href: "/pricing" } },
  ],
};

export const metadata = pageMetadata(page);

export default function CaseStudiesPage() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", ...itemListLd(caseStudies.map((c) => ({ name: c.name, path: c.href }))) }} />
      <KitPage page={page} />
    </>
  );
}
