import type { PageContent } from "@/components/kit/types";

export const page: PageContent = {
  path: "/coffee-and-toffee",
  name: "Coffee and Toffee",
  parent: { name: "Solutions", path: "/solutions" },
  meta: {
    title: "Buy Me a Coffee alternative in India: Coffee and Toffee",
    description:
      "Coffee and Toffee is a Buy Me a Coffee alternative for creators in India. Take tips and memberships by UPI, with no platform fee on tips. Ask for a demo.",
  },
  hero: {
    kicker: "Coffee and Toffee, for creators",
    title: "A Buy Me a Coffee alternative that takes UPI",
    lead: "Someone liked your video and wants to give you ₹50. Coffee and Toffee gives them one page where they can do it by UPI, and sends the money on to your bank account.",
    primary: { label: "Ask for a demo", href: "#contact" },
    secondary: { label: "Ask on WhatsApp", href: "https://wa.me/917904109359" },
    pic: { scene: "cup", name: "Tip page", ground: "sky" },
    look: "band",
    ground: "sky",
    facts: [
      { k: "Platform fee on tips", v: "0%" },
      { k: "Monthly fee", v: "₹0" },
      { k: "Status", v: "Built, shown by demo" },
    ],
  },
  sections: [
    {
      kind: "answer",
      q: "Is there a Buy Me a Coffee alternative for India?",
      a: "Yes. Coffee and Toffee, built by Rajmudra in Nagpur, is a support page for Indian creators. Fans pay in rupees by UPI, card or net banking through Razorpay, once or every month. The money goes to the creator's Indian bank account, and tips carry no platform fee.",
    },
    {
      kind: "rows",
      title: "What goes on your page",
      intro: "You choose the names and the prices. The words coffee and toffee are only where we started.",
      items: [
        { title: "Two things to buy you", body: "Name two items and price each between ₹1 and ₹10,000. A poet might offer a cutting chai and a new notebook. Fans can leave a note with the payment, or stay anonymous." },
        { title: "Monthly members", body: "Set one price between ₹10 and ₹5,000 a month. Members pay by card or UPI AutoPay, which is a standing approval in their UPI app, and they can cancel when they like. Some posts can be kept for members only." },
        { title: "A wall of thanks", body: "Each payment can add the supporter's name to a public wall. Your own updates sit beside it, with text, pictures or a video link." },
        { title: "Your supporter list", body: "Download it as a spreadsheet whenever you want. If you already have supporters on Buy Me a Coffee or Ko-fi, you can bring in the file those sites give you. People get email from you only if they agreed to it." },
      ],
    },
    {
      kind: "steps",
      title: "How a tip reaches your bank",
      items: [
        { title: "You verify once", body: "Add your PAN, bank account, mobile number and address. Razorpay checks that the account is yours." },
        { title: "A fan pays", body: "They open your link or scan your printed QR code, choose an item and pay in rupees." },
        { title: "Razorpay sends it on", body: "The payment is released to your bank 2 days later. In your first 30 days the wait is 7 days." },
      ],
    },
    {
      kind: "table",
      title: "What it costs a creator",
      intro: "On a ₹50 tip, every percentage point shows. These are all the charges.",
      head: ["Charge", "How much", "Who takes it"],
      rows: [
        ["Monthly fee", "₹0", "Nobody"],
        ["Platform fee on tips", "0%", "Nobody"],
        ["Platform fee on memberships", "0% during testing. If we add one, at most 1% of a payment and never above ₹25, plus GST", "Coffee and Toffee"],
        ["Payment processing", "Razorpay's standard rate, usually about 2% plus GST", "Razorpay"],
      ],
      note: "A supporter can tick a box at checkout to cover the processing fee for you. Razorpay sets its own rates, so check them on its site.",
    },
    {
      kind: "split",
      dark: true,
      title: "Prefer a site of your own?",
      body: [
        "Some creators want their own domain and their own Razorpay account, with nobody in between. For them there is a licence: the same support page, installed as a separate website for one creator.",
        "Licence sales are not open yet. Tell us you're interested and we'll write to you with the price and the terms before you decide anything.",
      ],
      list: ["Your domain and your Razorpay account", "Tips, members, updates and a supporter wall", "A private dashboard for payments and exports"],
      pic: { scene: "laptop", name: "Own site", ground: "marigold" },
      cta: { label: "Ask about the licence", href: "#contact" },
    },
    {
      kind: "faq",
      title: "Questions from creators",
      items: [
        { q: "How can I accept tips by UPI in India?", a: "You need a page with a payment gateway behind it, or a plain UPI QR code. A QR code is the simplest and costs nothing, but it can't run memberships or keep a supporter list. Coffee and Toffee does both of those and still lets the fan pay by UPI." },
        { q: "Can I start using Coffee and Toffee today?", a: "Not by signing up on your own. The product is built and we show it by demo. Send the form below with a link to your work, and we'll tell you honestly whether it's ready for what you need." },
        { q: "Can fans outside India pay me?", a: "No. It charges in Indian rupees and doesn't accept international cards. If most of your supporters live abroad, a global service will suit you better." },
        { q: "Do I need a company or a GST number?", a: "No company is needed. An individual PAN, an Indian bank account, a mobile number and an address are enough to set up payouts. If you are registered for GST, the page can issue GST invoices." },
        { q: "Can I leave and take my supporters with me?", a: "Yes. You can export your supporter list and payment records as a spreadsheet at any time. Monthly payments can't be moved to another service by file, so those members would have to join again there." },
      ],
    },
    {
      kind: "links",
      title: "Related",
      items: [
        { label: "Meeticulous", href: "/products/meeticulous", note: "Sell your time: paid calls and appointments" },
        { label: "Ticket Dino", href: "/products/ticket-dino", note: "Tickets for a show or a workshop" },
        { label: "Video and ad films", href: "/video-production-company-in-nagpur", note: "When you want a crew behind the camera" },
        { label: "All our products", href: "/solutions", note: "The ten we build ourselves" },
      ],
    },
    {
      kind: "form",
      heading: "Ask for a demo",
      blurb: "Tell us what you make and where people follow you. If you don't have a business name, write your page or channel name.",
      services: ["A hosted tip page", "Monthly memberships", "My own site licence", "Something else"],
      source: "Coffee and Toffee",
    },
  ],
  schema: { type: "SoftwareApplication", name: "Coffee and Toffee" },
  updated: "2026-12-28",
};
