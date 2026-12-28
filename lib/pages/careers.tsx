import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Heading } from "@/components/kit/sections";
import type { PageContent } from "@/components/kit/types";
import { jobs } from "@/lib/jobs";
import { site } from "@/lib/site";

const mail = `mailto:${site.contact.email}?subject=${encodeURIComponent("Careers at Rajmudra")}`;

function Roles() {
  return (
    <section id="open-roles" className="scroll-mt-20">
      <div className="mx-auto w-full max-w-6xl px-6 py-16 md:py-24">
        <Heading title={jobs.length === 1 ? "One open role" : `${jobs.length} open roles`} intro="Each one lists the pay, the hours and what you'd do. Freshers can apply for all of them." />
        <ul className="mt-10 border-t-[3px] border-[#0f1111]">
          {jobs.map((j) => (
            <li key={j.slug} className="border-b-[3px] border-[#0f1111]">
              <Link href={`/careers/${j.slug}`} className="group grid gap-4 py-7 md:grid-cols-[1fr_1.2fr_auto] md:items-center md:gap-10">
                <span>
                  <span className="k-h3 block group-hover:underline">{j.title}</span>
                  <span className="mt-2 block text-sm text-foreground/75">{j.employmentType}, {j.workType.toLowerCase()}, {j.location.split(",")[0]}</span>
                </span>
                <span>
                  <span className="block font-semibold">{j.compensationHeadline}</span>
                  <span className="mt-1 block text-[15px] leading-relaxed text-foreground/75">{j.summary}</span>
                </span>
                <span className="inline-flex w-fit items-center gap-2 rounded-lg border-2 border-[#0f1111] px-4 py-2.5 text-sm font-semibold group-hover:bg-[#ffb703]">View role <ArrowRight className="size-4" aria-hidden /></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export const page: PageContent = {
  path: "/careers",
  name: "Careers",
  meta: {
    title: "Jobs in Nagpur: Software, Marketing and Sales Roles",
    description: "Open jobs and paid internships at Rajmudra in Nagpur, in software, digital marketing and sales. Pay is on every listing and freshers can apply online.",
  },
  hero: {
    title: "Learn on work that real people use",
    lead: "We build software and websites, make media, and run our own products from an office at Mate Square, Nagpur. That's the work you'd join.",
    primary: { label: "See open roles", href: "#open-roles" },
    secondary: { label: "Meet the team", href: "/about#team" },
    pic: { scene: "clock", name: "Join us", ground: "marigold" },
    facts: [
      { k: "Open roles", v: String(jobs.length) },
      { k: "Teams hiring", v: jobs.map((j) => j.department).join(", ") },
      { k: "Office", v: "Mate Square, Nagpur" },
    ],
  },
  sections: [
    { kind: "custom", node: <Roles /> },
    {
      kind: "rows",
      title: "What you should know before applying",
      items: [
        { title: "The team is small", body: "Your work gets seen, and so do your mistakes. If you like clear ownership and quick feedback, that's a good thing. If you want a large department around you, this isn't it yet." },
        { title: "You'll use AI tools, and answer for the result", body: "Use Claude Code or any other tool that speeds you up. We'll still ask you to explain the code you shipped or the ad you wrote." },
        { title: "Interns do production work", body: "You'd work on live products and campaigns, guided by a reporting manager. The first month is probation, and it tells both sides whether this is a good match." },
        { title: "An internship isn't a job promise", body: "It can be extended, and we'll be honest about whether that's likely. We don't guarantee a permanent role to anyone on day one." },
      ],
    },
    {
      kind: "faq",
      title: "Applying",
      items: [
        { q: "Can freshers apply?", a: "Yes, for every role listed here. We look at what you've tried on your own: a small website, a page you grew, something you sold." },
        { q: "Are the internships paid?", a: "Yes. Each internship shows its monthly stipend range on the listing, and the stipend is credited on the 1st of every month." },
        { q: "Do I need a CV?", a: "It helps, but it's optional. You can upload a PDF, Word file or image with the form, or just tell us why the role suits you and add links to your work." },
        { q: "Can I work from home?", a: "The internships are hybrid, so you need to live in or near Nagpur and come in on office days. The sales role is on-site and involves local travel." },
      ],
    },
    {
      kind: "cta",
      title: "Nothing here fits you?",
      body: "Write to us anyway. Say what you're good at and link one thing you've made. We'll get in touch if a suitable role opens.",
      primary: { label: "Email us", href: mail },
      secondary: { label: "About the company", href: "/about" },
    },
  ],
  updated: "2026-12-28",
};
