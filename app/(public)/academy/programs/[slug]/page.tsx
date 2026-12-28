import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { KitPage, pageMetadata } from "@/components/kit/page";
import type { PageContent } from "@/components/kit/types";
import type { Ground, Scene } from "@/components/kit/label";
import { ACADEMY_OPENS, getProgram, programPath, programs, relatedPrograms, type Program } from "@/lib/academy";
import { register } from "../../_register";

// Every program is a static page; anything else 404s instead of rendering.
export const dynamicParams = false;

export function generateStaticParams() {
  return programs.map((p) => ({ slug: p.slug }));
}

const LOOK: Record<string, { scene: Scene; ground: Ground; name: string; title: string; metaTitle: string; description: string }> = {
  seo: { scene: "lighthouse", ground: "indigo", name: "SEO", title: "Learn SEO on websites that need it", metaTitle: "SEO Course for Beginners, Online with Assignments", description: "An online SEO course for beginners from Rajmudra Academy. Audit a real website, plan keywords and rewrite pages over about 8 weeks. Opens 1 March 2027." },
  "content-social-media-marketing": { scene: "calendar", ground: "teal", name: "Content", title: "Learn to plan content people finish reading", metaTitle: "Content and Social Media Marketing Course Online", description: "An online content and social media marketing course for beginners. Research an audience, write posts and plan a full month of them. Opens 1 March 2027." },
  "ai-for-digital-marketing": { scene: "chip", ground: "sky", name: "AI", title: "Use AI for marketing, and catch its mistakes", metaTitle: "AI for Digital Marketing Course, Online for Beginners", description: "An online course in AI for digital marketing. Write better prompts, check every claim and build one working process in about 6 weeks. Opens 1 March 2027." },
  "performance-marketing": { scene: "loudspeaker", ground: "magenta", name: "Paid ads", title: "Learn paid ads before you spend real money", metaTitle: "Performance Marketing Course: Meta and Google Ads", description: "A planned performance marketing course from Rajmudra Academy covering Meta Ads, Google Ads and tracking. Read the draft plan and ask to be notified." },
  "analytics-growth-marketing": { scene: "chart", ground: "marigold", name: "Analytics", title: "Find out what marketing really did", metaTitle: "Marketing Analytics Course: GA4, Funnels and Testing", description: "A planned marketing analytics course from Rajmudra Academy covering GA4, funnels and fair experiments. Read the draft plan and ask to be notified." },
};

function programPage(p: Program): PageContent {
  const look = LOOK[p.slug] ?? { scene: "school" as Scene, ground: "sky" as Ground, name: p.shortTitle, title: p.title, metaTitle: p.title, description: p.summary };
  const later = p.status === "upcoming";
  return {
    path: programPath(p),
    name: p.shortTitle,
    parent: { name: "Programs", path: "/academy/programs" },
    updated: "2026-12-28",
    meta: { title: look.metaTitle, description: look.description },
    hero: {
      kicker: p.title,
      title: look.title,
      lead: p.summary,
      primary: { label: later ? "Notify me" : "Register interest", href: "#register" },
      secondary: { label: "Compare programs", href: "/academy/programs" },
      pic: { scene: look.scene, name: look.name, ground: look.ground, right: later ? "Later" : "1 March" },
      facts: later
        ? [{ k: "Status", v: "Coming later" }, { k: "Level", v: p.level }]
        : [{ k: "Opens", v: ACADEMY_OPENS }, { k: "Length", v: p.duration }, { k: "Each week", v: p.effort }, { k: "Level", v: p.level }],
    },
    sections: [
      { kind: "answer", q: later ? "What will it cover?" : "What is this program about?", a: p.description[0], points: p.skills },
      { kind: "rows", title: `${p.modules.length} modules, in order`, items: p.modules.map((m) => ({ title: m.title, body: m.summary, list: m.topics })) },
      p.assignments.length > 1
        ? { kind: "tiles", title: "Work you'll hand in", intro: "These are sample exercises. None of this is client work.", items: p.assignments.map((a) => ({ title: a.title, body: a.brief })) }
        : { kind: "rows", title: "Work you'll hand in", intro: "A sample exercise. This isn't client work.", items: p.assignments.map((a) => ({ title: a.title, body: a.brief, list: [a.deliverable] })) },
      { kind: "split", title: "Is it for you?", body: [`Before you start: ${p.prerequisites.map((x) => x.charAt(0).toLowerCase() + x.slice(1)).join("; ")}.`, "We wrote it for:"], list: p.audience, pic: { scene: "school", name: "Academy", ground: "marigold", right: later ? "Later" : "1 March" }, flip: true },
      {
        kind: "faq",
        title: "Before you register",
        items: [
          ...p.faqs,
          { q: `What does the ${p.shortTitle} program cost?`, a: p.pricing },
          { q: "How is it taught?", a: p.format },
          { q: "Will I get a certificate?", a: `Yes, a Rajmudra Academy certificate when you complete the program. We also help you prepare for online certifications from ${new Intl.ListFormat("en-IN", { type: "conjunction" }).format(p.certPlatforms)}. Those are issued by the platforms themselves.` },
        ],
      },
      register(p),
      { kind: "links", title: "Other programs", items: [...relatedPrograms(p.slug).map((r) => ({ label: r.title, href: programPath(r), note: r.level })), { label: "Sample projects", href: "/academy/projects", note: "Six briefs you can read now" }] },
    ],
  };
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProgram((await params).slug);
  return p ? pageMetadata(programPage(p)) : {};
}

export default async function ProgramPage({ params }: Props) {
  const p = getProgram((await params).slug);
  if (!p) notFound();
  return <KitPage page={programPage(p)} />;
}
