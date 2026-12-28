import type { PageContent } from "@/components/kit/types";
import { site } from "@/lib/site";

const mail = `mailto:${site.contact.email}?subject=${encodeURIComponent("Guest post pitch")}`;

export const page: PageContent = {
  path: "/write-for-us",
  name: "Write for us",
  meta: {
    title: "Write for Us: Guest Posts on SEO, Websites and Ads",
    description: "Pitch a guest post to the Rajmudra blog. We publish original, first-hand writing on SEO, websites, ads, AI tools and products for Indian businesses.",
  },
  hero: {
    title: "You did the work. Write it down for us.",
    lead: "The Rajmudra blog takes guest posts from people who have run the campaign, built the site or fixed the problem themselves. Our readers are owners and marketers in India.",
    primary: { label: "Pitch by email", href: mail },
    secondary: { label: "How to pitch", href: "#pitch" },
    pic: { scene: "radio", name: "Your voice", ground: "teal" },
  },
  sections: [
    {
      kind: "rows",
      title: "Subjects we take",
      intro: "Titles below are examples of the angle we like. Don't send us these. Send us yours.",
      items: [
        { title: "Search and AI answers", body: "\"What I changed on a dental clinic's service pages, and why.\" Local search, technical fixes, being quoted by AI assistants." },
        { title: "Websites and stores", body: "\"What broke when we moved an old shop to Shopify.\" Design, development, speed, checkout, payments." },
        { title: "Ads and social media", body: "\"We picked the wrong audience. Here's how we noticed.\" Budgets, creative, tracking, reels." },
        { title: "Software, AI and products", body: "\"Why our WhatsApp automation needed a person after all.\" Tools you built, processes you replaced, things you'd do differently." },
      ],
    },
    {
      kind: "table",
      title: "What gets in and what doesn't",
      head: ["", "We publish", "We turn down"],
      rows: [
        ["Source", "Something you did yourself", "A summary of other people's articles"],
        ["Originality", "Not published anywhere else", "Reposts and spun text"],
        ["Evidence", "Your screenshots, numbers or steps", "Claims with nothing behind them"],
        ["AI tools", "Used to tidy up your own draft", "Used to write the draft"],
        ["Links", "Links that help the reader", "Paid links and link insertions"],
        ["Subject", "Useful to a business in India", "Gambling, crypto schemes, adult content, press releases"],
      ],
    },
    {
      kind: "steps",
      id: "pitch",
      title: "How to pitch",
      items: [
        { title: "Send the idea", body: "Email a working title and three to five lines on what the reader will learn. Use the subject \"Guest post pitch\"." },
        { title: "Show us your writing", body: "Add one or two links to things you've written. A good LinkedIn post counts." },
        { title: "Hear back within a week", body: "We'll say yes, no, or yes with a different angle." },
        { title: "Edit it with us", body: "We edit the draft together. It's published under your name." },
      ],
    },
    {
      kind: "faq",
      title: "What writers ask",
      items: [
        { q: "Do you accept guest posts for free?", a: "Yes. We don't charge writers, and we don't sell placements or links. A pitch that offers money for a link will be declined." },
        { q: "Can I link to my own website?", a: "Your byline can link to your site or profile. Inside the article, a link stays if it helps the reader understand the point." },
        { q: "How long should the article be?", a: "As long as the story needs. If you can explain what you did, what happened and what a reader should copy in 900 words, stop at 900." },
        { q: "Can I write in Hindi or Marathi?", a: "Ask us in your pitch. The blog is in English today, so we'd need to agree how to publish it." },
      ],
    },
    {
      kind: "cta",
      title: "Have something worth telling?",
      body: `Email your idea to ${site.contact.email}. Three honest lines are better than a finished draft.`,
      primary: { label: "Send your pitch", href: mail },
      secondary: { label: "Get the newsletter", href: "/newsletter" },
    },
  ],
  updated: "2026-12-28",
};
