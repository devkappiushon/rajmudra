import { AuditTool } from "@/components/seo/audit-tool";
import type { PageContent } from "@/components/kit/types";

// Google's own guidance on AI answers: developers.google.com/search/docs/appearance/ai-features
// ChatGPT search crawler (OAI-SearchBot): developers.openai.com/api/docs/bots. Read 28 Dec 2026.
export const page: PageContent = {
  path: "/seo-company-in-nagpur",
  name: "SEO and AI search",
  parent: { name: "Infrastructure", path: "/infrastructure" },
  meta: {
    title: "SEO Company in Nagpur for Google, ChatGPT and AI Search",
    description: "An SEO company in Nagpur for Google, Maps and AI answers in ChatGPT, Gemini and Perplexity. Check your website free, then see what a month of work includes.",
  },
  hero: {
    title: "Get found on Google, and in the answers AI gives",
    lead: "Your next customer may search Google, open Maps, or ask ChatGPT for a name. Rajmudra is an SEO company in Nagpur that works on all three. Start by checking your site, free.",
    primary: { label: "Check my website", href: "#audit" },
    secondary: { label: "Talk to us", href: "#contact" },
    pic: { scene: "lighthouse", name: "Be found", ground: "indigo" },
    look: "band",
    ground: "indigo",
    facts: [
      { k: "Monthly work", v: "from ₹20,000 a month" },
      { k: "Website check", v: "free, no sign-up" },
      { k: "SEO on our team", v: "Durga Laxne" },
    ],
  },
  sections: [
    { kind: "custom", node: <AuditTool /> },
    {
      kind: "answer",
      q: "What does an SEO company do?",
      a: "An SEO company helps people find your business when they search. Rajmudra, an SEO company in Nagpur, fixes technical faults on your site, writes pages that answer real questions, looks after your Google Business Profile, and checks if ChatGPT, Gemini and Perplexity can read and name you. Monthly work starts at ₹20,000.",
    },
    {
      kind: "table",
      title: "Google results and AI answers",
      intro: "They overlap more than most sales pitches admit. Google says its AI answers need no special code or files, only a page that can already appear in search.",
      head: ["", "Google results and Maps", "AI answers"],
      rows: [
        ["What the person sees", "A list of links, or a map with three businesses", "A written answer with a few sources"],
        ["What helps you", "Useful pages, a sound site, links and reviews", "Clear facts, direct answers, and other sites that mention you"],
        ["What blocks you", "Pages Google can't open or doesn't index", "Text that loads only through scripts, or a blocked crawler"],
        ["What we can measure", "Clicks, searches and positions, in Search Console", "Google's own AI report, plus a fixed list of questions we ask each assistant by hand"],
        ["What nobody can sell you", "A guaranteed first position", "A guaranteed mention"],
      ],
      note: "ChatGPT search uses its own crawler, OAI-SearchBot. If your site blocks it, your pages won't be shown in ChatGPT's search answers. Our check looks at crawler access.",
    },
    {
      kind: "rows",
      title: "What a month of SEO includes",
      intro: "We agree the list at the start of each month, so you know which of these is being done and why.",
      items: [
        { title: "Repairs", body: "Pages Google can't reach, duplicate titles, broken links, slow loading, missing addresses in the sitemap. We fix these ourselves if we have access, or send your developer exact instructions." },
        { title: "Pages worth finding", body: "One useful page for each thing you sell and each question buyers ask before they pay. We write from a conversation with you, because you know things no search tool does." },
        { title: "Google Business Profile", body: "Correct categories, timings, services and photos, and a simple way to ask happy customers for a review. We never write or buy reviews." },
        { title: "Being quoted by AI", body: "We put the answer at the top of the page, state who you are and where you work, and keep those facts the same everywhere. We also look for directories, associations and news sites that ought to list you." },
        { title: "Online stores", body: "Category pages first, since that is where people begin. Then product titles, descriptions, and what to do with items that are out of stock.", href: "/shopify-development-company-in-nagpur" },
      ],
    },
    {
      kind: "split",
      title: "Nagpur doesn't search in textbook English",
      body: [
        "Someone types \"best dentist near me\", another writes \"daant ka doctor Dharampeth\", and a third asks the phone in Marathi. All three want the same clinic.",
        "We collect the words your customers use on calls and WhatsApp, then write for those. We also separate the areas you really serve from the ones that only look good on a list. A page for every locality with the same text on it helps nobody.",
      ],
      list: ["Dharampeth, Ramdaspeth and Civil Lines", "Sitabuldi and Sadar", "Pratap Nagar and Trimurti Nagar", "Manish Nagar and Wardha Road"],
      pic: { scene: "map", name: "Near you", ground: "teal" },
      flip: true,
    },
    {
      kind: "steps",
      title: "What the first six months look like",
      intro: "SEO is slow at the start. If someone shows you a big jump in week two, ask what they counted.",
      items: [
        { title: "Look", time: "Weeks 1 and 2", body: "We check the site, Search Console and your profile, and note where you stand today." },
        { title: "Repair", time: "Month 1", body: "Technical faults and your Business Profile first. They're quick, and the later work depends on them." },
        { title: "Write", time: "Months 2 and 3", body: "New and improved pages go live. Early movement, if it comes, shows on less competitive searches." },
        { title: "Judge", time: "Months 4 to 6", body: "Enough data to see what works. We do more of that, and stop what isn't moving." },
      ],
    },
    {
      kind: "price",
      title: "What SEO costs",
      intro: "The price depends on how many pages you need, how strong your competitors are and how much writing there is. There's no lock-in.",
      items: [
        {
          name: "SEO and AI search",
          from: "₹20,000",
          unit: "a month",
          includes: ["A written plan at the start of each month", "Technical fixes and new pages", "Google Business Profile upkeep", "A plain report: what we did, what moved, what's next"],
          note: "GST is extra. Ads are a separate service, with ad spend paid directly by you.",
        },
      ],
    },
    {
      kind: "faq",
      title: "Straight answers on SEO",
      items: [
        { q: "How much does SEO cost in Nagpur?", a: "Our monthly work starts at ₹20,000. Offers of a few thousand rupees a month exist, and they often buy directory listings and an automatic report. Ask any agency for the list of work done last month. That tells you more than the price does." },
        { q: "How long does SEO take to work?", a: "Expect to judge it at around six months. Repairs and a better Business Profile can show earlier, especially for local searches. Competitive terms take longer, and an established rival won't be passed in a few weeks." },
        { q: "Can you guarantee the first position on Google?", a: "No, and neither can anyone else. Google itself warns against companies that promise it. What we commit to is the list of work, done on time, and a report you can check in your own Search Console." },
        { q: "How do I get my business to show up in ChatGPT?", a: "Let its search crawler read your site, state plainly what you do and where, and get mentioned on other sites people trust. Nobody can force a mention, and answers vary from one person to the next. We track a fixed set of questions so you can see a trend." },
        { q: "Is SEO for AI search different from normal SEO?", a: "Mostly it's the same work. Google says normal SEO is what counts for its AI answers. The differences are in emphasis: direct answers near the top, facts that agree everywhere, and text that doesn't depend on scripts to load." },
        { q: "We already have an SEO agency. Can you give a second opinion?", a: "Yes. Run the free check on this page first and share the result with them. If you'd like us to go through it with you, send the form. If they're doing good work, we'll say so." },
        { q: "What happens if I stop after a few months?", a: "The pages, fixes and profile stay yours. Rankings may slip over time as competitors keep working, but nothing gets switched off. All accounts are in your name from the start." },
      ],
    },
    {
      kind: "links",
      title: "Useful next steps",
      items: [
        { label: "Get named in ChatGPT and Google AI", href: "/blog/get-found-in-chatgpt-and-google-ai", note: "What the official pages ask for" },
        { label: "Free SEO report", href: "/seo-report", note: "The same check laid out on one page you can send to a colleague" },
        { label: "Website development", href: "/web-development-company-in-nagpur", note: "When the site itself is the obstacle" },
        { label: "Google and Meta ads", href: "/digital-marketing-company-in-nagpur", note: "For enquiries while SEO is still building" },
        { label: "Social media", href: "/social-media-marketing-company-in-nagpur", note: "For people who look you up before they call" },
        { label: "Restaurant marketing", href: "/restaurant-marketing", note: "Maps, menus and reviews for places to eat" },
      ],
    },
    {
      kind: "form",
      heading: "Ask what we'd fix first",
      blurb: "Send your website and one search you wish you came up for. We'll look at both and tell you what stands in the way.",
      services: ["Local SEO", "Technical SEO", "Content SEO", "Google Business Profile", "E-commerce SEO", "AEO / AI-Search", "Not sure yet"],
      source: "SEO Company in Nagpur",
    },
  ],
  schema: { type: "Service", name: "SEO in Nagpur", serviceType: "Search engine optimisation and AI search visibility", fromPrice: 20000, local: true },
  updated: "2026-12-28",
};
