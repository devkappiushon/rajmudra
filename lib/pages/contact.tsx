import { JsonLd } from "@/components/json-ld";
import { Label } from "@/components/kit/label";
import type { PageContent } from "@/components/kit/types";
import { localBusinessLd } from "@/lib/jsonld";
import { site } from "@/lib/site";

const DIRECTIONS = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Eureka Coworking Mate Square Nagpur")}`;
const WHATSAPP = `https://wa.me/${site.contact.whatsappDigits}`;

const ways = [
  { k: "WhatsApp", v: site.contact.phone, note: "Good for a quick question or a photo of the problem.", href: WHATSAPP },
  { k: "Call", v: site.contact.phone, note: "Mon to Sat, 10:00 to 19:00 IST.", href: `tel:${site.contact.phone.replace(/\s/g, "")}` },
  { k: "Email", v: site.contact.email, note: "Best for a brief or a document.", href: `mailto:${site.contact.email}` },
];

function Ways() {
  return (
    <section>
      <JsonLd data={localBusinessLd()} />
      <ul className="mx-auto grid w-full max-w-6xl gap-4 px-6 py-12 md:grid-cols-3 md:py-16">
        {ways.map((w) => (
          <li key={w.k}>
            <a href={w.href} {...(w.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="block h-full rounded-xl border-[3px] border-[#0f1111] bg-card p-6 transition-colors hover:bg-[#ffb703]">
              <span className="k-h3 block">{w.k}</span>
              <span className="mt-2 block break-words font-semibold">{w.v}</span>
              <span className="mt-1 block text-sm text-foreground/75">{w.note}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Visit() {
  return (
    <section id="visit" className="scroll-mt-20">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-2 md:gap-14 md:py-24">
        <div>
          <h2 className="k-h2">Or come and sit with us</h2>
          <address className="mt-5 text-lg not-italic leading-relaxed">
            Eureka Coworking, {site.contact.streetAddress}, {site.contact.city} {site.contact.postalCode}
          </address>
          <p className="mt-4 leading-relaxed text-foreground/75">Monday to Saturday, 10:00 to 19:00. Message before you leave so the right person is in.</p>
          <p className="mt-6"><a href={DIRECTIONS} target="_blank" rel="noopener noreferrer" className="k-link font-semibold">Open in Google Maps</a></p>
        </div>
        <a href={DIRECTIONS} target="_blank" rel="noopener noreferrer" className="mx-auto block w-full max-w-[420px] transition-transform hover:-translate-y-1">
          <Label scene="map" name="Mate Square" ground="teal" left="Rajmudra" right="Nagpur" title="Open the Rajmudra office at Mate Square, Nagpur, in Google Maps" className="h-auto w-full" />
        </a>
      </div>
    </section>
  );
}

export const page: PageContent = {
  path: "/contact",
  name: "Contact",
  meta: {
    title: "Contact Our Software, Web and Media Team in Nagpur",
    description: "Contact Rajmudra in Nagpur by form, phone, WhatsApp or email. Tell us what you need built or made, and a person replies within one business day.",
  },
  hero: {
    title: "Tell us what you need",
    lead: "Two lines are enough. A person on our team reads it and replies within one business day.",
    primary: { label: "Fill in the form", href: "#contact" },
    secondary: { label: "WhatsApp us", href: WHATSAPP },
    pic: { scene: "postbox", name: "Write to us", ground: "marigold" },
  },
  sections: [
    { kind: "custom", node: <Ways /> },
    {
      kind: "form",
      heading: "Send an enquiry",
      blurb: "It takes about two minutes. If you don't know which service you need, choose \"Not sure yet\" and describe the problem instead.",
      services: ["Website or online store", "Custom software or web app", "AI agent or automation", "SEO, social media or ads", "Video, brand or animation", "One of your products", "Something else", "Not sure yet"],
      source: "contact-page",
    },
    { kind: "custom", node: <Visit /> },
    {
      kind: "faq",
      title: "Before you write",
      items: [
        { q: "What should I put in the message?", a: "Say what your business does, what isn't working, and when you need it fixed. A rough budget helps too. You don't need a finished brief." },
        { q: "What happens after I send it?", a: "Someone reads it and replies within one business day, usually with a question or two and a time for a call. After the call you get a fixed quote in writing." },
        { q: "Is the first conversation free?", a: "Yes. The first call and the quote cost nothing, and you're free to take the quote and think about it." },
        { q: "I'm already a client. Is this the right place?", a: "WhatsApp or email is quicker for you. Mention the project name so it reaches the person who worked on it." },
      ],
    },
    {
      kind: "links",
      title: "Looking for something else?",
      items: [
        { label: "Book a demo", href: "/book-a-demo", note: "Pick a time yourself" },
        { label: "Starting prices", href: "/pricing", note: "Check your budget first" },
        { label: "Open roles", href: "/careers", note: "Jobs and internships in Nagpur" },
        { label: "Partner with us", href: "/partners", note: "Agencies, consultants and referrals" },
      ],
    },
  ],
  updated: "2026-12-28",
};
