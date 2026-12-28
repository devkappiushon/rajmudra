import type { PageContent } from "@/components/kit/types";

// Prices and features are from meeticulous.com and meeticulous.com/pricing, read on 28 December 2026.
// Check both pages before changing a figure here.
export const page: PageContent = {
  path: "/products/meeticulous",
  name: "Meeticulous",
  parent: { name: "Solutions", path: "/solutions" },
  updated: "2026-12-28",
  meta: {
    title: "Appointment Booking Software for Professionals in India",
    description: "Meeticulous is appointment booking software for independent professionals in India. Clients pick a time and pay by UPI before the slot is confirmed.",
  },
  schema: { type: "SoftwareApplication", name: "Meeticulous", url: "https://meeticulous.com" },
  hero: {
    kicker: "Meeticulous, our own product",
    title: "Clients book a time and pay before you meet them",
    lead: "Meeticulous is appointment booking software for people who sell their time: physios, lawyers, tutors, consultants. We designed it, built it and run it every day from Nagpur.",
    primary: { label: "Open Meeticulous", href: "https://meeticulous.com" },
    secondary: { label: "Build something like it", href: "/book-a-demo" },
    pic: { src: "/products/meeticulous-home.png", alt: "The home page of meeticulous.com, with the line: For professionals who hate asking for money and sending meeting links", width: 1600, height: 900 },
    look: "screen",
    ground: "marigold",
    facts: [
      { k: "Status", v: "Live, open to anyone" },
      { k: "Starter plan", v: "₹0 a month" },
      { k: "Payments", v: "UPI, cards, netbanking" },
    ],
  },
  sections: [
    {
      kind: "answer",
      q: "What is Meeticulous?",
      a: "Meeticulous is appointment booking software for independent professionals in India, built and run by Rajmudra. You share one link. Clients see your free hours, choose a slot and pay by UPI, card or netbanking. The slot is confirmed only once the payment arrives, and reminders go to both of you before the session.",
      points: ["Clients need no app and no account", "Busy times on your Google Calendar stay hidden", "Online sessions get a Google Meet link", "Earnings are paid out to your bank"],
    },
    {
      kind: "steps",
      title: "One appointment, start to finish",
      intro: "Say a physiotherapist in Dharampeth gets a WhatsApp enquiry at 11pm. This is an example of what happens after they send their link.",
      items: [
        { title: "The client picks a slot", body: "They see only the hours that are really open. Gaps between sessions and days off are already taken out." },
        { title: "They pay", body: "The payment goes through Razorpay. The refund rules are on the page before they pay, so a late cancellation isn't an argument later." },
        { title: "Both get reminded", body: "A reminder goes out 24 hours before and again 1 hour before, to the client and to the physio." },
        { title: "The money is sent", body: "Appointment earnings go to the bank 24 hours after the session ends, once the identity check (KYC) is done." },
      ],
    },
    {
      kind: "rows",
      title: "What the software takes care of",
      items: [
        { title: "Your diary", body: "Set weekly hours, days off and the gap you need between clients. Meeticulous reads busy times from Google Calendar and puts new bookings back on it.", list: ["Weekly hours and days off", "Google Calendar and Meet"] },
        { title: "Your client list", body: "Every booking adds to the list, so names and past sessions stop living in chats. Starter shows your 50 most recent clients. Pro keeps everyone, with full history and an export." },
        { title: "Things you sell besides time", body: "A diet plan as a PDF, a recorded course or a monthly membership can sit on the same page as your appointments." },
        { title: "The words on your page", body: "Type the name of a service and AI drafts the description, what's included and the common questions. You edit it before anyone sees it.", list: ["10 drafts a month on Starter", "Unlimited on Pro"] },
      ],
    },
    {
      kind: "table",
      title: "What it costs: Starter and Pro",
      intro: "Starter suits you while bookings are few. Pro makes sense once a percentage of every session starts to hurt.",
      head: ["", "Starter", "Pro"],
      rows: [
        ["Price", "₹0, no time limit", "₹199 a month or ₹1,199 a year, GST included"],
        ["Cut from each appointment", "9%, payment charge and tax included", "0%. The payment charge and tax come off your payout"],
        ["You keep from a ₹1,000 session", "₹910", "₹975.16"],
        ["Cut from products, courses, memberships", "12%", "6%"],
        ["WhatsApp reminders", "First 14 days, then email", "Every booking"],
        ["Clients reschedule themselves", "No", "Yes"],
      ],
      note: "Prices from meeticulous.com/pricing on 28 December 2026, which has the current figures and any founding offer. The amounts you keep assume your PAN is on file and you aren't registered for GST. Clients also pay a ₹10 platform fee on appointments of ₹300 or more.",
    },
    {
      kind: "split",
      dark: true,
      title: "Why a software company should run its own software",
      body: [
        "When a payment fails on Meeticulous at night, it's our problem in the morning. We answer the support emails, handle the refunds and pay the hosting bill.",
        "That changes how we build for clients. We already know what goes wrong when a calendar, a payment and a WhatsApp message all have to agree about one booking.",
      ],
      list: ["Payments, payouts and refunds", "Calendar and WhatsApp connections", "AI that drafts, with a person approving"],
      pic: { scene: "clock", name: "Meeticulous", ground: "marigold", right: "In use" },
      cta: { label: "See how we build software", href: "/custom-software-ai-apps" },
    },
    {
      kind: "faq",
      title: "Questions about Meeticulous",
      items: [
        { q: "Is Meeticulous free?", a: "Yes, Starter has no monthly fee and no time limit. Meeticulous takes 9% of an appointment when a client pays, and that covers the payment charge and tax. If nobody books you, you owe nothing." },
        { q: "Do my clients have to install an app?", a: "No. They open your link in a browser, choose a time and confirm with a one-time code. There is no app to install and no account to create." },
        { q: "Which payment methods can clients use?", a: "UPI, including Google Pay and PhonePe, plus cards and netbanking. Payments are processed by Razorpay." },
        { q: "Do I need a GST number to use it?", a: "No. You need a PAN for the identity check before payouts, and you add a GSTIN only if you're registered. Ask your accountant whether you should register." },
        { q: "What happens if I stop paying for Pro?", a: "Pro runs until the end of the period you paid for, then you go back to Starter. Your page, bookings and clients stay. The Pro fee itself isn't refunded, so try Starter first." },
        { q: "Does it suit a clinic with several doctors?", a: "Its plans are made for one professional with one page. If you run a team or several branches, contact Meeticulous first. If your process is unusual, a custom booking system may fit better, and we build those too." },
        { q: "Can Rajmudra build a booking system for my company?", a: "Yes. Custom software starts at ₹1.5 lakh, with a fixed quote before work begins, and you own the code. We'll tell you if an ordinary Meeticulous page would do the job for less." },
      ],
    },
    {
      kind: "links",
      title: "Where to go next",
      items: [
        { label: "How Meeticulous was built", href: "/case-studies/meeticulous", note: "The case study" },
        { label: "Web app development", href: "/web-app-development-company-in-nagpur", note: "Portals, booking systems and SaaS products" },
        { label: "AI agents and automation", href: "/ai-automation-agency-in-nagpur", note: "For enquiries, follow-ups and office work" },
        { label: "EZShop", href: "/products/ezshop", note: "If you sell goods, not time" },
      ],
    },
    {
      kind: "cta",
      title: "Set up your booking page tonight",
      body: "Starter needs no card. If you want a booking or payment system built for your own company, book a demo and we'll show you how this one works inside.",
      primary: { label: "Open Meeticulous", href: "https://meeticulous.com" },
      secondary: { label: "Book a demo with us", href: "/book-a-demo" },
    },
  ],
};
