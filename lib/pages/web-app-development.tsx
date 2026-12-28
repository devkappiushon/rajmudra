import type { PageContent } from "@/components/kit/types";
import { site } from "@/lib/site";

export const page: PageContent = {
  path: "/web-app-development-company-in-nagpur",
  name: "Web app development",
  parent: { name: "Infrastructure", path: "/infrastructure" },
  meta: {
    title: "Web App Development Company in Nagpur, from ₹1.5 Lakh",
    description: "Web app development company in Nagpur. We plan, design and build portals, dashboards and booking systems, with a fixed quote and code you own. Meet us first.",
  },
  hero: {
    title: "Web apps built in Nagpur, planned across a table",
    lead: "We're a web app development company in Nagpur. Bring the register, the Excel sheet or the idea to our office at Mate Square, and we'll work out what the app has to do before anyone talks about code.",
    primary: { label: "Plan your web app", href: "#contact" },
    secondary: { label: "WhatsApp us", href: `https://wa.me/${site.contact.whatsappDigits}` },
    pic: { scene: "laptop", name: "Web apps", ground: "marigold" },
    look: "band",
    ground: "marigold",
    facts: [
      { k: "Starts at", v: "₹1.5 lakh" },
      { k: "Office", v: "Eureka Coworking, Mate Square" },
      { k: "Hours", v: "Mon to Sat, 10:00 to 19:00" },
    ],
  },
  sections: [
    {
      kind: "answer",
      q: "What is the difference between a website and a web app?",
      a: "A website is mainly there to be read. A web app is there to be used: people log in, enter information, make payments and see their own records, all in a browser. Rajmudra builds web apps in Nagpur from ₹1.5 lakh, while a business website starts at ₹25,000.",
    },
    {
      kind: "table",
      title: "Which one do you need?",
      intro: "An app is the wrong purchase if a good website and a booking link would do the job. Check here first.",
      head: ["If you want people to", "You need", "Starts at"],
      rows: [
        ["Find you, trust you and call", "A website", "₹25,000"],
        ["Buy products and pay online", "An online store", "₹25,000"],
        ["Pick a time slot and pay for it", "A ready-made booking tool, such as our own Meeticulous", "See meeticulous.com"],
        ["Log in and see their own fees, orders or files", "A web app", "₹1.5 lakh"],
        ["Run daily work from one screen, with different access for each person", "A web app", "₹1.5 lakh"],
        ["Use it from the Play Store or App Store, often without internet", "A mobile app, which is a separate project", "Ask us"],
      ],
      note: "Most web apps can be added to a phone's home screen from the browser, so many businesses don't need a store app at the start.",
    },
    {
      kind: "tiles",
      title: "Four web apps from our own workshop",
      intro: "These are our products, so we can open them in front of you and explain why each part works the way it does. The first two are live. Archflow and Ticket Dino we can show as a demo.",
      items: [
        { title: "Meeticulous", body: "Clients book a slot, pay by UPI and get reminders. The host sees one calendar.", href: "/products/meeticulous", scene: "clock", ground: "marigold" },
        { title: "The Parliament", body: "Members, paid events and records for an institution. It runs nnawca.org, a Nagpur school's alumni network.", href: "/products/the-parliament", scene: "fort", ground: "teal" },
        { title: "Archflow", body: "Drawings, site issues and materials for an architect's project in one workspace.", href: "/products/archflow", scene: "drawing", ground: "orange" },
        { title: "Ticket Dino", body: "Event tickets with a QR code that is checked at the gate. Launching soon.", href: "/products/ticket-dino", scene: "ticket", ground: "sky" },
      ],
    },
    {
      kind: "split",
      title: "What to bring to the first meeting",
      body: [
        "You don't need a specification. The papers and files your team uses today tell us more. If you'd rather we saw the work itself, we can visit your office, shop or site in the city.",
        "By the end of the meeting we should both know who will use the app, what they'll do in it first and whether it's worth building.",
      ],
      list: ["The register, form or Excel sheet in use now", "One real order, admission or job, start to finish", "Names of the people who'll use it, and what each may see", "Any software it must connect to, such as billing or payments"],
      pic: { scene: "desk", name: "Bring this", ground: "teal" },
      flip: true,
    },
    {
      kind: "table",
      title: "Time and price by type of web app",
      intro: "The times are planning guides to help you budget, counted from the day the scope is approved. Your quote will give fixed dates and a fixed price.",
      head: ["Type", "An example", "Plan for", "Price"],
      rows: [
        ["Focused tool, one or two roles", "A service centre's job cards and status updates", "4 to 8 weeks", "from ₹1.5 lakh"],
        ["Portal with logins and payments", "A coaching class with fees, attendance and notices", "8 to 14 weeks", "Quoted after scope"],
        ["Product you'll sell to others", "A subscription app with sign-up, plans and an admin side", "3 to 6 months for a first version", "Quoted in stages"],
      ],
      note: "Slow replies, unclear approvals and messy old data delay projects more often than code does. Naming one person on your side to decide helps a lot.",
    },
    {
      kind: "rows",
      title: "How we build them",
      items: [
        { title: "Design for the phone in hand", body: "Your staff may use it at a counter, in a godown or on a site with weak signal. We design for a mid-range Android phone first, then for the office computer." },
        { title: "Logins and access", body: "Each person sees what their role needs. An owner sees the totals, a branch sees its own entries." },
        { title: "Payments and paperwork", body: "UPI and cards through Razorpay, receipts, GST invoices and Excel exports, where your scope calls for them." },
        { title: "A common, well-known toolset", body: "We mostly use Next.js, TypeScript and PostgreSQL. They're widely used, so you can find another developer who knows them." },
      ],
    },
    {
      kind: "faq",
      title: "Questions to settle first",
      items: [
        { q: "How much does web app development cost in Nagpur?", a: "Our web apps start at ₹1.5 lakh. That covers a focused app with design, build, testing and launch. Payments, more roles, connections to other software and moving old data add to it. You get a fixed written quote before work starts." },
        { q: "How do I choose a web app development company in Nagpur?", a: "Ask to use something they've built, not only see pictures of it. Then ask who will own the code and accounts, what is left out of the price, and who fixes a fault after launch. Get those answers in writing." },
        { q: "Can we meet in person?", a: "Yes. We work from Eureka Coworking at Mate Square, Monday to Saturday, 10:00 to 19:00. Message us first so the right person is there. The rest of the project can run over calls and a private link where you try each new part." },
        { q: "Can you turn our Excel sheet into a web app?", a: "Yes, it's a good starting point because the columns already show how you work. We clean the data, agree who can edit what, and move the old rows across. Excel export stays, since your accountant will still ask for it." },
        { q: "Do I also need an Android or iPhone app?", a: "Usually not in the beginning. A web app opens on any phone through a link and updates for everyone at once. Consider a store app later if people need it offline or it must use features only a phone app can reach." },
        { q: "What if something breaks after launch?", a: "Tell us and we'll look into it. What counts as a fix, how long that cover lasts and the fee for ongoing care are written in your quote, so there's no argument later." },
      ],
    },
    {
      kind: "links",
      title: "If a web app isn't quite it",
      items: [
        { label: "Website design in Nagpur", href: "/website-design-company-in-nagpur", note: "When people mainly need to find and trust you" },
        { label: "Shopify stores", href: "/shopify-development-company-in-nagpur", note: "When you want to sell products online" },
        { label: "AI agents and automation", href: "/ai-automation-agency-in-nagpur", note: "When the problem is slow replies and data entry" },
        { label: "Custom software with AI", href: "/custom-software-ai-apps", note: "Build or buy, compared, for firms across India" },
      ],
    },
    {
      kind: "form",
      heading: "Tell us what the app should do",
      blurb: "Write it the way you'd explain it to a new employee. We'll reply within one business day with questions, or a time to meet.",
      services: ["Web application", "Dashboard", "Customer portal", "SaaS product", "Internal tool", "Maintenance and support", "Not sure yet"],
      source: "Web App Development",
    },
  ],
  schema: { type: "Service", name: "Web app development", serviceType: "Web application development", fromPrice: 150000, local: true },
  updated: "2026-12-28",
};
