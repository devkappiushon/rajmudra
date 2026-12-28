import type { PageContent } from "@/components/kit/types";

export const page: PageContent = {
  path: "/products/indian-sports-club",
  name: "Indian Sports Club",
  parent: { name: "Solutions", path: "/solutions" },
  meta: {
    title: "Sports club management software: Indian Sports Club",
    description:
      "Indian Sports Club is sports club management software in development in Nagpur. Fixtures, season fees, grounds and memberships in one place. Ask for a demo.",
  },
  hero: {
    kicker: "Indian Sports Club, for club secretaries",
    title: "Software for the person who runs the club",
    lead: "Every club has one: they collect the season fees, book the ground and post Sunday's fixtures. Indian Sports Club puts those jobs in one place, so they don't all live on one person's phone.",
    primary: { label: "Ask for a demo", href: "#contact" },
    secondary: { label: "Ask on WhatsApp", href: "https://wa.me/917904109359" },
    pic: { scene: "cricket", name: "Match day", ground: "sky" },
    facts: [
      { k: "For", v: "Clubs, academies, leagues" },
      { k: "Payments", v: "In rupees, through Razorpay" },
      { k: "Status", v: "In development" },
    ],
  },
  sections: [
    {
      kind: "answer",
      q: "What does sports club management software do?",
      a: "It keeps a club's members, fees, fixtures and ground bookings in one system in place of registers, spreadsheets and chat groups. Indian Sports Club is Rajmudra's version for clubs in India, now in development. It is designed for any team sport, with fees collected in rupees through Razorpay.",
    },
    {
      kind: "tiles",
      title: "What it covers",
      intro: "Built around the jobs a club secretary repeats every week.",
      items: [
        { title: "Fixtures and results", body: "Put up the schedule, enter the score after the match and let the points table follow from it.", ground: "teal" },
        { title: "Season fees", body: "Set the fee for a season or a month. Members pay online, and you can see whose payment is still due.", ground: "marigold" },
        { title: "Ground and court slots", body: "Members pick a free slot. Once it is taken, nobody else can book the same hour.", ground: "sky" },
        { title: "Members and teams", body: "One member list, with squads for each age group or sport and a record of who belongs where.", ground: "indigo" },
        { title: "Tournaments", body: "Take team entries with the entry fee, then draw up the matches from the teams that have paid.", ground: "orange" },
        { title: "Roles", body: "The treasurer sees the money, a coach sees the squad, and a member sees their own details.", ground: "magenta" },
      ],
    },
    {
      kind: "table",
      title: "A week at the club, before and after",
      intro: "An example, based on how a club with one ground and a few teams usually works.",
      head: ["Day", "With a register and WhatsApp", "With Indian Sports Club"],
      rows: [
        ["Monday", "Ask in the group who hasn't paid", "Open the list of fees still due"],
        ["Wednesday", "Two teams turn up for the same 6 pm slot", "The slot shows as taken after the first booking"],
        ["Friday", "Type out the weekend fixtures again because a time changed", "Change the time once, on the fixture"],
        ["Sunday", "Work out the points table by hand", "Enter the scores and the table updates"],
        ["Month end", "Match UPI screenshots with names", "Each payment is already against a member"],
      ],
    },
    {
      kind: "split",
      flip: true,
      title: "You can shape it now",
      body: [
        "The software is still being built, which is useful if your club does things its own way. A badminton hall sells hours. A football academy bills parents each month. A cricket league cares about entries and net run rate.",
        "Show us your current register or spreadsheet. We'll show you what works today, what doesn't yet, and what it would take to fit your club.",
      ],
      pic: { scene: "ledger", name: "Fee register", ground: "marigold" },
      cta: { label: "Show us your register", href: "#contact" },
    },
    {
      kind: "faq",
      title: "What clubs ask",
      items: [
        { q: "Can our club start using it now?", a: "Not yet on your own. Indian Sports Club is in development and we show it by demo. If the parts you need are ready, we'll discuss a start with you. If they aren't, we'll tell you." },
        { q: "What will it cost?", a: "The price isn't fixed yet. It will depend on the size of the club and the parts you use, and you'll have it in writing before you commit. Razorpay charges its own fee on each online payment." },
        { q: "Which sports does it work for?", a: "Any sport with teams, matches or bookable courts, such as cricket, football, kabaddi, hockey and badminton. Scoring rules differ, so ask us to show your sport in the demo." },
        { q: "Some members pay in cash. Is that a problem?", a: "It's a normal situation, so bring it up in the demo. We want to see how you record cash today and agree how it should appear next to online payments." },
        { q: "Who owns the member list?", a: "Your club does. Member names, phone numbers and payment records are yours, and you can ask for a copy. For junior players, get a parent's permission before you store their details in any software." },
      ],
    },
    {
      kind: "links",
      title: "Related",
      items: [
        { label: "The Parliament", href: "/products/the-parliament", note: "Member platform for associations" },
        { label: "Ticket Dino", href: "/products/ticket-dino", note: "Sell entry to a final or a sports day" },
        { label: "Custom software and AI apps", href: "/custom-software-ai-apps", note: "For a league with its own rules" },
        { label: "All our products", href: "/solutions", note: "The ten we build ourselves" },
      ],
    },
    {
      kind: "form",
      heading: "Ask for a demo",
      blurb: "Tell us your sport, roughly how many members you have and which job takes the most time.",
      services: ["Sports club", "Academy or coaching centre", "League or tournament", "Ground or court owner"],
      source: "Indian Sports Club",
    },
  ],
  schema: { type: "SoftwareApplication", name: "Indian Sports Club" },
  updated: "2026-12-28",
};
