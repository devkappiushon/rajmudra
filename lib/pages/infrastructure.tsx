import type { PageContent } from "@/components/kit/types";

export const page: PageContent = {
  path: "/infrastructure",
  name: "Infrastructure",
  meta: {
    title: "AI-First Digital Infrastructure Company in Nagpur, India",
    description: "We build the systems a business runs on: AI agents, custom software, web apps, websites and stores. Fixed quote first, and you own everything we build.",
  },
  hero: {
    kicker: "Rajmudra Infrastructure",
    title: "The servers, software and data your business runs on",
    lead: "Rajmudra is an AI-first digital infrastructure company in Nagpur. We build the websites, software, databases and automations that handle your enquiries, orders, payments and records, and we let AI do the work your team repeats every day.",
    primary: { label: "Tell us what's slow", href: "#contact" },
    secondary: { label: "See client work", href: "/case-studies" },
    pic: { scene: "server", name: "Infrastructure", ground: "marigold" },
    facts: [
      { k: "Websites and stores", v: "from ₹25,000" },
      { k: "Software and AI systems", v: "from ₹1.5 lakh" },
      { k: "Code, data and accounts", v: "in your name" },
    ],
  },
  sections: [
    {
      kind: "answer",
      q: "What is digital infrastructure for a business?",
      a: "Digital infrastructure is the servers, software, data, automations and websites a business depends on every day to take enquiries, orders and payments. Rajmudra builds and connects these systems for companies and institutions in India, and uses AI for repeat jobs such as replying to enquiries, sorting documents and entering data.",
      points: [
        "Servers: the hosting your website and software run on, with backups",
        "Data: one database for customers, orders and payments",
        "Software: the screens your team and customers use",
        "Automations: programs and AI agents that move work between them",
      ],
    },
    {
      kind: "tiles",
      title: "Systems that do the work",
      intro: "These run on a server in the background. Your customers may never see them, but they notice when a reply is quick and an order isn't lost.",
      items: [
        { title: "AI agents and automation", body: "Answers enquiries at 11 pm, fills in the CRM and drafts the follow-up. A person approves whatever matters.", href: "/ai-automation-agency-in-nagpur", scene: "chip", ground: "marigold" },
        { title: "Custom software and AI apps", body: "Internal tools, portals and products shaped around how your firm already works, for teams anywhere in India.", href: "/custom-software-ai-apps", scene: "computer", ground: "sky" },
        { title: "Web apps", body: "Software that opens in a browser, with logins, roles and payments. Planned in person if you're in Nagpur.", href: "/web-app-development-company-in-nagpur", scene: "laptop", ground: "orange" },
      ],
    },
    {
      kind: "rows",
      title: "Systems your customers meet first",
      intro: "The front of the business has to be quick, clear and easy to find.",
      items: [
        { title: "Website design", href: "/website-design-company-in-nagpur", body: "Pages planned around the questions a buyer asks before calling you. We write, design and lay them out for the phone first." },
        { title: "Website development", href: "/web-development-company-in-nagpur", body: "The build itself: loading speed, forms that reach you, editing without a developer, and a careful move from your old site." },
        { title: "Shopify stores", href: "/shopify-development-company-in-nagpur", body: "A store with UPI, cash on delivery and shipping set up, for a new brand or a shop that has been selling on Instagram so far." },
        { title: "Google and AI search", href: "/seo-company-in-nagpur", body: "More people now ask ChatGPT or read Google's AI answer before they open a site. We structure your pages so search engines and AI tools can read and quote them." },
      ],
    },
    {
      kind: "table",
      title: "What we look at first",
      intro: "We don't start by asking which software you want. We ask to see an ordinary working day, and these five questions tell us most of what we need.",
      head: ["We ask", "A common answer", "What usually fixes it"],
      rows: [
        ["Where does a new enquiry land?", "WhatsApp, a personal phone, a form inbox and Instagram, with no single list", "One inbox and one lead list, with an agent sending the first reply"],
        ["What gets typed twice?", "Order details copied from chat to Excel, then again into the billing software", "A connection between the two, so the entry is made once"],
        ["Who has the real numbers?", "One person, in one spreadsheet, on one laptop", "A shared dashboard that reads from the source"],
        ["What stops when someone is on leave?", "Approvals, stock checks or fee follow-ups", "The steps written into a simple internal tool"],
        ["Which accounts are in your name?", "The domain or hosting belongs to an old vendor", "We help you move ownership before building anything new"],
      ],
      note: "Sometimes the answer is a ready-made tool at a small monthly fee. If that's what you need, we'll say so.",
    },
    {
      kind: "steps",
      title: "How a build runs",
      intro: "You see working screens early, while a change still costs little.",
      items: [
        { title: "Map the work", body: "We sit with the people who do the job, follow one order or enquiry from start to finish, and mark where time goes." },
        { title: "Fix the scope and price", body: "You get a written scope, a fixed quote and a list of what is left out. Work starts only after you approve it." },
        { title: "Build in the open", body: "You get a private link and try each part as it's finished, with your own data, and tell us what to change." },
        { title: "Switch over, then watch", body: "We train your team, run old and new side by side where a mistake would hurt, and fix what real use turns up." },
      ],
    },
    {
      kind: "split",
      dark: true,
      flip: true,
      title: "You hold the keys",
      body: [
        "If you left us tomorrow, everything should keep running. So accounts are opened in your company's name and we work inside them as invited users.",
        "Another developer can take over from the same code and notes we use ourselves.",
      ],
      list: ["Source code, in your own repository", "Domain, hosting and app accounts", "Customer data, with an export you can open in Excel", "Written notes on how the system works"],
      pic: { scene: "key", name: "Yours", ground: "orange" },
    },
    {
      kind: "products",
      title: "We run our own systems too",
      intro: "Meeticulous takes bookings and payments for independent professionals. The Parliament runs nnawca.org, the alumni network of a school in Nagpur. Both are live and you can open them. The others here are built or in development, and we can show you a demo.",
      slugs: ["meeticulous", "the-parliament", "ezshop", "archflow", "leader"],
    },
    {
      kind: "rows",
      title: "Who this suits",
      items: [
        { title: "Startups and mid-size firms", body: "You have a team, a process that works and too many people holding it together by hand. We build the product or the internal system and can stay on to run it." },
        { title: "Institutions and associations", body: "A school office or member body with fees, events and records spread over registers and Excel. You need something the next committee can also use." },
        { title: "Local businesses in Nagpur", body: "A clinic in Dharampeth or a dealer in Wardhaman Nagar rarely needs custom software on day one. A good website and quick replies on WhatsApp usually come first." },
        { title: "Who it doesn't suit", body: "If the process changes every week, wait. Software fixes a way of working in place, and it's costly to do that before you've settled on one." },
      ],
    },
    {
      kind: "faq",
      title: "Questions before you start",
      items: [
        { q: "What does AI-first mean in practice?", a: "It means we check whether AI can do a repeat job before we design screens for a person to do it. If a message can be read, sorted and answered from your own approved information, an agent handles it. Work that needs judgement, money or a signature stays with your team." },
        { q: "How much does a digital infrastructure project cost?", a: "Websites and stores start at ₹25,000, and software and AI systems start at ₹1.5 lakh. You get a fixed written quote before work begins. Running costs such as hosting, messages and AI usage are listed separately, so you can see both numbers before deciding." },
        { q: "Do we have to replace the software we already use?", a: "No. We connect to what works and replace only the part that is holding you up. Many tools offer an API, which is a safe way for one program to talk to another. If yours doesn't, we'll tell you what is possible with exports or imports." },
        { q: "Which system should we build first?", a: "Start with the job that is repeated most often and has the clearest rules. For many firms that is replying to enquiries or moving details between two tools. One finished system in daily use teaches you more than a large plan." },
        { q: "Do you work with companies outside Nagpur?", a: "Yes. We're based at Mate Square in Nagpur and work with clients across India over video calls and shared project links. If you're in the city, we can come and watch the work being done." },
        { q: "Who looks after the system once it is live?", a: "You choose. We can maintain and improve it for a fee agreed in the quote, or hand it over to your own team with the code, accounts and notes." },
      ],
    },
    {
      kind: "links",
      title: "Keep reading",
      items: [
        { label: "Prices and what they include", href: "/pricing", note: "Starting prices for both sides of Rajmudra" },
        { label: "Client work", href: "/case-studies", note: "Sites you can open and check" },
        { label: "All ten products", href: "/solutions", note: "What each one does and where it stands" },
        { label: "Our multimedia agency", href: "/multimedia-agency", note: "Films, design, social media and ads" },
      ],
    },
    {
      kind: "form",
      heading: "What does your team still do by hand?",
      blurb: "Describe one job that eats time every week. We'll reply within one business day with what we'd look at first.",
      services: ["AI agents and automation", "Custom software or AI app", "Web app", "Website", "Online store", "Google and AI search", "Not sure yet"],
      source: "Infrastructure page",
    },
  ],
  schema: { type: "Service", name: "Digital infrastructure", serviceType: "Digital infrastructure, software and AI development", local: true },
  updated: "2026-12-28",
};
