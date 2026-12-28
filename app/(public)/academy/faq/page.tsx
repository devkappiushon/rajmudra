import { KitPage, pageMetadata } from "@/components/kit/page";
import type { PageContent } from "@/components/kit/types";
import { academyFaqs } from "@/lib/academy";

const page: PageContent = {
  path: "/academy/faq",
  name: "FAQ",
  parent: { name: "Academy", path: "/academy" },
  updated: "2026-12-28",
  meta: {
    title: "Rajmudra Academy FAQ: Fees, Dates and Certificates",
    description: "Answers about Rajmudra Academy, which opens on 1 March 2027: fees, online classes, certificates, internships, jobs and what happens to your details.",
  },
  hero: {
    title: "Fees, dates, certificates and the job question",
    lead: "Short answers to what students and parents ask us. If yours is missing, email us and a person will reply.",
    primary: { label: "Register interest", href: "/academy#register" },
    secondary: { label: "Email a question", href: "mailto:namaskar@rajmudramedia.com" },
    pic: { scene: "postbox", name: "Questions", ground: "sky", right: "1 March" },
  },
  sections: [
    { kind: "faq", title: "Academy questions", items: academyFaqs },
    {
      kind: "links",
      title: "Read next",
      items: [
        { label: "Compare the programs", href: "/academy/programs", note: "Level, length and weekly hours" },
        { label: "Sample projects", href: "/academy/projects", note: "Six briefs you can try now" },
        { label: "How we teach", href: "/academy/about", note: "And what we won't promise" },
        { label: "Careers", href: "/careers", note: "Open roles at Rajmudra" },
      ],
    },
  ],
};

export const metadata = pageMetadata(page);

export default function Page() {
  return <KitPage page={page} />;
}
