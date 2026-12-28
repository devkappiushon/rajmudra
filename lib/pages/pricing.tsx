import type { PageContent } from "@/components/kit/types";

export const page: PageContent = {
  path: "/pricing",
  name: "Pricing",
  meta: {
    title: "Website, Software and Digital Marketing Prices in India",
    description: "Websites and stores from ₹25,000, software and AI from ₹1.5 lakh, monthly marketing from ₹20,000. See what changes the price and what's never hidden.",
  },
  hero: {
    title: "Know the price before the work starts",
    lead: "These are the lowest prices we take work at. Your own price comes as a fixed quote in writing, after we understand the job and before you pay anything.",
    primary: { label: "Ask for a quote", href: "#contact" },
    secondary: { label: "Book a call", href: "/book-a-demo" },
    pic: { scene: "ledger", name: "Fixed quote", ground: "marigold" },
    facts: [
      { k: "Websites and stores", v: "from ₹25,000" },
      { k: "Software and AI", v: "from ₹1.5 lakh" },
      { k: "Monthly work", v: "from ₹20,000 a month" },
    ],
  },
  sections: [
    {
      kind: "price",
      title: "Where each kind of work begins",
      items: [
        {
          name: "Websites and stores",
          from: "₹25,000",
          unit: "per project",
          includes: ["Design for phone and desktop", "Enquiry form or WhatsApp button", "Page titles, descriptions and sitemap for search", "Domain, hosting and code in your name"],
          note: "A Shopify store or a larger site costs more than a five-page one.",
        },
        {
          name: "Software and AI systems",
          from: "₹1.5 lakh",
          unit: "per project",
          includes: ["A written list of what will be built", "Working versions you can try at each stage", "Logins, roles and data set up for your team", "Source code and data owned by you"],
          note: "Covers web apps, internal tools, AI agents and automation.",
        },
        {
          name: "Monthly work",
          from: "₹20,000",
          unit: "a month",
          includes: ["SEO, social media, ads or content", "A plan agreed at the start of the month", "A plain report at the end of it", "Your ad and social accounts stay yours"],
          note: "Ad spend is separate and goes from you straight to Google or Meta.",
        },
      ],
      note: "All prices are before GST, which is added as applicable. Films, brand identity and animation are quoted after a call, because a one-day shoot and a week of animation have nothing in common.",
    },
    {
      kind: "answer",
      q: "How much does a website or software project cost?",
      a: "At Rajmudra in Nagpur, websites and online stores start at ₹25,000, and custom software and AI systems start at ₹1.5 lakh. Monthly SEO, social media or ads work starts at ₹20,000 a month, with ad spend separate. The final figure depends on the number of pages, features and connected systems.",
    },
    {
      kind: "table",
      title: "What moves a quote up or down",
      intro: "If your budget is tight, this is the table to argue with. Cutting one row often saves more than bargaining on the total.",
      head: ["What we ask", "Costs less", "Costs more"],
      rows: [
        ["Who writes the words?", "You send finished text and photos", "We write, shoot or translate"],
        ["How many kinds of page?", "Five pages sharing two layouts", "Every page designed separately"],
        ["Does money change hands?", "Enquiries only", "UPI, cards, refunds and GST invoices"],
        ["Who logs in?", "Only you, to edit pages", "Staff, branches and customers with different access"],
        ["What must it connect to?", "Nothing, or one common tool", "Tally, a CRM, WhatsApp or an old database"],
        ["What state is the data in?", "One clean Excel sheet", "Years of registers, sheets and duplicates"],
        ["When do you need it?", "A date with some room", "A fixed launch date close by"],
      ],
    },
    {
      kind: "steps",
      title: "How your quote gets made",
      items: [
        { title: "You tell us the problem", body: "Use the form, a call or WhatsApp. \"We lose enquiries after 7pm\" is a better start than a list of features." },
        { title: "We ask until it's clear", body: "One call is enough for most websites. Software may need a look at the sheets and tools you use now." },
        { title: "You get it in writing", body: "The quote lists what's included, what isn't, the milestones, and the payment tied to each one." },
        { title: "You decide", body: "Take it to your partner or your board. Nothing begins, and nothing is billed, until you say yes." },
      ],
    },
    {
      kind: "rows",
      title: "Costs we never slip in quietly",
      intro: "A cheap quote can turn expensive in its second year. These are the usual reasons. If any of them applies to you, it will have its own line in our quote.",
      items: [
        { title: "Things you pay every year", body: "Domain renewal, hosting and paid plugins or apps. We'll tell you the yearly amount before you choose them, and the accounts stay in your name." },
        { title: "Charges per use", body: "Payment gateway fees on each sale, WhatsApp and SMS charges, and AI model usage. These go to the companies that provide them and grow with your traffic, so we estimate them with you." },
        { title: "Ad spend", body: "Our monthly fee pays for running the ads. The money shown to Google or Meta is yours, billed to your card, and you can see all of it." },
        { title: "Work you add later", body: "New ideas halfway through are normal. Each one gets a price and a yes from you before it's built." },
        { title: "GST", body: "Our prices are before tax, and GST is added as applicable. Send your GSTIN and billing address before the invoice so your accountant can claim input credit.", href: "/legal/company" },
      ],
    },
    {
      kind: "split",
      title: "You pay as the work is done",
      body: [
        "Project work is split into milestones. Each has something you can look at: an approved design, a working version, the finished site on your own domain. The quote says what each milestone costs, so you always know what you've paid for.",
        "Monthly work is billed by the month. There's no lock-in.",
      ],
      list: ["Every milestone and amount is in the quote", "You see the work before you pay for that stage", "A GST invoice for each payment"],
      pic: { scene: "drawing", name: "By milestone", ground: "sky" },
      flip: true,
    },
    {
      kind: "faq",
      title: "Money questions",
      items: [
        { q: "Why isn't there one fixed price for a website?", a: "Because a five-page site for a clinic and a 300-product store are different jobs. The starting price tells you if we're in your range. The quote tells you the real number, and that number doesn't move unless the work does." },
        { q: "Do your prices include GST?", a: "No. GST is added to the prices on this page as applicable, and it appears as its own line on the quote and the invoice." },
        { q: "What will I pay after launch?", a: "At the least, your domain and hosting. Support, new features and marketing are optional, and each is quoted separately. If you want none of them, the site is still yours and keeps working." },
        { q: "We've been quoted ₹10,000 elsewhere. Why pay more?", a: "You may not need to. If a template with your name on it is enough, that price can be fair. Ask who owns the domain, who can edit the site and what renewal costs in year two. Then compare." },
        { q: "Can we start small and add more?", a: "Yes, and it's often the better plan. A good first stage solves one problem fully. We'll show you what can wait and quote it when you want it." },
        { q: "Do you charge for the first call or the quote?", a: "No. The first conversation and the quote are free, and you don't have to go ahead." },
        { q: "What about refunds?", a: "Refund terms for our subscription products are on the refunds page. For project work, the milestones in your quote set out what is due and when, so read that section before you sign and ask us about anything unclear." },
      ],
    },
    {
      kind: "links",
      title: "See what goes into the work",
      items: [
        { label: "Website design in Nagpur", href: "/website-design-company-in-nagpur", note: "From ₹25,000" },
        { label: "Shopify stores", href: "/shopify-development-company-in-nagpur", note: "From ₹25,000" },
        { label: "Custom software and AI apps", href: "/custom-software-ai-apps", note: "From ₹1.5 lakh" },
        { label: "AI agents and automation", href: "/ai-automation-agency-in-nagpur", note: "From ₹1.5 lakh" },
        { label: "SEO and AI search", href: "/seo-company-in-nagpur", note: "From ₹20,000 a month" },
        { label: "Video and ad films", href: "/video-production-company-in-nagpur", note: "Quoted after a call" },
      ],
    },
    {
      kind: "form",
      heading: "Ask for a quote",
      blurb: "Tell us what you need and, if you can, the budget you have in mind. We'll say what fits inside it.",
      services: ["Website or online store", "Custom software or web app", "AI agent or automation", "SEO, social media or ads", "Video, brand or animation", "Not sure yet"],
      source: "pricing-page",
    },
  ],
  updated: "2026-12-28",
};
