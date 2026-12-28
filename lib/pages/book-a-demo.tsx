import type { PageContent } from "@/components/kit/types";
import { LeadForm } from "@/components/shared/lead-form";
import { site } from "@/lib/site";

// Meeticulous booking page: demos are booked on our own product. Override by env.
const BOOKING_URL = process.env.NEXT_PUBLIC_BAS_BOOKING_URL || "https://meeticulous.com/sndatarkar";

const serviceOptions = [
  "Meeticulous", "The Parliament", "Alluminaty", "EZShop", "Ticket Dino", "Coffee and Toffee", "Another product",
  "Website or online store", "Custom software or web app", "AI agent or automation", "Marketing or media", "Something else",
];

export const page: PageContent = {
  path: "/book-a-demo",
  name: "Book a demo",
  meta: {
    title: "Book a Demo of Our Software, AI Agents or Websites",
    description: "Book a demo with Rajmudra and see a product, a website or an AI agent working before you decide. Pick a time online, or ask us to contact you instead.",
  },
  hero: {
    title: "See it working before you decide",
    lead: "Pick a time and we'll show you the product or the kind of work you're considering. You book on Meeticulous, which we built, so the demo has already started.",
    primary: { label: "Pick a time", href: BOOKING_URL },
    secondary: { label: "Ask us to contact you", href: "#contact" },
    pic: { scene: "computer", name: "On time", ground: "cream" },
  },
  sections: [
    {
      kind: "tiles",
      title: "What you can ask to see",
      items: [
        { title: "One of our products", body: "Meeticulous, The Parliament, Alluminaty, EZShop and the others. We'll use the real thing and tell you which parts are still being built.", href: "/solutions", ground: "marigold" },
        { title: "Software or an AI agent", body: "Bring one task your team repeats every day. We'll talk through how a system could handle it, and where a person should stay in charge.", href: "/custom-software-ai-apps", ground: "sky" },
        { title: "Websites and media", body: "We'll open sites we've built, look at yours next to them, and discuss what we'd change first.", href: "/case-studies", ground: "orange" },
      ],
    },
    {
      kind: "custom",
      node: (
        <LeadForm
          heading="Rather we contact you?"
          blurb="Choose what you'd like to see. We'll email you a time within one business day."
          infoRows={[
            { k: "Email", v: site.contact.email },
            { k: "Phone", v: site.contact.phone },
            { k: "Response", v: site.contact.responseTime },
            { k: "Hours", v: site.contact.hours },
          ]}
          serviceOptions={serviceOptions}
          serviceLabel="Which demo?"
          submitLabel="Request my demo"
          successHeading="Demo requested"
          successBody="Thank you. We'll email you a time within one business day."
          idPrefix="demo"
          source="Book a demo"
        />
      ),
    },
    {
      kind: "faq",
      title: "About the demo",
      items: [
        { q: "What should I have ready?", a: "One real example. A sample invoice, a list of members or last week's enquiries tells us more than a presentation. Remove anything private first." },
        { q: "Who should join from our side?", a: "The person who does the work today, and the person who approves the budget. If only one can come, send the first." },
        { q: "Do I have to buy anything?", a: "No. If it's useful, we'll send a fixed quote afterwards. If it isn't, you've lost one call." },
        { q: "Can I get a demo at my office?", a: "In Nagpur, yes, if we agree a time in advance. You can also come to ours at Mate Square. For other cities we do it online." },
      ],
    },
    {
      kind: "cta",
      title: "Choose a time that suits you",
      body: "The booking page shows the open slots. You'll get a confirmation as soon as you book.",
      primary: { label: "Open the booking page", href: BOOKING_URL },
      secondary: { label: "See prices first", href: "/pricing" },
    },
  ],
  updated: "2026-12-28",
};
