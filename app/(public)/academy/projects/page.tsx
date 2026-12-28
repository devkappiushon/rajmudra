import { KitPage, pageMetadata } from "@/components/kit/page";
import type { PageContent } from "@/components/kit/types";
import { getProgram, launchPrograms, programPath, SAMPLE_PROJECT_NOTE, sampleProjects } from "@/lib/academy";

const page: PageContent = {
  path: "/academy/projects",
  name: "Projects",
  parent: { name: "Academy", path: "/academy" },
  updated: "2026-12-28",
  meta: {
    title: "Digital Marketing Projects for Students: Six Briefs",
    description: "Six digital marketing projects for students, with the brief, the steps and what to hand in: an SEO audit, a content calendar, an AI workflow and more.",
  },
  hero: {
    title: "Six briefs. Try one this weekend.",
    lead: "These are the kinds of assignments our students will get. You don't have to wait for the Academy to open. Pick one, follow the steps and see how far you get.",
    primary: { label: "Register interest", href: "/academy#register" },
    secondary: { label: "See the programs", href: "/academy/programs" },
    pic: { scene: "checklist", name: "Projects", ground: "marigold", right: "1 March" },
  },
  sections: [
    {
      kind: "answer",
      q: "What makes a good student marketing project?",
      a: "A good student project has a specific business, a goal and something to hand over at the end. \"Do social media for a bakery\" is too loose. \"Plan 30 days of posts to raise weekday orders for a bakery with two outlets\" can be judged, improved and explained in an interview.",
    },
    ...sampleProjects.map((s, i) => ({
      kind: "custom" as const,
      node: (
        <section id={s.slug} className={`scroll-mt-32 ${i % 2 === 0 ? "bg-[var(--desi-cream)]" : ""}`}>
          <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 py-14 md:grid-cols-[0.85fr_1.15fr] md:gap-14 md:py-16">
            <div>
              <h2 className="k-h2">{s.title}</h2>
              <p className="mt-4 text-muted-foreground">{getProgram(s.program)?.title}</p>
            </div>
            <div>
              <p className="font-semibold">{s.setting}</p>
              <p className="mt-3 text-lg leading-relaxed text-foreground/80">{s.brief}</p>
              <ol className="mt-6 border-t-2 border-[#0f1111]">
                {s.tasks.map((t, n) => <li key={t} className="flex gap-4 border-b border-[#0f1111]/15 py-3"><span className="font-bold text-brand-text">{n + 1}</span>{t}</li>)}
              </ol>
              <p className="mt-5"><span className="font-semibold">Hand in:</span> {s.deliverable.charAt(0).toLowerCase() + s.deliverable.slice(1)}.</p>
            </div>
          </div>
        </section>
      ),
    })),
    { kind: "links", title: "Learn to do these properly", items: [...launchPrograms.map((p) => ({ label: p.title, href: programPath(p), note: p.duration })), { label: "How we teach", href: "/academy/about", note: "Feedback, revision and case studies" }] },
    { kind: "cta", title: "Want feedback on yours?", body: `The Academy opens on 1 March 2027, and written feedback is part of every program. ${SAMPLE_PROJECT_NOTE}`, primary: { label: "Register interest", href: "/academy#register" }, secondary: { label: "Read the FAQ", href: "/academy/faq" } },
  ],
};

export const metadata = pageMetadata(page);

export default function Page() {
  return <KitPage page={page} />;
}
