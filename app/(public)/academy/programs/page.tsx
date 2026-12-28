import { KitPage, pageMetadata } from "@/components/kit/page";
import type { PageContent } from "@/components/kit/types";
import { launchPrograms, programPath, upcomingPrograms } from "@/lib/academy";
import { register } from "../_register";

const page: PageContent = {
  path: "/academy/programs",
  name: "Programs",
  parent: { name: "Academy", path: "/academy" },
  updated: "2026-12-28",
  meta: {
    title: "SEO, Content and AI Marketing Programs for Beginners",
    description: "Compare Rajmudra Academy's online programs in SEO, content and social media, and AI for marketing: length, weekly hours and what you hand in at the end.",
  },
  hero: {
    title: "Pick one skill and learn it properly",
    lead: "Three programs are ready for opening day, 1 March 2027. Two more follow later. Each has its own assignments and its own portfolio piece.",
    primary: { label: "Register interest", href: "#register" },
    secondary: { label: "Read the FAQ", href: "/academy/faq" },
    pic: { scene: "ledger", name: "Programs", ground: "teal", right: "1 March" },
  },
  sections: [
    {
      kind: "answer",
      q: "Which program should a beginner choose?",
      a: "Choose SEO if you like finding out why things happen. Choose Content and Social Media if you like writing or video. Both start from the basics. AI for Digital Marketing works best once you know a little of either, although you can join it first if you already use AI tools.",
    },
    {
      kind: "table",
      title: "The three programs side by side",
      head: ["Program", "Level", "Length", "Each week", "Modules"],
      rows: launchPrograms.map((p) => [p.title, p.level, p.duration, p.effort, String(p.modules.length)]),
      note: "Lengths are estimates. We'll confirm them with the class dates.",
    },
    {
      kind: "rows",
      title: "What you'll do in each one",
      items: launchPrograms.map((p) => ({ title: p.title, body: p.summary, list: p.deliverables, href: programPath(p) })),
    },
    {
      kind: "tiles",
      title: "Coming later",
      intro: "These two are still drafts. Read the plan now and ask us to tell you when they open.",
      items: upcomingPrograms.map((p) => ({ title: p.title, body: p.summary, href: programPath(p) })),
    },
    register(),
  ],
};

export const metadata = pageMetadata(page);

export default function Page() {
  return <KitPage page={page} />;
}
