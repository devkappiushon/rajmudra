import type { PageContent } from "@/components/kit/types";

export const page: PageContent = {
  path: "/custom-software-ai-apps",
  name: "Custom software and AI apps",
  parent: { name: "Infrastructure", path: "/infrastructure" },
  meta: {
    title: "Custom Software Development with AI for Indian Firms",
    description: "Custom software development with AI for firms across India: internal tools, portals, dashboards and SaaS products. From ₹1.5 lakh, and you own the code.",
  },
  hero: {
    title: "Software shaped around how your firm works",
    lead: "We do custom software development with AI for companies across India. Internal tools, customer portals, dashboards and full products, built when the ready-made option has stopped fitting.",
    primary: { label: "Discuss your project", href: "#contact" },
    secondary: { label: "See starting prices", href: "/pricing" },
    pic: { scene: "database", name: "Custom software", ground: "sky" },
    look: "band",
    ground: "sky",
    facts: [
      { k: "Starts at", v: "₹1.5 lakh" },
      { k: "Quote", v: "fixed, before work starts" },
      { k: "Source code", v: "owned by you" },
    ],
  },
  sections: [
    {
      kind: "answer",
      q: "What is custom software development with AI?",
      a: "Custom software development with AI means building a tool for one company's own process, then adding AI where people would otherwise read, search, sort or write by hand. Rajmudra builds these systems for firms across India, starting at ₹1.5 lakh, with the source code and data owned by the client.",
    },
    {
      kind: "tiles",
      title: "Four kinds of software we build",
      items: [
        { title: "Internal tools", body: "The approval, stock check or job sheet that now lives in Excel and three WhatsApp groups.", ground: "marigold" },
        { title: "Portals", body: "One login where a dealer, client or parent can see their own orders, documents and dues.", ground: "teal" },
        { title: "Dashboards", body: "Today's sales, pending work and collections, read straight from the systems that hold them.", ground: "orange" },
        { title: "SaaS products", body: "Software you'll sell by subscription, with sign-up, billing and an admin side from the first version.", ground: "indigo" },
      ],
    },
    {
      kind: "rows",
      title: "Where AI earns its place",
      intro: "An AI button on every screen helps nobody. These three uses tend to save real reading and typing.",
      items: [
        { title: "Search over your own documents", body: "Ask a question in plain words and get an answer from your contracts, manuals or past proposals, with a link to the page it came from. If the answer isn't in the files, it should say so.", list: ["Staff see only files they're allowed to open", "Every answer shows its source"] },
        { title: "Drafting", body: "The first version of a proposal, a site report or a reply, made from your own format and the details already in the system. Your team edits a draft in place of a blank page." },
        { title: "Sorting and reading", body: "Incoming emails, forms, CVs or invoices are tagged, the key details pulled out, and each one sent to the right person. Unclear ones wait in a list for someone to check." },
      ],
    },
    {
      kind: "table",
      title: "Build or buy?",
      intro: "Buy first. Accounts, payroll and email are solved problems, and a subscription will serve you better than anything we could write. Build when the process is the thing that makes you different.",
      head: ["", "Ready-made software", "Custom software"],
      rows: [
        ["Start using it", "The same day or week", "After a build, usually released in parts"],
        ["Cost", "Lower at first, often charged per user every month", "Higher at first, then hosting and care"],
        ["Fit", "You adjust to the software", "The software follows your process"],
        ["Changes", "You wait for the vendor's plan", "You decide what comes next, and pay for it"],
        ["Ownership", "You rent it, and the vendor owns the code", "You own the code and the data"],
        ["Risk", "Prices or features can change", "It needs someone to maintain it"],
        ["Choose it when", "Many firms do this job the same way", "Your team keeps working around the tool you bought"],
      ],
      note: "A mix is common: keep the accounting package, build the one missing piece and connect the two.",
    },
    {
      kind: "steps",
      title: "Small first version, real users, then more",
      items: [
        { title: "Scope", body: "We list the users, the records and the three or four tasks that matter most. You approve the scope and a fixed quote." },
        { title: "Prototype", body: "Clickable screens, tried by the people who will use them. It's the cheapest time to find out something is wrong." },
        { title: "First release", body: "One team uses the core of it for real work. Old records are cleaned and moved across." },
        { title: "Extend", body: "Reports, more roles and AI features follow what people actually use. Each addition is quoted on its own." },
      ],
    },
    {
      kind: "products",
      title: "Software we've built for ourselves",
      intro: "We've faced the same choices about logins, payments, roles and reports in our own products. Meeticulous and The Parliament are live. Ask for a demo of the rest.",
      slugs: ["meeticulous", "the-parliament", "archflow", "alluminaty", "leader"],
    },
    {
      kind: "price",
      title: "What you pay for",
      intro: "The number of roles, connections and records to move affects the price more than the number of screens.",
      items: [
        { name: "A new system, first version", from: "₹1.5 lakh", includes: ["Written scope and clickable prototype", "Design, build and testing", "Launch and staff training", "Source code in your repository"], note: "Larger systems are split into stages, each with its own fixed quote." },
        { name: "AI added to software you have", from: "₹1.5 lakh", includes: ["A check of what your system lets us connect", "One task first, such as document search", "Testing on your own files", "Access rules that match your staff roles"], note: "If your current vendor blocks access, we'll tell you before you spend on a build." },
      ],
      note: "Hosting, AI usage and SMS or WhatsApp messages are billed separately at cost. We estimate them before you approve the build. Ongoing maintenance is optional, at a fee written in the quote.",
    },
    {
      kind: "faq",
      title: "Custom software questions",
      items: [
        { q: "How much does custom software cost in India?", a: "With us it starts at ₹1.5 lakh for a focused first version. The price rises with user roles, connections to other systems and the amount of old data to move. We quote a fixed amount for a written scope, so a change in scope is a separate decision with its own price." },
        { q: "Who owns the source code?", a: "You do. The code sits in your repository and the hosting and data are in your accounts. Whoever you hire, ask for this in the contract, because paying for software doesn't always mean you were given the code." },
        { q: "How long does custom software take to build?", a: "A small internal tool takes weeks and a product with several user types takes months. We release the most useful part first so you aren't waiting for everything. Your quote carries the dates." },
        { q: "Can you add AI to software we already have?", a: "Yes, if we can reach its data safely through an API, a database or regular exports. We often suggest a small trial on one task, such as searching past quotations, before changing the main system." },
        { q: "Will our documents be used to train AI models?", a: "That depends on the provider and the plan, so we check the terms before choosing one and show them to you. We look for business terms that exclude training on your data, and we send the model only what the task needs." },
        { q: "Can you take over a project another developer left?", a: "Often, yes. We first read the code and check who controls the accounts, then tell you whether it's better to continue or rebuild. You'll need access to the repository, hosting and database." },
        { q: "What happens after launch?", a: "Software needs security updates, backups and small fixes for as long as you use it. We can do that for a fee agreed in advance, or hand it to your own developers with notes." },
      ],
    },
    {
      kind: "links",
      title: "Closer to what you need?",
      items: [
        { label: "AI agents and automation", href: "/ai-automation-agency-in-nagpur", note: "When the job is replying, booking or updating records" },
        { label: "Web app development in Nagpur", href: "/web-app-development-company-in-nagpur", note: "Local projects, planned face to face" },
        { label: "Everything in Infrastructure", href: "/infrastructure", note: "How the pieces fit together" },
        { label: "Pricing", href: "/pricing", note: "Starting prices for all our work" },
      ],
    },
    {
      kind: "form",
      heading: "Tell us where the current tool stops fitting",
      blurb: "A few lines are enough: who uses it, what they do in it and what they do outside it. We'll reply within one business day.",
      services: ["Internal tool", "Customer or dealer portal", "Dashboard and reports", "SaaS product", "AI features in existing software", "Taking over a project", "Not sure yet"],
      source: "Custom Software page",
    },
  ],
  schema: { type: "Service", name: "Custom software and AI apps", serviceType: "Custom software development", fromPrice: 150000 },
  updated: "2026-12-28",
};
