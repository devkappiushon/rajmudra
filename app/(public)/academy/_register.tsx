import { InterestForm, type ProgramOption } from "@/components/academy/interest-form";
import type { Section } from "@/components/kit/types";
import { ACADEMY_OPENS, launchPrograms, STATUS_META, upcomingPrograms, type Program } from "@/lib/academy";
import { Ticks } from "@/components/kit/sections";
import { site } from "@/lib/site";

const option = (p: Program): ProgramOption => ({ slug: p.slug, title: p.title, status: p.status });

/** The interest form as a kit block. With `program` the form is fixed to that program. */
export function register(program?: Program): Section {
  return {
    kind: "custom",
    node: (
      <section id="register" className="scroll-mt-32 border-t-[3px] border-[#0f1111] bg-[#ffb703] text-[#0f1111]">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-16 md:py-24 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <h2 className="k-h2">{program ? `${STATUS_META[program.status].cta}: ${program.shortTitle}` : "Put your name down"}</h2>
            <p className="mt-5 text-lg leading-relaxed">
              {program ? STATUS_META[program.status].note : `The Academy opens on ${ACADEMY_OPENS}. Choose a program and we'll email you the class dates, format and fees before you decide anything.`}
            </p>
            <Ticks className="mt-6 [&_svg]:text-[#0f1111]" items={["No payment and no account", "You can register for more than one program", "You'll get a confirmation email"]} />
            <p className="mt-8">Questions? <a href={`mailto:${site.contact.email}`} className="font-semibold underline underline-offset-4">{site.contact.email}</a></p>
          </div>
          <InterestForm
            programs={program ? [option(program)] : [...launchPrograms, ...upcomingPrograms].map(option)}
            defaultProgram={program?.slug}
            lockProgram={Boolean(program)}
            idPrefix={program ? `academy-${program.slug}` : "academy"}
          />
        </div>
      </section>
    ),
  };
}
