import type { PageContent } from "@/components/kit/types";

export const page: PageContent = {
  path: "/products/alluminaty",
  name: "Alluminaty",
  parent: { name: "Solutions", path: "/solutions" },
  updated: "2026-12-28",
  meta: {
    title: "Alumni Management Software for Schools and Colleges",
    description: "Alluminaty is alumni management software for Indian schools and colleges: a verified alumni directory, batch groups, reunions, fees and contributions.",
  },
  schema: { type: "SoftwareApplication", name: "Alluminaty" },
  hero: {
    kicker: "Alluminaty by Rajmudra",
    title: "Know where your old students are, batch by batch",
    lead: "Alumni management software for schools and colleges. Your office keeps one checked list of former students, and they keep their own details current.",
    primary: { label: "Book a demo", href: "/book-a-demo" },
    secondary: { label: "How verification works", href: "#verification" },
    pic: { scene: "school", name: "Alluminaty", ground: "indigo" },
    look: "band",
    ground: "indigo",
    facts: [
      { k: "Made for", v: "schools, colleges, universities" },
      { k: "Status", v: "Built, ask for a demo" },
      { k: "Data", v: "belongs to your institution" },
    ],
  },
  sections: [
    {
      kind: "answer",
      q: "What is alumni management software?",
      a: "Alumni management software is a private online system where a school or college keeps a verified record of former students and stays in touch with them. Alluminaty, built by Rajmudra in Nagpur, covers the alumni directory, batch groups, reunions, membership fees and contributions, all under the institution's own name.",
    },
    {
      kind: "tiles",
      title: "Four jobs an alumni office does by hand",
      items: [
        { title: "Finding people", body: "Search former students by batch, house, city, profession or industry.", ground: "marigold" },
        { title: "Calling a reunion", body: "Open registration, take payment, and mark who came.", ground: "teal" },
        { title: "Collecting fees", body: "Yearly or life membership by UPI or card, with the receipt sent for you.", ground: "orange" },
        { title: "Asking for help", body: "Take contributions online and thank sponsors on a public page if they agree.", ground: "sky" },
      ],
    },
    { kind: "custom", node: <div id="verification" className="scroll-mt-20" /> },
    {
      kind: "steps",
      title: "From the old admission register to a list you trust",
      intro: "Anyone can type a batch year into a form. The difference is what happens before a person gets the verified mark.",
      items: [
        { title: "Import what you have", body: "Upload names from a spreadsheet, up to 500 at a time, and send invites by email." },
        { title: "Let others sign up", body: "Former students missing from your list join with their batch, and their house or division if you use them." },
        { title: "Ask a batch-mate", body: "The system suggests verified alumni of the same batch, who get a link to confirm that they studied together." },
        { title: "Your office decides", body: "An admin approves each person from one queue. Only then does the verified mark appear in the directory." },
      ],
    },
    {
      kind: "rows",
      title: "After the list is in order",
      items: [
        { title: "Batch groups that fill themselves", body: "A verified student of 2009 lands in the 2009 group without anyone adding them. Houses and divisions work the same way where a school has them." },
        { title: "A reason to log in", body: "Members can post job openings and referrals, list their business, share photos and message each other. A final-year student's best lead is often someone from the same hostel, ten years ahead." },
        { title: "Membership and money", body: "Decide the tiers and the fees. Payments run through Razorpay with an invoice and receipt, and contributors get a certificate by email.", list: ["Free, annual or life membership", "UPI, cards and netbanking"] },
        { title: "One console for the office", body: "Give the principal, the alumni coordinator and a student volunteer different levels of access. Send an email to all members, or a WhatsApp message to those who opted in.", list: ["Roles for each admin", "Export the list to CSV any time"] },
      ],
    },
    {
      kind: "table",
      title: "Alluminaty or The Parliament?",
      intro: "Both are ours and they share the same foundation. The Parliament already runs nnawca.org, the alumni network of JNV Nagpur. The question is who will be in charge.",
      head: ["", "Alluminaty", "The Parliament"],
      rows: [
        ["Who runs it", "The school or college, through its alumni office", "An independent association and its elected committee"],
        ["Organised around", "Batches, houses and divisions", "Membership tiers, chapters and committees"],
        ["Who can join", "Former students you have verified", "Anyone the association accepts"],
        ["Works for non-alumni bodies", "No", "Yes, such as trade and professional associations"],
        ["Status", "Built, shown in a demo", "Live at nnawca.org"],
      ],
      note: "Not sure? Tell us who will approve members and who will hold the bank account. That usually settles it.",
    },
    {
      kind: "faq",
      title: "Questions from schools and colleges",
      items: [
        { q: "How much does alumni management software cost?", a: "Alluminaty is quoted for each institution after a demo, based on the number of alumni, the state of your records and the setup you need. The quote is fixed before work starts." },
        { q: "We only have paper registers. Can we still start?", a: "Yes. Begin with two or three recent batches whose phone numbers and emails you have, and let them bring in their seniors. Older registers can be typed into a spreadsheet and imported later." },
        { q: "Who owns the alumni data?", a: "Your institution does. Your admins control who joins, and you can export the member list to a CSV file whenever you want it." },
        { q: "Can alumni pay fees and donate online?", a: "Yes, by UPI, card or netbanking through Razorpay. The money is for your institution or its association, so talk to your accountant about which account should receive it and what receipts donors need." },
        { q: "Is a Facebook or WhatsApp group enough?", a: "For one batch, often yes. It stops working for a whole institution, because nobody checks who is genuine, the list can't be searched, and the group belongs to whoever created it." },
        { q: "Does it work on a phone?", a: "Yes, in any mobile browser. Alumni can add it to their home screen, and there's nothing to download from an app store." },
        { q: "Who looks after it once it's running?", a: "We host it, watch it and fix faults. Your side needs one person who approves new members and posts something every week or two. Without that person, any alumni system goes quiet." },
      ],
    },
    {
      kind: "links",
      title: "Related pages",
      items: [
        { label: "The Parliament", href: "/products/the-parliament", note: "The member platform for associations" },
        { label: "Website design for institutions", href: "/website-design-company-in-nagpur", note: "A school or college website, from ₹25,000" },
        { label: "Web app development", href: "/web-app-development-company-in-nagpur", note: "Portals for parents, students and staff" },
        { label: "All our solutions", href: "/solutions", note: "Every product we've built" },
      ],
    },
    {
      kind: "cta",
      title: "Start with one batch",
      body: "Book a demo and tell us how your office keeps alumni records today. We'll show you what the first batch would see when they sign in.",
      primary: { label: "Book a demo", href: "/book-a-demo" },
      secondary: { label: "Contact us", href: "/contact" },
    },
  ],
};
