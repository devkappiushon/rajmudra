import type { PageContent } from "@/components/kit/types";
import { catalog } from "@/lib/pages/catalog";

export const page: PageContent = {
  path: "/solutions",
  name: "Products",
  meta: {
    title: "Business Software Products for Indian Firms and Schools",
    description: "Ten business software products built by Rajmudra in Nagpur, sorted by who they suit: startups, schools and associations, and local shops. See what's live.",
  },
  hero: {
    title: "Ten products of our own. Start with the one that fits.",
    lead: "Business software for bookings, members, alumni, online orders, events and projects. We built all of it, so if a product does most of the job, you only pay us to change the rest.",
    primary: { label: "Find your fit", href: "#contact" },
    secondary: { label: "Book a demo", href: "/book-a-demo" },
    pic: { scene: "bridge", name: "Ten products", ground: "teal" },
    facts: [
      { k: "Open to use today", v: "Meeticulous, The Parliament" },
      { k: "Launching soon", v: "Ticket Dino" },
      { k: "The others", v: "Ask for a demo" },
    ],
  },
  sections: [
    {
      kind: "products",
      title: "All ten, on one shelf",
      intro: "The two marked \"In use\" are live and you can open them now. For the rest, we'll show you the product on a call and tell you exactly how ready it is.",
      slugs: catalog.map((c) => c.slug),
    },
    {
      kind: "answer",
      q: "Should you buy a product or have software built?",
      a: "Use a ready product when your work follows a common pattern, such as taking bookings, collecting member fees or selling tickets. Have software built when your process is what sets you apart, or when staff copy the same data between tools. Rajmudra does both, and can adapt one of its own products to sit between the two.",
      points: ["Ready product: quicker to start, less to decide", "Adapted product: your name, your fields, your rules", "Custom software: from ₹1.5 lakh, shaped around your process", "Not sure: describe the job and we'll say which"],
    },
    {
      kind: "rows",
      title: "Startups and mid-size firms",
      intro: "You have a team, a few tools that don't talk to each other, and somebody maintaining a spreadsheet nobody else understands.",
      items: [
        { title: "Take bookings and get paid", body: "Meeticulous gives consultants, coaches and small practices a booking page with payment built in. Clients pick a time and pay, and your calendar fills without a phone call.", href: "/products/meeticulous" },
        { title: "Keep a building project in one place", body: "Archflow holds drawings, site issues, materials and tasks for architecture and construction studios, so the person on site opens the same drawing as the office.", href: "/products/archflow" },
        { title: "Build a sales list by area", body: "Leader takes a city and a category, collects the businesses on the map, removes repeats and marks which ones are missing a website or email.", href: "/products/leader" },
        { title: "Connect what you already have", body: "When no product fits, we write software around your process or add an AI agent to the tools you keep.", href: "/custom-software-ai-apps" },
      ],
    },
    {
      kind: "tiles",
      title: "Institutions and associations",
      intro: "Members come and go, committees change, and the records live on a former secretary's laptop. These keep the list with the institution.",
      items: [
        { title: "Run your association", body: "The Parliament is a member platform with groups, events and paid registration. It runs nnawca.org, which you can open now.", href: "/products/the-parliament", scene: "fort", ground: "sky" },
        { title: "Find your alumni", body: "Alluminaty gives a school or college an alumni directory it owns, with reunions, fees and fundraising.", href: "/products/alluminaty", scene: "school", ground: "marigold" },
        { title: "Follow Indian sport", body: "Indian Sports Club has players, fixtures in Indian time and a playing XI picker. It's in development and open to try.", href: "/products/indian-sports-club", scene: "cricket", ground: "cream" },
        { title: "Sell event seats", body: "Ticket Dino handles tickets, QR codes and gate check-in. It's launching soon, so ask about your date early.", href: "/products/ticket-dino", scene: "ticket", ground: "teal" },
      ],
    },
    {
      kind: "rows",
      title: "Local businesses and creators",
      intro: "Orders arrive on Instagram, payment screenshots arrive on WhatsApp, and the GST invoice gets made on Sunday.",
      items: [
        { title: "Open a store that takes UPI and COD", body: "EZShop is an online store with UPI, cards, cash on delivery and GST invoices, on your own domain.", href: "/products/ezshop" },
        { title: "Let your audience support you", body: "Coffee and Toffee is a page where fans can tip a creator or join a monthly plan, paying in rupees.", href: "/coffee-and-toffee" },
        { title: "Keep up with AI in marketing", body: "Marketing Bug is our newsletter project on what AI changes for people who do their own marketing.", href: "/products/marketing-bug" },
        { title: "Get a proper website first", body: "A clinic in Dharampeth or a workshop in Hingna may need a good website before any product. That starts at ₹25,000.", href: "/website-design-company-in-nagpur" },
      ],
    },
    {
      kind: "table",
      title: "Which product does what, and is it ready?",
      intro: "\"Ask for a demo\" means we've built it and will show it to you, but we won't claim it's open to the public.",
      head: ["You want to", "Product", "Made for", "Status"],
      rows: [
        ["Take paid bookings", "Meeticulous", "Consultants, coaches, tutors", "Live at meeticulous.com"],
        ["Run a member platform", "The Parliament", "Associations, alumni bodies", "Live, runs nnawca.org"],
        ["Sell event tickets", "Ticket Dino", "Event organisers", "Launching soon"],
        ["Manage alumni", "Alluminaty", "Schools and colleges", "Ask for a demo"],
        ["Sell products online", "EZShop", "Shops and small brands", "Ask for a demo"],
        ["Coordinate projects", "Archflow", "Architects, builders", "Ask for a demo"],
        ["Build lead lists", "Leader", "Sales teams", "Ask for a demo"],
        ["Accept tips", "Coffee and Toffee", "Creators", "Ask for a demo"],
        ["Follow Team India", "Indian Sports Club", "Fans", "In development, open to try"],
        ["Read about AI marketing", "Marketing Bug", "Marketers, owners", "Ask us"],
      ],
    },
    {
      kind: "faq",
      title: "Before you pick one",
      items: [
        { q: "Are all ten products live?", a: "No. Meeticulous and The Parliament are live today, and Ticket Dino is launching soon. For the other seven, ask us and we'll tell you what works now and what doesn't yet." },
        { q: "Can you change a product to suit us?", a: "Yes. We wrote the code, so we can change fields, languages, branding and rules. The changes are quoted before work starts, like any software project." },
        { q: "What do the products cost?", a: "It depends on the product. Meeticulous publishes its own pricing on meeticulous.com. For the others we quote after a short call, because the setup differs from one office to the next." },
        { q: "Who owns our data?", a: "You do. Your member list, customers, orders and bookings belong to you, and you can ask for a copy at any time." },
        { q: "Can you move our data from Excel or WhatsApp?", a: "Excel, usually yes. Send us a sample sheet and we'll check how clean it is. WhatsApp groups are harder: names and numbers can move, but old chats are rarely worth importing." },
        { q: "What if none of them fit?", a: "Then we'll say so. Custom software starts at ₹1.5 lakh, and sometimes the honest answer is a tool that somebody else already sells." },
      ],
    },
    {
      kind: "form",
      heading: "Tell us the job, not the product",
      blurb: "Describe what your team does by hand today. We'll suggest one of our products, a custom build, or neither.",
      services: ["Bookings and payments", "Members or alumni", "Online store", "Events and tickets", "Projects and drawings", "Custom software or AI", "Not sure yet"],
      source: "solutions-page",
    },
  ],
  updated: "2026-12-28",
};
