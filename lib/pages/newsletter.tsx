import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { NewsletterForm } from "@/components/newsletter-form";
import type { PageContent } from "@/components/kit/types";
import { getAllPosts } from "@/lib/blog";

// The form itself is shared with the blog and posts to /api/newsletter.
function Subscribe() {
  return (
    <section id="subscribe" className="scroll-mt-20 border-b-[3px] border-[#0f1111] bg-[#ffb703] text-[#0f1111]">
      <div className="mx-auto grid w-full max-w-6xl gap-6 px-6 py-12 md:grid-cols-2 md:items-center md:gap-14 md:py-16">
        <div>
          <h2 className="k-h2">Put it in your inbox</h2>
          <p className="mt-3 text-lg">Free. Every second week. Unsubscribe whenever you like.</p>
        </div>
        <div className="[&_[role=alert]]:text-[#0f1111] [&_[role=status]]:text-lg [&_[role=status]]:font-semibold [&_[role=status]]:text-[#0f1111] [&_button]:!bg-[#0f1111] [&_button]:px-5 [&_button]:!text-[#fffdf7] [&_form]:mt-0 [&_form]:max-w-none [&_input]:border-2 [&_input]:border-[#0f1111] [&_input]:bg-[#fffdf7] [&_input]:px-4 [&_input]:py-3.5 [&_input]:text-base">
          <NewsletterForm />
        </div>
      </div>
    </section>
  );
}

async function RecentPosts() {
  const recent = (await getAllPosts()).slice(0, 4);
  if (!recent.length) return null;
  return (
    <section className="bg-[var(--desi-cream)]">
      <div className="mx-auto w-full max-w-6xl px-6 py-16 md:py-24">
        <h2 className="k-h2 max-w-3xl">Read a few pieces before you sign up</h2>
        <ul className="mt-10 grid gap-x-10 border-t-[3px] border-[#0f1111] md:grid-cols-2">
          {recent.map((p) => (
            <li key={p.slug} className="border-b-2 border-[#0f1111]/15">
              <Link href={`/blog/${p.slug}`} className="group flex items-start justify-between gap-4 py-6">
                <span>
                  <span className="block text-lg font-bold leading-snug group-hover:text-brand-text">{p.title}</span>
                  <span className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">{p.description || p.excerpt}</span>
                </span>
                <ArrowUpRight className="size-5 shrink-0" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8"><Link href="/blog" className="k-link font-semibold">Browse the whole blog</Link></p>
      </div>
    </section>
  );
}

export const page: PageContent = {
  path: "/newsletter",
  name: "Newsletter",
  meta: {
    title: "Free Marketing Newsletter for Business Owners in India",
    description: "One email every second week from Rajmudra in Nagpur, on websites, search, ads and AI tools, for owners who run their own marketing. Free to read.",
  },
  hero: {
    title: "One useful email, every second week",
    lead: "Notes from a team that builds websites, runs campaigns and looks after its own products. Written for owners who do their own marketing between everything else.",
    primary: { label: "Subscribe", href: "#subscribe" },
    secondary: { label: "Check your website", href: "/seo-report" },
    pic: { scene: "press", name: "Fortnightly", ground: "magenta" },
  },
  sections: [
    { kind: "custom", node: <Subscribe /> },
    {
      kind: "rows",
      title: "The kind of thing we write about",
      items: [
        { title: "Getting found", body: "What to fix so Google and AI assistants can understand your business. For example: why a clinic with good reviews may still not appear for \"dentist near me\"." },
        { title: "Websites that bring enquiries", body: "Real pages taken apart, line by line. What the visitor came for, where they gave up, and what we'd change first." },
        { title: "Ads without wasted money", body: "How a campaign is set up, what to check in the first week, and when to switch it off." },
        { title: "Our own mistakes", body: "Building our own products means getting things wrong at our own cost. We'll tell you what happened and what we changed." },
      ],
    },
    { kind: "custom", node: <RecentPosts /> },
    {
      kind: "split",
      title: "Who should skip it",
      body: [
        "If you want daily tips, growth hacks or motivation, there are better lists than ours.",
        "It suits you if you own a business, run marketing in a small team, or are learning the trade and would rather see working than theory.",
      ],
      list: ["No daily emails", "No advert dressed up as advice", "Short enough to finish with your chai"],
      pic: { scene: "cup", name: "One chai long", ground: "teal" },
      flip: true,
    },
    {
      kind: "faq",
      title: "Before you subscribe",
      items: [
        { q: "How often will you email me?", a: "Once every two weeks. If we have nothing worth sending, we'd rather skip an issue than fill one." },
        { q: "Is it free?", a: "Yes. There's no paid version." },
        { q: "How do I stop it?", a: "Use the unsubscribe link in any email, or write to us and we'll take you off the list." },
        { q: "Is this the same as Marketing Bug?", a: "No. Marketing Bug is a separate project about AI in marketing. This one covers websites, search, ads and what we learn from running a company." },
      ],
    },
    {
      kind: "cta",
      title: "Would you rather we did the work?",
      body: "If you've read enough and want someone to handle it, tell us what you need. We'll reply within one business day.",
      primary: { label: "Contact us", href: "/contact" },
      secondary: { label: "See prices", href: "/pricing" },
    },
  ],
  updated: "2026-12-28",
};
