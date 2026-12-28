import type { Ground, Scene } from "@/components/kit/label";
import type { PageContent } from "@/components/kit/types";
import { ApplyForm } from "@/components/careers/apply-form";
import type { Job } from "@/lib/jobs";
import { site } from "@/lib/site";

const SCENE: Record<string, { scene: Scene; name: string; ground?: Ground }> = {
  Sales: { scene: "map", name: "Sales", ground: "marigold" },
  Development: { scene: "computer", name: "Development", ground: "teal" },
  Marketing: { scene: "loudspeaker", name: "Marketing", ground: "magenta" },
};

const HERO_FACTS = ["Location", "Work type", "Employment", "Hours", "Probation", "Compensation"];

/** One line under each extra block's heading. */
const NOTE: Record<string, string> = {
  "Good to have": "Useful, but not required.",
  "About Rajmudra": "The company you'd be joining.",
  Eligibility: "Check these before you apply.",
  "What you'll learn": "What you should be able to do by the end.",
  "Evaluation (1-month probation)": "What we look at during the first month.",
  Terms: "You'd agree to these when you join.",
};

function Apply({ job, mail }: { job: Job; mail: string }) {
  return (
    <section id="apply" className="scroll-mt-20 border-t-[3px] border-[#0f1111] bg-[#ffb703] text-[#0f1111]">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-16 md:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <div>
          <h2 className="k-h2">Apply for this role</h2>
          <p className="mt-5 text-lg leading-relaxed">It takes a few minutes and you don&apos;t need an account. Upload your CV if you have one, and paste links to your work in the last box.</p>
          <p className="mt-5">Prefer email? <a href={mail} className="font-semibold underline underline-offset-4">Send your CV to {site.contact.email}</a></p>
        </div>
        <div className="[&>form]:rounded-xl [&>form]:border-[3px] [&>form]:border-[#0f1111] [&>form]:p-6 md:[&>form]:p-8">
          <ApplyForm job={job} />
        </div>
      </div>
    </section>
  );
}

/** The page for one role, built from lib/jobs.ts. */
export function jobPage(job: Job): PageContent {
  const mail = `mailto:${site.contact.email}?subject=${encodeURIComponent(`Application: ${job.title}`)}`;
  const pic = SCENE[job.department] ?? { scene: "desk", name: job.department };
  const extra = [...(job.requirementsExtra ?? []), ...(job.sections ?? [])];
  return {
    path: `/careers/${job.slug}`,
    name: job.title,
    parent: { name: "Careers", path: "/careers" },
    meta: {
      title: `${job.title} Job in Nagpur`,
      description: `Apply for the ${job.title} role at Rajmudra in Nagpur. See the work, hours, pay and what we look for, then apply from this page.`,
    },
    hero: {
      title: job.title,
      lead: job.summary,
      primary: { label: "Apply for this role", href: "#apply" },
      secondary: { label: "Email your CV", href: mail },
      pic: { ...pic, ground: pic.ground ?? "sky" },
      facts: job.facts.filter((f) => HERO_FACTS.includes(f.k)),
    },
    sections: [
      {
        kind: "rows",
        title: "The role in detail",
        items: [
          { title: "What you'll do", body: job.intro, list: job.responsibilities },
          { title: "What we're looking for", body: `${job.experience}.`, list: job.requirements },
          { title: "Pay", body: job.compensationHeadline, list: job.compensation },
          ...extra.map((s) => ({ title: s.title, body: NOTE[s.title] ?? "", list: s.items })),
        ],
      },
      { kind: "faq", title: "Before you apply", items: job.faqs },
      { kind: "custom", node: <Apply job={job} mail={mail} /> },
    ],
    updated: "2026-12-28",
  };
}
