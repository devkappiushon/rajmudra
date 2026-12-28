import { KitPage, pageMetadata } from "@/components/kit/page";
import type { PageContent } from "@/components/kit/types";
import { academyFaqs, CAREER_SUPPORT, launchPrograms, LEARNING_LOOP, programPath, SAMPLE_PROJECT_NOTE, sampleProjects, upcomingPrograms } from "@/lib/academy";
import { register } from "./_register";

const SCENE = ["lighthouse", "calendar", "chip"] as const;
const HOME_FAQS = ["When does", "How much", "Do I need any", "Is it online", "Will the Academy get", "Do I get a"];

const page: PageContent = {
  path: "/academy",
  name: "Academy",
  updated: "2026-12-28",
  meta: {
    title: "Digital Marketing Course Online, Opening 1 March 2027",
    description: "Rajmudra Academy opens on 1 March 2027. Online digital marketing programs in SEO, content and AI for students, taught through assignments you can show.",
  },
  hero: {
    kicker: "Rajmudra Academy opens on 1 March 2027",
    title: "Learn marketing by handing in real work",
    lead: "Online programs in SEO, content and AI for students and beginners. Every module ends with something you made, and someone who does this work for a living tells you how to improve it.",
    primary: { label: "Register interest", href: "#register" },
    secondary: { label: "See the programs", href: "/academy/programs" },
    pic: { scene: "school", name: "Academy", ground: "sky", right: "1 March" },
    facts: [{ k: "Opens", v: "1 March 2027" }, { k: "Where", v: "Online" }, { k: "Level", v: "Beginners welcome" }],
  },
  sections: [
    {
      kind: "answer",
      q: "What is Rajmudra Academy?",
      a: "Rajmudra Academy is an online digital marketing school run by Rajmudra, a software and multimedia company in Nagpur. It opens on 1 March 2027 with programs in SEO, content and social media, and AI for marketing. Students complete practical assignments, get written feedback and finish with a portfolio.",
    },
    {
      kind: "tiles",
      title: "Three programs to start with",
      intro: "Each one stands alone. If marketing is new to you, begin with SEO or Content.",
      items: launchPrograms.map((p, i) => ({ title: p.shortTitle, body: p.summary, href: programPath(p), scene: SCENE[i % SCENE.length] })),
    },
    { kind: "steps", title: "How a week of learning works", intro: "You do the same four things in every module, in this order.", items: LEARNING_LOOP.map((l) => ({ title: l.step, body: `${l.text} For example: ${l.example.charAt(0).toLowerCase()}${l.example.slice(1)}` })) },
    { kind: "rows", title: "Six assignments you might get", intro: SAMPLE_PROJECT_NOTE, items: sampleProjects.map((s) => ({ title: s.label, body: `${s.setting}. You hand in ${s.deliverable.charAt(0).toLowerCase()}${s.deliverable.slice(1)}.` })) },
    { kind: "tiles", title: "What comes with every program", items: CAREER_SUPPORT.map((c) => ({ title: c.title, body: c.text, ground: "cream" as const })) },
    { kind: "split", dark: true, title: "What you leave with", body: ["Finished work with your name on it: an audit, a content plan or a campaign review, marked by someone who does this for a living.", "We don't guarantee jobs, income or rankings. You'll have class dates, format and fees in writing before you pay."], pic: { scene: "checklist", name: "One step", ground: "marigold", right: "1 March" }, cta: { label: "How we teach", href: "/academy/about" } },
    { kind: "faq", title: "What students ask first", items: academyFaqs.filter((f) => HOME_FAQS.some((q) => f.q.startsWith(q))) },
    {
      kind: "links",
      title: "Look around",
      items: [
        { label: "Compare all programs", href: "/academy/programs", note: "Level, length and weekly hours" },
        { label: "Sample projects", href: "/academy/projects", note: "The full briefs, step by step" },
        { label: "All questions", href: "/academy/faq", note: "Fees, certificates, internships" },
        ...upcomingPrograms.map((p) => ({ label: p.title, href: programPath(p), note: "Coming later" })),
        { label: "Careers at Rajmudra", href: "/careers", note: "Roles that are open now" },
      ],
    },
    register(),
  ],
};

export const metadata = pageMetadata(page);

export default function Page() {
  return <KitPage page={page} />;
}
