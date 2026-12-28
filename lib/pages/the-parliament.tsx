import type { PageContent } from "@/components/kit/types";

export const page: PageContent = {
  path: "/products/the-parliament",
  name: "The Parliament",
  parent: { name: "Solutions", path: "/solutions" },
  updated: "2026-12-28",
  meta: {
    title: "Membership Management Software for Associations in India",
    description: "The Parliament is membership management software for associations, alumni bodies and institutions in India: directory, dues, events, groups and notices.",
  },
  schema: { type: "SoftwareApplication", name: "The Parliament" },
  hero: {
    kicker: "The Parliament, a member platform by Rajmudra",
    title: "Run your association from one place, under its own name",
    lead: "Membership management software for associations, alumni bodies and institutions. The member list, annual dues, events and notices move out of Excel, UPI screenshots and WhatsApp.",
    primary: { label: "Book a demo", href: "/book-a-demo" },
    secondary: { label: "See nnawca.org", href: "https://nnawca.org" },
    pic: { src: "/products/parliament-nnawca.png", alt: "The public home page of nnawca.org, which runs on The Parliament", width: 1600, height: 860 },
    look: "screen",
    ground: "teal",
    facts: [
      { k: "Status", v: "Live" },
      { k: "Runs", v: "nnawca.org, Nagpur" },
      { k: "Works on", v: "any phone or computer browser" },
    ],
  },
  sections: [
    {
      kind: "answer",
      q: "What does membership management software do for an association?",
      a: "Membership management software keeps an association's member records, dues, events and communication in one system. The Parliament, built by Rajmudra in Nagpur, gives each member a login and profile, collects membership fees online through Razorpay, runs event registration, and lets office bearers approve members and send notices according to their role.",
    },
    {
      kind: "split",
      title: "Working today at NNAWCA",
      body: [
        "NNAWCA is the Nagpur Navodaya Alumni Welfare and Charitable Association, the alumni body of JNV Nagpur. Its site, nnawca.org, runs on The Parliament.",
        "You can open it now. The events, gallery and membership pages are public, while the member side sits behind a login.",
      ],
      pic: { src: "/products/parliament-nnawca.png", alt: "The public home page of nnawca.org, the JNV Nagpur alumni network, which runs on The Parliament", width: 1600, height: 860 },
      flip: true,
      cta: { label: "Visit nnawca.org", href: "https://nnawca.org" },
    },
    {
      kind: "rows",
      title: "What your office gets",
      intro: "Think of a secretary, a treasurer and a volunteer who handles events. Each one has work here.",
      items: [
        { title: "A member register that stays current", body: "Bring your list in from a CSV file (a plain spreadsheet export). Members then keep their own profiles up to date, and others can find them in a searchable directory.", list: ["CSV import with email invites", "Sign-in with Google or a password"] },
        { title: "Dues without screenshots", body: "Set up membership tiers and what each one allows. Members pay by UPI, card or netbanking through Razorpay, and the system records the renewal date and issues the invoice.", list: ["Tiers you define", "Renewals, expiry and receipts"] },
        { title: "Events from invite to attendance", body: "Take RSVPs or paid registrations for an AGM, a seminar or an annual dinner. Mark people present at the door and ask for feedback afterwards." },
        { title: "Notices that can be found again", body: "Posts stay in a searchable feed, so the circular from March is still there in October. Urgent ones can also go by email, or on WhatsApp to members who agreed to receive them." },
        { title: "Groups for committees and chapters", body: "Give each city chapter or committee its own space, public or private, with its own posts and events and its own person in charge." },
        { title: "Control over who does what", body: "The person handling complaints doesn't need to see payments. Give each office bearer a role, review reported posts in one queue, and check the log to see which admin did what.", list: ["Warnings and suspensions", "A log of admin actions"] },
      ],
    },
    {
      kind: "table",
      title: "WhatsApp groups and Excel, or The Parliament?",
      intro: "A group of forty people who mostly chat should stay on WhatsApp. The case for a member platform begins when there is money and a register to look after.",
      head: ["", "WhatsApp and Excel", "The Parliament"],
      rows: [
        ["Cost to start", "Free", "A quoted setup"],
        ["Members already have it", "Yes", "No, each member signs in once"],
        ["Chat privacy", "End-to-end encrypted", "Stored on the server, so admins can act on reports"],
        ["Who has paid this year", "Match screenshots to a sheet", "Shown against each member"],
        ["Finding a member by city or profession", "Ask in the group", "Search the directory"],
        ["Handing over to a new committee", "Pass on files and phone numbers", "Change the roles, the records stay"],
        ["Old notices", "Scroll up", "Search the feed"],
      ],
    },
    {
      kind: "tiles",
      title: "Who it's for",
      items: [
        { title: "Trade and professional bodies", body: "Annual members, a directory that brings them work, and events with paid entry.", ground: "marigold" },
        { title: "Alumni associations", body: "Batches spread over many cities, membership fees, reunions and giving back to the school.", ground: "indigo" },
        { title: "Institutions and societies", body: "An office that answers to a committee and needs clean records when the committee changes.", ground: "orange" },
      ],
    },
    {
      kind: "faq",
      title: "What committees ask us",
      items: [
        { q: "How much does The Parliament cost?", a: "It's quoted after a short demo, because the work depends on how many members you have, the state of your records and which parts you need. You get a fixed figure in writing before anything starts." },
        { q: "Can members pay annual fees online?", a: "Yes. They pay in rupees through Razorpay by UPI, card or netbanking. The payment is recorded against the member with an invoice, and the system tracks when the membership expires." },
        { q: "Do members have to download an app?", a: "No. It opens in a browser, and members can add it to their phone's home screen, where it behaves like an app." },
        { q: "Can we bring our existing member list?", a: "Yes, from a CSV file, which Excel and Google Sheets can both export. Each person gets an email invite to set a password. Cleaning up duplicates first saves everyone time, and we can help with that." },
        { q: "Who owns the member data?", a: "Your association does. The member list can be exported, and your admins decide who gets in and what each role can see." },
        { q: "Must we close our WhatsApp groups?", a: "No. Most of your members will still want one for quick chat. Use The Parliament for the register, money, events and official notices, and share links to it in the group." },
        { q: "We're a school or college. Is this the right product?", a: "Look at Alluminaty first. It uses the same foundation, arranged around batches, verification and the alumni office of an institution. If you're a separately registered association, start here." },
      ],
    },
    {
      kind: "links",
      title: "Related pages",
      items: [
        { label: "Alluminaty", href: "/products/alluminaty", note: "Alumni management for schools and colleges" },
        { label: "Ticket Dino", href: "/products/ticket-dino", note: "Ticketed events open to the public, launching soon" },
        { label: "Custom software", href: "/custom-software-ai-apps", note: "When your process needs its own system" },
        { label: "Website design in Nagpur", href: "/website-design-company-in-nagpur", note: "A public website for your association" },
      ],
    },
    {
      kind: "cta",
      title: "Bring your member list and your last AGM",
      body: "In the demo we'll go through how you handle members, dues and events now, and show the same work on The Parliament.",
      primary: { label: "Book a demo", href: "/book-a-demo" },
      secondary: { label: "Contact us", href: "/contact" },
    },
  ],
};
