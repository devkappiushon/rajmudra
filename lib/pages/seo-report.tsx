import { SeoReportClient } from "@/components/seo/report-client";
import type { PageContent } from "@/components/kit/types";

export const page: PageContent = {
  path: "/seo-report",
  name: "Free SEO report",
  parent: { name: "Infrastructure", path: "/infrastructure" },
  meta: {
    title: "Free SEO Report: Google and AI Search Marks for Your Site",
    description: "Get a free SEO report for any public website: a grade, three marks for Google and AI search, and the first problems to fix. Share it with your team by link.",
  },
  hero: {
    title: "Your free SEO report, on one page",
    lead: "Enter a website and get a grade, three marks out of 100 and the first problems to fix, in plain words. The page has its own link, so you can send it to your partner or your developer.",
    primary: { label: "Make a report", href: "#report" },
    secondary: { label: "How to read the marks", href: "#marks" },
    pic: { scene: "checklist", name: "Site report", ground: "marigold" },
  },
  sections: [
    { kind: "custom", node: <SeoReportClient /> },
    { kind: "custom", node: <div id="marks" className="scroll-mt-20" /> },
    {
      kind: "rows",
      title: "How to read the marks",
      items: [
        { title: "Overall", body: "The other two marks combined into one, out of 100. We call 70 and above good, 45 to 69 needs work, and anything lower weak. Use it to compare your own site before and after changes." },
        { title: "AI search", body: "Can ChatGPT, Gemini or Perplexity open your pages, tell who you are, and find an answer worth quoting? We look at crawler access, text in the page itself, business details, contact information and dated content." },
        { title: "Technical SEO", body: "Can Google open and index your pages? We look at errors, indexing instructions, page addresses, the sitemap and similar basics." },
        { title: "What it can't tell you", body: "It reads your site, not your market. It doesn't know your rankings, your reviews or how strong your competitors are, and a high mark doesn't mean you'll rank first." },
      ],
    },
    {
      kind: "table",
      title: "Free report or monthly SEO?",
      intro: "The report shows you some of the problems. Our SEO service is where people fix them.",
      head: ["", "This free report", "SEO service"],
      rows: [
        ["What it is", "An automatic scan of your public pages", "People working on your site every month"],
        ["What you get", "A grade, three marks and the first few problems", "Repairs, new pages, Business Profile work and a monthly report"],
        ["Time", "About a minute", "Judge it at around six months"],
        ["Price", "Free, no sign-up", "From ₹20,000 a month"],
        ["Good for", "Knowing where you stand", "Changing where you stand"],
      ],
    },
    {
      kind: "faq",
      title: "About the report",
      items: [
        { q: "Is the SEO report really free?", a: "Yes. You enter a website address and nothing else. We ask for contact details only if you want our team to go through the fixes with you." },
        { q: "Can I check a competitor's website?", a: "Yes, any public website works. The scan only reads pages that anyone can open in a browser." },
        { q: "Why did my report fail or take too long?", a: "The site may block automatic visitors, need a login, or respond slowly. Check the address for typing mistakes and try once more. If it still fails, ask your developer if a firewall is blocking crawlers, because it may be blocking search engines too." },
        { q: "Why does it show only some of the problems?", a: "The free scan lists the first few and counts the rest. The full list needs a person to sort it, since many items on it won't matter for your business." },
        { q: "How often should I run it?", a: "After any real change to the site, or every few months. Running it daily won't tell you anything new." },
      ],
    },
    {
      kind: "cta",
      title: "Want someone to fix it?",
      body: "See what a month of SEO includes and what it costs. Or send us your report link and ask what we'd do first.",
      primary: { label: "See the SEO service", href: "/seo-company-in-nagpur" },
      secondary: { label: "Contact us", href: "/contact" },
    },
  ],
  noindex: true,
  updated: "2026-12-28",
};
