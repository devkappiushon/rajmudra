import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { SceneArt, type Scene } from "@/components/kit/label";
import { Heading, ProductLabels, Sections } from "@/components/kit/sections";
import { Hero } from "@/components/home/hero";
import { homeFaq } from "@/lib/home-faq";
import { faqLd, homeLd, localBusinessLd } from "@/lib/jsonld";
import { social } from "@/lib/metadata";
import { catalog } from "@/lib/pages/catalog";
import { infrastructureLinks, mediaLinks, type SiteLink } from "@/lib/site-links";
import { site } from "@/lib/site";

const TITLE = "Rajmudra: AI-First Digital Infrastructure and Multimedia Agency";
const DESC = "Rajmudra builds AI agents, software and websites that run your business, with a multimedia agency for video, branding and ads. Based in Nagpur, India.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: site.url },
  ...social({ path: "/", title: TITLE, description: DESC }),
};

const wrap = "mx-auto w-full max-w-6xl px-6";

function Door({ scene, name, line, body, links, href, cta, className, foot }: { scene: Scene; name: string; line: string; body: string; links: SiteLink[]; href: string; cta: string; className: string; foot: string }) {
  return (
    <div className={`k-square flex flex-col ${className}`}>
      <div className="px-6 pt-10 md:px-12 md:pt-14">
        <SceneArt scene={scene} className="h-44 w-auto md:h-60" />
      </div>
      <div className="k-square flex flex-1 flex-col border-t-[3px] border-[#0f1111] px-6 pb-10 pt-8 md:px-12 md:pb-14">
        <h2 className="k-h1 k-h1-sm">{name}</h2>
        <p className="mt-4 text-xl font-semibold">{line}</p>
        <p className="mt-3 max-w-lg leading-relaxed opacity-85">{body}</p>
        <ul className={`mt-8 border-t-2 ${foot}`}>
          {links.map((l) => (
            <li key={l.href} className={`border-b ${foot}`}>
              <Link href={l.href} className="group flex items-center justify-between gap-4 py-3.5 font-semibold">{l.label}<ArrowUpRight className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden /></Link>
            </li>
          ))}
        </ul>
        <Link href={href} className="btn group mt-9 inline-flex items-center gap-2 self-start rounded-lg bg-[#fffdf7] px-6 py-3.5 font-semibold text-[#0f1111]">{cta}<ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden /></Link>
      </div>
    </div>
  );
}

const night = [
  { t: "11:04 pm", h: "A customer writes on WhatsApp", b: "“Do you do kitchens in Wardha? What would it cost?”" },
  { t: "11:04 pm", h: "The agent answers", b: "It confirms the area, asks two questions, shares your price range and offers visit slots." },
  { t: "11:07 pm", h: "The lead is filed", b: "Name, need, budget and chat go into your sheet or CRM." },
  { t: "9:00 am", h: "Your team takes over", b: "Sales opens a complete lead with a visit slot already picked." },
];

export default function Home() {
  return (
    <div className="overflow-x-clip">
      <JsonLd data={homeLd()} />
      <JsonLd data={localBusinessLd()} />
      <JsonLd data={faqLd(homeFaq.items)} />

      <Hero />

      <section id="sides" aria-label="Our two sides" className="grid border-y-[3px] border-[#0f1111] md:grid-cols-2">
        <Door scene="computer" name="Infrastructure" line="The systems that do the work." body="We find the jobs your team repeats every day and build software and AI to carry them, along with the website or store customers meet first." links={infrastructureLinks} href="/infrastructure" cta="Go to Infrastructure" className="bg-[#231a5b] text-[#fffdf7] md:border-r-[3px] md:border-[#0f1111]" foot="border-white/25" />
        <Door scene="projector" name="Media" line="The work that gets noticed." body="A multimedia agency for films, design, animation, social media and ads, planned with the people who build the page your campaign leads to." links={mediaLinks} href="/multimedia-agency" cta="Go to Media" className="border-t-[3px] border-[#0f1111] bg-[#fe5100] text-[#0f1111] md:border-t-0" foot="border-[#0f1111]/30" />
      </section>

      <section>
        <div className={`${wrap} py-16 md:py-24`}>
          <Heading title="We run what we build." intro="These are our own products, designed and built by the same team that will work on yours. Running them taught us what breaks at 2 am and what it costs to keep going." />
          <ProductLabels items={catalog} className="mt-10" />
          <p className="mt-8"><Link href="/solutions" className="k-link font-semibold">See what each product does</Link></p>
        </div>
      </section>

      <section className="border-y-[3px] border-[#0f1111] bg-[#ffb703] text-[#0f1111]">
        <div className={`${wrap} py-16 md:py-24`}>
          <div className="grid gap-6 md:grid-cols-[1.2fr_0.8fr] md:items-end">
            <h2 className="k-h2">What AI-first looks like on an ordinary night</h2>
            <p className="leading-relaxed">An example for a home interiors firm. The agent follows rules you set, and a person approves anything that commits you.</p>
          </div>
          <ol className="mt-10 grid border-[3px] border-[#0f1111] bg-[#fffdf7] md:grid-cols-4">
            {night.map((n, i) => (
              <li key={n.h} className={`p-6 ${i ? "border-t-[3px] border-[#0f1111] md:border-l-[3px] md:border-t-0" : ""}`}>
                <p className="font-bold text-brand-text">{n.t}</p><h3 className="k-h3 mt-3">{n.h}</h3><p className="mt-2.5 leading-relaxed text-foreground/75">{n.b}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8"><Link href="/ai-automation-agency-in-nagpur" className="font-semibold underline decoration-2 underline-offset-[5px]">How we build AI agents</Link></p>
        </div>
      </section>

      <Sections items={[
        { kind: "work", title: "Work you can open and check", intro: "These sites are live. Visit them, use them on your phone and judge for yourself.", slugs: ["eureka-coworking", "rising-sun-electric", "alpha-adventures", "edulocus", "linestory-studio", "wecos"] },
        { kind: "rows", title: "Who we build for", items: [
          { title: "Startups and mid-size firms", href: "/custom-software-ai-apps", body: "You've outgrown spreadsheets and five disconnected tools. We build the product or the internal system, and stay to run it if you want." },
          { title: "Institutions and associations", href: "/products/the-parliament", body: "Schools, alumni bodies and member organisations that need directories, fees, events and records in one place that they own." },
          { title: "Local businesses in Nagpur", href: "/website-design-company-in-nagpur", body: "Clinics, shops, restaurants and studios that want to be found on Google, look trustworthy and answer every enquiry." },
        ] },
        { kind: "price", title: "Where prices start", intro: "A fixed written quote comes before any work.", items: [
          { name: "Websites and stores", from: "₹25,000", includes: ["Design, build and launch", "Easy editing", "Search basics done properly"] },
          { name: "Software and AI", from: "₹1.5 lakh", includes: ["Scope and working prototype", "Build, testing and launch", "Code and data in your name"] },
          { name: "Monthly work", from: "₹20,000", unit: "a month", includes: ["SEO, social, content or ads", "A plain monthly report", "Ad spend is separate"] },
        ], note: "Films, brand identity and animation are quoted after a short call." },
        { kind: "faq", title: homeFaq.title, items: homeFaq.items },
        { kind: "cta", title: "Tell us what your team does by hand.", body: "Send one paragraph. We'll reply within one business day with what we'd build first and roughly what it costs.", primary: { label: "Start a project", href: "/contact" }, secondary: { label: "WhatsApp us", href: `https://wa.me/${site.contact.whatsappDigits}` } },
      ]} />
    </div>
  );
}
