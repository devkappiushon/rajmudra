import type { PageContent } from "@/components/kit/types";

// Google's page speed limits are from web.dev/articles/vitals. Linestory (Next.js)
// and Rising Sun Electric (WordPress) were checked in the page source, 28 Dec 2026.
export const page: PageContent = {
  path: "/web-development-company-in-nagpur",
  name: "Website development",
  parent: { name: "Infrastructure", path: "/infrastructure" },
  meta: {
    title: "Web Development Company in Nagpur: Fast Sites You Own",
    description: "A web development company in Nagpur that builds fast websites on Next.js or WordPress. You can edit the pages, and the code, domain and hosting are yours.",
  },
  hero: {
    title: "Web development you can check before you pay",
    lead: "Good and bad websites look alike on launch day. The difference shows a year later, when a page is slow or nobody has the password. Rajmudra is a web development company in Nagpur, and this page tells you what to check, including on our work.",
    primary: { label: "Get a fixed quote", href: "#contact" },
    secondary: { label: "See the checks", href: "#checks" },
    pic: { scene: "computer", name: "Built to last", ground: "teal" },
    look: "band",
    ground: "teal",
    facts: [
      { k: "Price", v: "from ₹25,000" },
      { k: "Code and accounts", v: "in your name" },
      { k: "Built with", v: "Next.js or WordPress" },
    ],
  },
  sections: [
    {
      kind: "answer",
      q: "What does a web development company do?",
      a: "A web development company turns an approved design into a working website: code, content editor, forms, hosting, security and speed. Rajmudra, a web development company in Nagpur, builds sites on Next.js or WordPress from ₹25,000 and hands over the code, domain and hosting accounts, so another developer can take over whenever you want.",
    },
    {
      kind: "table",
      title: "Web design and web development are two jobs",
      intro: "People use the words loosely, and quotes hide in the gap between them. We do both, but it helps to know which one you're short of.",
      head: ["", "Design", "Development"],
      rows: [
        ["Decides", "What the page says and how it looks", "How the page is built and kept running"],
        ["You notice it when", "Visitors don't understand what you do, or don't call", "Pages are slow, forms fail, or a small edit needs a developer"],
        ["You receive", "Page plan, words and screen designs", "Working site, editor login, code and accounts"],
        ["Fix this first if", "The site works but brings no enquiries", "The message is right but the site gets in the way"],
      ],
      note: "If the left column sounds like your problem, start with our website design page, linked further down.",
    },
    { kind: "custom", node: <div id="checks" className="scroll-mt-20" /> },
    {
      kind: "tiles",
      title: "Six checks before you pay the last bill",
      intro: "None of these needs a technical person. Use them on us, or on whoever you hire.",
      items: [
        { title: "Test the speed", body: "Put your address in Google's free PageSpeed Insights tool and read the phone result. Google calls it good when the main content shows within 2.5 seconds." },
        { title: "Send a form", body: "Fill in your own enquiry form from someone else's phone. See who gets the message and how soon." },
        { title: "Change a sentence", body: "Log in and edit a line yourself. If you can't do it in five minutes with a short guide, ask for more training." },
        { title: "Look up the domain", body: "Check the registrar account. The owner's name and email should be yours, not your developer's." },
        { title: "Ask for the backup", body: "Ask when the last copy was taken, where it's kept, and how long a restore would take." },
        { title: "Open an old link", body: "Find a page from your previous site on Google and tap it. It should land on the matching new page, not an error." },
      ],
    },
    {
      kind: "rows",
      title: "Choosing what to build on",
      intro: "We'll recommend one and give the reason in the quote. You can disagree.",
      items: [
        { title: "WordPress", body: "A sensible choice when several people will publish often and you want plenty of developers able to work on it. It needs regular updates, and too many plugins will slow it down. Rising Sun Electric, a solar company, runs on it." },
        { title: "Next.js", body: "Our usual choice when speed matters or the site may grow a login, a booking flow or a dashboard. Pages arrive ready to read, which helps both visitors and search engines. Linestory Studio in Nagpur runs on it." },
        { title: "Shopify", body: "For selling products, a store platform usually beats a custom build. We compare the options honestly on a separate page.", href: "/shopify-development-company-in-nagpur" },
        { title: "A web app", body: "Once customers log in and see their own data, you need software with a website in front of it. That is planned and priced differently, from ₹1.5 lakh.", href: "/web-app-development-company-in-nagpur" },
      ],
    },
    {
      kind: "split",
      title: "The handover, written into the quote",
      body: [
        "Websites get stuck when the developer stops picking up. The site is live, but the domain, hosting and code sit in someone else's accounts.",
        "We open the accounts in your name on day one, so there's nothing to transfer later and nothing to argue about.",
      ],
      list: ["Domain and hosting, billed to you directly", "The full source code", "Google Analytics and Search Console as owner", "Admin login, with a short guide to editing", "A list of every paid plugin and its renewal date"],
      pic: { scene: "parcel", name: "Your keys", ground: "marigold" },
      dark: true,
    },
    {
      kind: "split",
      title: "One you can inspect today",
      body: [
        "Open linestorystudio.in on your phone. Tap through a few projects and use the filter. We built it, and the credit at the foot of the site links back to this page.",
        "Ask every developer you're talking to for two or three live addresses like this, and open them on your own phone and your own connection. A picture of a website in a slide tells you very little.",
      ],
      pic: { src: "/work/linestory-studio.jpg", alt: "Linestory Studio website, built by Rajmudra, showing a grid of architecture projects", width: 1280, height: 800 },
      cta: { label: "Read the project", href: "/case-studies/linestory-studio" },
      flip: true,
    },
    {
      kind: "faq",
      title: "Questions about the build",
      items: [
        { q: "How much does website development cost in Nagpur?", a: "Our websites start at ₹25,000, design included. Page types, languages, content moved from an old site, and connections to other tools push the figure up. Web apps with logins start at ₹1.5 lakh. Either way, you get a fixed quote in writing first." },
        { q: "How long does it take to build a website?", a: "Allow two to three weeks for a small site and four to six for a larger business site, once the text and photos are ready. You watch progress on a private test address, so there's no big reveal at the end." },
        { q: "Is WordPress or a custom website better?", a: "WordPress is better if your team publishes often and wants a familiar editor. A custom build on Next.js is better if speed or unusual features matter. For a five-page company site, both work well, so choose the one your team will find easier to look after." },
        { q: "Can I edit the website myself?", a: "Yes. We ask what you expect to change, such as prices, photos, staff or blog posts, and make those parts editable. You get a login and a short guide written for your site." },
        { q: "Where will the website be hosted?", a: "On a hosting account in your name. The right one depends on what the site is built with and how many visitors you expect. We tell you the yearly cost before you choose, and you pay the provider directly." },
        { q: "Can you take over a website someone else built?", a: "Usually, yes. We start by checking what you have access to and what state the code is in. Then we tell you if it's worth repairing. If a rebuild would cost less than the repairs, we'll show you both figures." },
        { q: "What happens after launch?", a: "The site is yours and runs without us. If you'd like someone to handle updates, backups and small changes, we quote that separately, and you can stop it when you like." },
      ],
    },
    {
      kind: "links",
      title: "Related work",
      items: [
        { label: "Website design in Nagpur", href: "/website-design-company-in-nagpur", note: "If the words and layout are the problem" },
        { label: "Web app development", href: "/web-app-development-company-in-nagpur", note: "Portals, dashboards and customer logins" },
        { label: "AI agents and automation", href: "/ai-automation-agency-in-nagpur", note: "What should happen after someone fills in the form" },
        { label: "SEO and AI search", href: "/seo-company-in-nagpur", note: "Includes a free check of your current site" },
        { label: "Rising Sun Electric", href: "/case-studies/rising-sun-electric", note: "A solar company's site, built on WordPress" },
        { label: "Linestory Studio", href: "/case-studies/linestory-studio", note: "An architect's portfolio, built on Next.js" },
      ],
    },
    {
      kind: "form",
      heading: "Get a fixed quote for the build",
      blurb: "Send your current address if you have one, and what's going wrong. If you already have a design, attach a link to it in the message.",
      services: ["Business Website", "WordPress", "Redesign / Rebuild", "E-commerce / Shopify", "Web Application", "Maintenance & Support", "Not sure yet"],
      source: "Web Development Company in Nagpur",
    },
  ],
  schema: { type: "Service", name: "Web development in Nagpur", serviceType: "Website development", fromPrice: 25000, local: true },
  updated: "2026-12-28",
};
