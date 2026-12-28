import Image from "next/image";
import { Heading } from "@/components/kit/sections";
import type { PageContent } from "@/components/kit/types";

// Real people only. Never add a placeholder profile here.
const team = [
  { name: "Shubham Datarkar", role: "Founder", line: "Leads the company, decides what our own products become, and works on search and AI search.", img: "/team/shubham.png", ground: "bg-[#ffb703]" },
  { name: "Durga Laxne", role: "Marketing and SEO", line: "Finds out what your customers search for, then gets the right page in front of them.", img: "/team/durga.png", ground: "bg-[#bfe0dc]" },
  { name: "Aastha Nikhare", role: "Product and engineering", line: "Builds the websites, web apps and products, and looks after them once they're running.", img: "/team/aastha-nikhare.png", ground: "bg-[#fe5100]" },
];

function Team() {
  return (
    <section id="team">
      <div className="mx-auto w-full max-w-6xl px-6 py-16 md:py-24">
        <Heading title="The people you'll deal with" intro="When you write to us or sit in a meeting, these are the names you'll come to know." />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((m) => (
            <li key={m.name} className={`flex flex-col overflow-hidden rounded-xl border-[3px] border-[#0f1111] text-[#0f1111] ${m.ground}`}>
              <Image src={m.img} alt={`${m.name}, ${m.role} at Rajmudra`} width={1254} height={1254} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px" className="aspect-square w-full border-b-[3px] border-[#0f1111] object-cover" />
              <div className="p-6">
                <h3 className="k-h3">{m.name}</h3>
                <p className="mt-1 font-semibold">{m.role}</p>
                <p className="mt-3 text-[15px] leading-relaxed">{m.line}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export const page: PageContent = {
  path: "/about",
  name: "About",
  meta: {
    title: "About Us: A Digital Infrastructure Company in Nagpur",
    description: "Rajmudra Media LLP builds software, AI systems and websites, and runs a multimedia agency beside them. Meet the team in Nagpur and see how we work.",
  },
  hero: {
    title: "We build the systems. We run some of our own too.",
    lead: "Rajmudra is a digital infrastructure company in Nagpur with a multimedia agency under the same roof. We make the software a business runs on, and the films, design and marketing that bring people to it.",
    primary: { label: "Talk to us", href: "/contact" },
    secondary: { label: "Meet the team", href: "#team" },
    pic: { scene: "fort", name: "Rajmudra", ground: "magenta" },
    facts: [
      { k: "Company", v: "Rajmudra Media LLP" },
      { k: "Founder", v: "Shubham Datarkar" },
      { k: "Office", v: "Mate Square, Nagpur" },
    ],
  },
  sections: [
    {
      kind: "answer",
      q: "What does Rajmudra do?",
      a: "Rajmudra Media LLP is a company in Nagpur with two sides. The infrastructure side builds AI agents, custom software, websites and online stores. The media side makes films, brand identities, animation and social content, and runs ads and SEO. It also builds its own software products, including Meeticulous and The Parliament.",
    },
    {
      kind: "tiles",
      title: "One company, two sides",
      intro: "Most businesses hire these separately, then spend their evenings explaining one supplier to the other. You can hire either side alone. It's easier when the people making the ad also know what the website can do.",
      items: [
        { title: "Infrastructure", body: "The parts customers rarely notice until they break: the website, the store, the booking system, the software your office works in, and the AI agent that answers a WhatsApp enquiry at 11pm.", href: "/infrastructure", scene: "server", ground: "marigold" },
        { title: "Media", body: "The parts everyone sees: ad films and reels, a brand identity, animation, social pages, ads, and a place in search results when someone nearby needs what you sell.", href: "/multimedia-agency", scene: "projector", ground: "orange" },
      ],
    },
    {
      kind: "split",
      title: "Why we run our own products",
      body: [
        "It's easy to hand over software and leave. It's different when the software is yours and a customer is waiting for a refund.",
        "Meeticulous takes bookings and payments for independent professionals. The Parliament runs nnawca.org, the alumni network of a school in Nagpur. Both are live, and we look after both. Payments, reminders, logins and Monday morning support are our own problems before they're yours.",
        "So when we tell you a feature will be hard to maintain, we usually know because we maintain one.",
      ],
      pic: { src: "/products/meeticulous-home.png", alt: "The home page of meeticulous.com, our booking and payments product", width: 1600, height: 900 },
      cta: { label: "See all ten products", href: "/solutions" },
      dark: true,
    },
    {
      kind: "rows",
      title: "How it is to work with us",
      items: [
        { title: "You know the price first", body: "We ask what you need, write it down, and send a fixed quote. Work starts after you agree to it. If you want something new halfway through, it gets its own price before we touch it." },
        { title: "You own all of it", body: "The code, the domain, the data and the accounts are in your name. If you later hire your own developer or another agency, they can take over without asking us for a key." },
        { title: "AI does the typing, people do the checking", body: "We use AI tools to write code and drafts faster. A person reads, tests and answers for whatever reaches you." },
        { title: "We tell you what to skip", body: "A shop with forty products may not need custom software. A school office may only need one good form. If a smaller job will do, we'll quote the smaller job." },
      ],
    },
    { kind: "custom", node: <Team /> },
    {
      kind: "work",
      title: "Client work you can open",
      intro: "These are real sites. Visit them, use them on your phone, and judge for yourself.",
      slugs: ["eureka-coworking", "alpha-adventures", "rising-sun-electric"],
    },
    {
      kind: "split",
      title: "Where to find us",
      body: [
        "We work from Eureka Coworking at Mate Square, on Pratap Nagar Road in Nagpur. We also built Eureka's website, so the desk we sit at belongs to a client.",
        "Come by between 10:00 and 19:00, Monday to Saturday. Tell us before you leave and someone will be in. If you're in another city, the same conversation works on a call.",
      ],
      pic: { scene: "map", name: "Mate Square", ground: "cream" },
      flip: true,
      cta: { label: "Get directions", href: "/contact#visit" },
    },
    {
      kind: "faq",
      title: "Questions about the company",
      items: [
        { q: "Is Rajmudra a registered company?", a: "Yes. The company is Rajmudra Media LLP. The company page has the legal name, office address and billing contact for invoices and vendor forms. For anything else your accounts team needs, email us." },
        { q: "Do you only work with businesses in Nagpur?", a: "No. The office is in Nagpur, and we have built sites for organisations in Mumbai and other cities. Local clients get the option of meeting in person." },
        { q: "Can we hire you only for media, or only for software?", a: "Yes. Each side takes work on its own. You get one quote for the part you asked for, and nobody will push the other half." },
        { q: "What size of client do you work with?", a: "Startups and mid-size firms, schools and associations, and local businesses. The projects differ a lot in size, so the pricing page shows where each kind of work begins." },
        { q: "Who do we call when something breaks?", a: "Us, on the same number and email you used to hire us. We reply within one business day, and any support plan that promises more is written into your quote." },
      ],
    },
    {
      kind: "cta",
      title: "Tell us what's slowing you down",
      body: "A few lines are enough. We'll reply within one business day and say plainly whether we're the right people for it.",
      primary: { label: "Contact us", href: "/contact" },
      secondary: { label: "See starting prices", href: "/pricing" },
    },
  ],
  updated: "2026-12-28",
};
