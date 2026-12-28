import type { PageContent } from "@/components/kit/types";
import { site } from "@/lib/site";

const mail = `mailto:${site.contact.email}?subject=${encodeURIComponent("Partnership with Rajmudra")}`;

export const page: PageContent = {
  path: "/partners",
  name: "Partners",
  meta: {
    title: "Agency Partnerships: Referral and White-Label Work",
    description: "Refer a client to Rajmudra, or hand us software, web, SEO or media work to deliver under your agency's name. Terms are agreed in writing before we start.",
  },
  hero: {
    title: "Your client needs something you don't make. We might.",
    lead: "We partner with agencies, consultants, accountants and freelancers in India. Send us the client, or keep the client and send us the work.",
    primary: { label: "Email us about it", href: mail },
    secondary: { label: "See our work", href: "/case-studies" },
    pic: { scene: "bridge", name: "Shared load", ground: "sky" },
  },
  sections: [
    {
      kind: "tiles",
      title: "Three ways to work together",
      items: [
        { title: "Refer a client", body: "You know a business that needs a website, software, a film or SEO. Introduce us. If they sign, you earn a referral fee that we agreed with you beforehand.", ground: "marigold" },
        { title: "White-label delivery", body: "You sold the project and need hands. We do the work under your brand and speak to your client only if you ask us to.", ground: "teal" },
        { title: "Put a product to use", body: "You serve schools, associations, shops or event organisers. One of our products may suit them, and we can set it up together.", href: "/solutions", ground: "orange" },
      ],
    },
    {
      kind: "table",
      title: "Referral or white-label?",
      head: ["", "Referral", "White-label"],
      rows: [
        ["Who the client pays", "Rajmudra", "You"],
        ["Whose name is on it", "Ours", "Yours"],
        ["Who talks to the client", "We do, after your introduction", "You do"],
        ["How you earn", "A fee agreed before the introduction", "Your price minus our quote"],
        ["Suits", "Accountants, consultants, past clients", "Agencies, studios, freelancers"],
      ],
      note: "Both start with written terms. We don't take on work on a verbal promise, and you shouldn't either.",
    },
    {
      kind: "rows",
      title: "What partners can hand us",
      items: [
        { title: "Websites and stores", body: "From your designs or ours. Prices start at ₹25,000, so you know your own margin before you quote.", href: "/web-development-company-in-nagpur" },
        { title: "Software and AI", body: "Web apps, internal tools and AI agents, for the client who asks your design studio for \"a small portal\". From ₹1.5 lakh.", href: "/custom-software-ai-apps" },
        { title: "SEO and content", body: "Monthly work with a report you can send on under your own letterhead. From ₹20,000 a month.", href: "/seo-company-in-nagpur" },
        { title: "Film and animation", body: "Ad films, reels and motion work, quoted per project after we've read the brief.", href: "/video-production-company-in-nagpur" },
      ],
    },
    {
      kind: "steps",
      title: "How it starts",
      items: [
        { title: "Write to us", body: "Say who you are, what kind of clients you have and which arrangement you want." },
        { title: "Talk once", body: "A short call to find out whether it suits both sides. If it doesn't, we'll say so there." },
        { title: "Agree in writing", body: "Fees, deadlines, who speaks to the client and what stays confidential. Then the first project." },
      ],
    },
    {
      kind: "faq",
      title: "What partners ask",
      items: [
        { q: "How much is the referral fee?", a: "We agree it with you before you make the introduction, because a ₹25,000 website and a large software project shouldn't carry the same fee. You'll have it in writing." },
        { q: "Will you contact my client directly?", a: "Not on white-label work, unless you ask us to. On a referral we take over the conversation, and we'll tell you whether they signed." },
        { q: "Can I show the work in my portfolio?", a: "On white-label projects it's your work to show, subject to what your client allows. We won't publish it as ours without your permission." },
        { q: "Do I need to be in Nagpur?", a: "No. White-label work runs well over calls and shared documents. If you're in the city, come and see us at Mate Square." },
      ],
    },
    {
      kind: "cta",
      title: "Have a client in mind already?",
      body: `Email the details, or call ${site.contact.phone} between 10:00 and 19:00, Monday to Saturday.`,
      primary: { label: "Start by email", href: mail },
      secondary: { label: "See starting prices", href: "/pricing" },
    },
  ],
  updated: "2026-12-28",
};
