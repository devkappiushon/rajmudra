import { KitPage, pageMetadata } from "@/components/kit/page";
import type { PageContent } from "@/components/kit/types";
import { NO_PROMISES } from "@/lib/academy";

const page: PageContent = {
  path: "/academy/about",
  name: "How we teach",
  parent: { name: "Academy", path: "/academy" },
  updated: "2026-12-28",
  meta: {
    title: "How Rajmudra Academy Teaches Digital Marketing",
    description: "Why a working company in Nagpur is opening a digital marketing academy, how it teaches through assignments and feedback, and what it won't promise you.",
  },
  hero: {
    title: "Knowing the word isn't knowing the work",
    lead: "Many students can define a keyword. Far fewer have opened a slow website and worked out why nobody finds it. The Academy exists to close that gap.",
    primary: { label: "Register interest", href: "/academy#register" },
    secondary: { label: "See the programs", href: "/academy/programs" },
    pic: { scene: "blackboard", name: "How we teach", ground: "marigold", right: "1 March" },
    facts: [{ k: "Opens", v: "1 March 2027" }, { k: "Run by", v: "Rajmudra Media LLP, Nagpur" }],
  },
  sections: [
    {
      kind: "answer",
      q: "Who runs the Academy?",
      a: "Rajmudra Media LLP runs it from Nagpur. The company builds software and websites, makes films and brand identities, and handles SEO, content and ads for businesses. The Academy teaches the marketing part of that work, through assignments shaped like the ones a junior marketer is given.",
    },
    {
      kind: "rows",
      title: "Five rules for our lessons",
      items: [
        { title: "Work comes first", body: "We teach an idea when an assignment needs it. If a lesson wouldn't change what you do on a brief, we leave it out." },
        { title: "Keep briefs small", body: "One audit, one calendar, one landing page. A small job done properly teaches more than a grand plan left half finished." },
        { title: "Check against something", body: "Every assignment ends with data or a clear standard. Saying \"this didn't work, and here is why\" counts as a good answer." },
        { title: "Write down your thinking", body: "Your case study records the brief, your choices and the outcome. An interviewer will ask how you got there." },
        { title: "You answer for the AI", body: "Use AI tools as much as you like. You still check the facts, because your name goes on the page." },
      ],
    },
    {
      kind: "split",
      dark: true,
      title: "How we keep it fair",
      body: [NO_PROMISES],
      list: ["We won't publish placement rates or student counts we can't prove", "We won't pass off practice exercises as client work", "We won't ask for payment before you have dates, format and fees in writing"],
      pic: { scene: "postbox", name: "In writing", ground: "orange", right: "1 March" },
    },
    {
      kind: "links",
      title: "Check us first",
      items: [
        { label: "Our work", href: "/case-studies", note: "Client sites and products you can open" },
        { label: "About Rajmudra", href: "/about", note: "The people behind the Academy" },
        { label: "Sample projects", href: "/academy/projects", note: "Six full briefs" },
        { label: "Academy questions", href: "/academy/faq", note: "Fees, certificates and internships" },
      ],
    },
    { kind: "cta", title: "We open on 1 March 2027", body: "Register interest and we'll email you the class dates, format and fees. You decide after that.", primary: { label: "Register interest", href: "/academy#register" }, secondary: { label: "See the programs", href: "/academy/programs" } },
  ],
};

export const metadata = pageMetadata(page);

export default function Page() {
  return <KitPage page={page} />;
}
