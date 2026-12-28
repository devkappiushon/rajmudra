import type { PageContent } from "@/components/kit/types";

export const page: PageContent = {
  path: "/products/ticket-dino",
  name: "Ticket Dino",
  parent: { name: "Solutions", path: "/solutions" },
  updated: "2026-12-28",
  meta: {
    title: "Event Ticketing Software in India with QR Check-in",
    description: "Ticket Dino is event ticketing software for organisers in India, launching soon. Sell by UPI, email QR passes and scan at the gate. Ask for early access.",
  },
  schema: { type: "SoftwareApplication", name: "Ticket Dino" },
  hero: {
    kicker: "Ticket Dino is launching soon",
    title: "Sell the last seat once, and scan it at the gate",
    lead: "Ticket Dino is event ticketing software for organisers in India. It isn't open to the public yet. Tell us about your event and we'll talk to you about early access.",
    primary: { label: "Ask for early access", href: "#contact" },
    secondary: { label: "Book a demo", href: "/book-a-demo" },
    pic: { scene: "ticket", name: "Ticket Dino", ground: "orange", right: "Soon" },
    look: "band",
    ground: "orange",
    facts: [
      { k: "Status", v: "Launching soon" },
      { k: "Buyers pay by", v: "UPI, card, netbanking" },
      { k: "At the gate", v: "a phone camera" },
    ],
  },
  sections: [
    {
      kind: "answer",
      q: "What is event ticketing software?",
      a: "Event ticketing software sells tickets online, sends each buyer a ticket with a QR code, and checks that code at the entrance. Ticket Dino is Rajmudra's version for organisers in India. It handles ticket types, coupons, UPI and card payments, emailed tickets, gate scanning and the attendee list. It is launching soon.",
    },
    {
      kind: "split",
      dark: true,
      title: "Two moments when ticketing goes wrong",
      body: [
        "The first is the last seat. Two people press Pay together, both payments go through, and one of them has no chair. Ticket Dino holds the seat for ten minutes when a buyer starts checkout, so nobody else can pay for it.",
        "The second is the door. A printed list and a pen are slow, and a forwarded screenshot looks like a real ticket. Here every ticket has its own code, and a second scan of the same code is refused.",
      ],
      pic: { scene: "phone", name: "Gate entry", ground: "marigold" },
    },
    {
      kind: "rows",
      title: "What organisers will be able to do",
      items: [
        { title: "Set up tickets the way you sell them", body: "Use several ticket types for one event, each with its own price, number of seats and sale dates. Early-bird prices can close by themselves when they sell out.", list: ["Percent or flat coupons", "Group discounts", "Free tickets", "Extras at checkout"] },
        { title: "Take payment without chasing", body: "Buyers check out on a phone without making an account. They see the discount, booking fee and GST before they pay." },
        { title: "Send tickets automatically", body: "Each person in a group gets a separate QR code by email with a PDF copy, so friends can arrive at different times." },
        { title: "Run the gate from a phone", body: "Staff scan with the phone's camera, or type the code when a screen is cracked. They see valid, already used or wrong event.", list: ["Separate access for gate staff", "Live count of who is inside"] },
        { title: "Know the numbers during the event", body: "See what's sold, who has come and what was collected. Search orders, record refunds and export the attendee list when it's over." },
      ],
    },
    {
      kind: "table",
      title: "Payment link, listing site or your own ticketing?",
      intro: "Each has its place. The deciding points are how many people are coming and whether they already know about you.",
      head: ["", "Payment link and Excel", "Large listing site", "Ticket Dino"],
      rows: [
        ["Good for", "A workshop of 20", "Shows that need new audiences", "Organisers who bring their own crowd"],
        ["Brings you buyers", "No", "Yes, people browse there", "No, you share the link"],
        ["Stops overselling", "No, you watch the count", "Yes", "Yes"],
        ["Tickets with QR codes", "No", "Yes", "Yes"],
        ["Attendee details", "In your sheet", "Depends on the site's terms", "In your account, with export"],
        ["Available now", "Yes", "Yes", "Not yet, early access on request"],
      ],
      note: "Ticketing sites in India usually charge a percentage of each ticket. Ask whether GST and the payment charge are inside that figure or added on top.",
    },
    {
      kind: "tiles",
      title: "Events we're building it for",
      items: [
        { title: "Halls and auditoriums", body: "Plays, music and comedy with a fixed number of seats and two or three prices.", ground: "magenta" },
        { title: "Workshops and coaching", body: "Small batches, early-bird fees, and a record of who actually came.", ground: "sky" },
        { title: "College and club events", body: "Student volunteers at the gate and a treasurer who needs the total the same night.", ground: "marigold" },
      ],
    },
    {
      kind: "faq",
      title: "Questions from organisers",
      items: [
        { q: "When will Ticket Dino launch?", a: "Soon. We haven't announced a date. If your event is coming up, send the form with its date and we'll tell you plainly whether Ticket Dino will be ready or you should use something else." },
        { q: "How much will it cost?", a: "We'll publish the fee when Ticket Dino opens. Organisers who ask for early access will get the full cost in writing before they sell a single ticket." },
        { q: "How do I sell event tickets online in India?", a: "You need an event page, a way to take UPI and card payments, a limit on the number of seats, and a ticket that can be checked at the door. A payment link covers only the second. Ticketing software covers all four." },
        { q: "Can a QR ticket be copied?", a: "The picture can be copied, but it works only once. The first scan lets the holder in, and the next one shows that the ticket has already been used. Tell buyers not to post their ticket online." },
        { q: "Does the gate need special scanners?", a: "No. A phone with a camera and a browser is enough. Check the mobile network at the venue beforehand, because the scan has to reach the server." },
        { q: "What happens when I refund a ticket?", a: "The ticket stops working at the gate and the buyer gets an email. If the event hasn't started, the seat goes back on sale." },
        { q: "Can it handle numbered seats?", a: "It's designed for ticket types with a set number of places, such as balcony and stalls. If your buyers must choose an exact chair, mention that in the form so we can discuss it." },
      ],
    },
    {
      kind: "links",
      title: "While you wait",
      items: [
        { label: "Event films and reels", href: "/video-production-company-in-nagpur", note: "For the trailer and the after-movie" },
        { label: "Social media marketing", href: "/social-media-marketing-company-in-nagpur", note: "Fill the hall before the day" },
        { label: "The Parliament", href: "/products/the-parliament", note: "Members-only events for associations" },
        { label: "Custom software", href: "/custom-software-ai-apps", note: "For a venue with its own box office system" },
      ],
    },
    {
      kind: "form",
      heading: "Ask for early access",
      blurb: "Tell us the event, the date, the city and how many people you expect. We'll reply within one business day and say whether Ticket Dino can be ready for it.",
      services: ["Concert, play or show", "Workshop or class", "College or club event", "Conference or exhibition", "Venue with regular events", "Something else"],
      source: "Ticket Dino early access",
    },
  ],
};
