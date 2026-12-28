import type { PageContent } from "@/components/kit/types";
import { MbSubscribeForm } from "@/components/marketing-bug/subscribe-form";

export const page: PageContent = {
  path: "/products/marketing-bug",
  name: "Marketing Bug",
  parent: { name: "Solutions", path: "/solutions" },
  meta: {
    title: "Free AI marketing newsletter from India: Marketing Bug",
    description:
      "Marketing Bug is a free AI marketing newsletter for people doing their own marketing in India. One change, one prompt, a couple of emails a month.",
  },
  hero: {
    kicker: "Marketing Bug, a newsletter",
    title: "AI in marketing, explained in one short email",
    lead: "A new AI tool arrives every week and most of them won't change your work. Marketing Bug picks one thing that might, explains it plainly and gives you something to try.",
    primary: { label: "Get the newsletter", href: "#mb-subscribe" },
    secondary: { label: "Check your website", href: "/seo-report" },
    pic: { scene: "press", name: "Marketing Bug", ground: "cream" },
    look: "band",
    ground: "cream",
    facts: [
      { k: "Price", v: "Free" },
      { k: "How often", v: "A couple of emails a month at most" },
      { k: "Written by", v: "Rajmudra, Nagpur" },
    ],
  },
  sections: [
    {
      kind: "custom",
      node: (
        <section id="mb-subscribe" className="scroll-mt-20 border-b-[3px] border-[#0f1111] bg-[#ffb703] text-[#0f1111]">
          <div className="mx-auto grid w-full max-w-6xl items-center gap-8 px-6 py-14 md:grid-cols-2 md:gap-14">
            <div>
              <h2 className="k-h2">Put it in your inbox</h2>
              <p className="mt-4 text-lg leading-relaxed">Only your email address is needed. To leave, reply “unsubscribe” to any email and we'll take you off the list.</p>
            </div>
            <MbSubscribeForm />
          </div>
        </section>
      ),
    },
    {
      kind: "answer",
      q: "What is Marketing Bug?",
      a: "Marketing Bug is a free email newsletter about AI in marketing, written by Rajmudra, a digital company in Nagpur. It is for business owners and marketers in India who want to know which changes matter, what they mean for daily work, and what to try. Expect a couple of emails a month at most.",
    },
    {
      kind: "rows",
      title: "What we put in an issue",
      intro: "The same three parts each time, so you know where to look.",
      items: [
        { title: "One change", body: "Something that moved in search, ads or content. For example: Google answers a question on the results page, so fewer people click through to a clinic's website. What should the clinic write now?" },
        { title: "One prompt", body: "A prompt is the instruction you type into a tool like ChatGPT, Claude or Gemini. We give you one you can copy for a real job, such as turning ten customer reviews into a list of what people praise." },
        { title: "One thing to do", body: "A small task for the week. It could be adding opening hours to your Google listing, or asking an AI assistant about your own business and noting what it gets wrong." },
      ],
    },
    {
      kind: "split",
      title: "Written by people who do this work",
      body: [
        "We run SEO, ads and content for clients, and we use AI tools while doing it. That gives us a simple test for a story: would we change how we work because of it?",
        "If a tool looks good but isn't worth your money, we want to be able to say so. That's easier when the email stays short and free.",
      ],
      pic: { scene: "radio", name: "Plain talk", ground: "magenta" },
      cta: { label: "See our SEO and AI search work", href: "/seo-company-in-nagpur" },
    },
    {
      kind: "tiles",
      title: "Is it for you?",
      items: [
        { title: "You run a business", body: "Yes, if you do the marketing yourself. You don't need a marketing degree to follow it.", ground: "marigold" },
        { title: "You work in marketing", body: "Yes, for the prompts and for ideas to test with your team or clients.", ground: "teal" },
        { title: "You want daily news", body: "No. We write far less often than that.", ground: "sky" },
        { title: "You build AI models", body: "No. We cover how to use the tools and leave out how they work inside.", ground: "orange" },
      ],
    },
    {
      kind: "faq",
      title: "Before you sign up",
      items: [
        { q: "How often will you email me?", a: "A couple of times a month at most. If there is nothing useful to say, we'd rather skip it than fill your inbox." },
        { q: "Is Marketing Bug really free?", a: "Yes. There is no paid version and we don't ask for card details. We write it because some readers later ask us to help with their marketing." },
        { q: "What happens after I enter my email?", a: "You get a welcome email titled “You're subscribed to Rajmudra notes”. Marketing Bug and our other notes share one mailing list, so you may also hear from us about websites, ads and SEO." },
        { q: "How do I unsubscribe?", a: "Reply “unsubscribe” to any email. A person takes you off the list." },
        { q: "Do I need to know AI tools already?", a: "No. We explain each term the first time we use it. If you have typed a question into ChatGPT once, you know enough to follow along." },
      ],
    },
    {
      kind: "links",
      title: "Read more",
      items: [
        { label: "Newsletter", href: "/newsletter", note: "Notes on websites, search and ads" },
        { label: "Ads and digital marketing", href: "/digital-marketing-company-in-nagpur", note: "When you'd rather hand the work over" },
        { label: "AI agents and automation", href: "/ai-automation-agency-in-nagpur", note: "AI for the repeat work in your office" },
        { label: "Free SEO report", href: "/seo-report", note: "See how your own site is doing" },
      ],
    },
    {
      kind: "cta",
      title: "Try it for a month",
      body: "If the first two emails don't give you anything to use, reply “unsubscribe” and that's the end of it.",
      primary: { label: "Get the newsletter", href: "#mb-subscribe" },
      secondary: { label: "Suggest a topic", href: "/contact" },
    },
  ],
  updated: "2026-12-28",
};
