import Image from "next/image";
import type { PageContent } from "@/components/kit/types";

/** Two real captures of the same client's home page, before and after our redesign. */
function BeforeAfter() {
  const shots = [
    { src: "/case-studies/alpha-adventures/before.jpg", w: 1600, h: 760, tag: "Before", alt: "Alpha Adventures old home page, with a photo and the words We are Alpha Adventures", note: "The first screen gives the name and three adjectives. To learn which treks are open, you scroll." },
    { src: "/case-studies/alpha-adventures/after.png", w: 1905, h: 932, tag: "After", alt: "Alpha Adventures new home page, with a trek search box, dates and categories", note: "The first screen says what's on offer and lets you pick a trek, a date and a category." },
  ];
  return (
    <section className="bg-[#ffb703] text-[#0f1111]">
      <div className="mx-auto w-full max-w-6xl px-6 py-16 md:py-24">
        <h2 className="k-h2 max-w-3xl">Same business, two first screens</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed">Alpha Adventures runs treks in Maharashtra and beyond. This is their home page before and after we redesigned it.</p>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {shots.map((s) => (
            <figure key={s.tag}>
              <Image src={s.src} alt={s.alt} width={s.w} height={s.h} sizes="(max-width: 768px) 100vw, 560px" className="aspect-[2/1] w-full rounded-xl border-[3px] border-[#0f1111] bg-[#fffdf7] object-cover object-top" />
              <figcaption className="mt-4 leading-relaxed"><strong className="k-h3 block">{s.tag}</strong>{s.note}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export const page: PageContent = {
  path: "/website-design-company-in-nagpur",
  name: "Website design",
  parent: { name: "Infrastructure", path: "/infrastructure" },
  meta: {
    title: "Website Design Company in Nagpur: Sites from ₹25,000",
    description: "Rajmudra is a website design company in Nagpur. We plan the words, design for the phone first and make it easy to call you. See real client sites and prices.",
  },
  hero: {
    title: "A website design company in Nagpur that starts with your words",
    lead: "Most business websites look fine and say very little. We work out what a buyer needs to read before they'll call you, then design the page around that.",
    primary: { label: "Tell us about your site", href: "#contact" },
    secondary: { label: "See client sites", href: "/case-studies" },
    pic: { src: "/work/eureka-coworking.jpg", alt: "Home page of Eureka Coworking, designed by Rajmudra, with separate buttons for Nagpur and Pune locations", width: 1280, height: 800 },
    look: "screen",
    ground: "marigold",
    facts: [
      { k: "Price", v: "from ₹25,000" },
      { k: "Quote", v: "fixed, in writing" },
      { k: "On screen", v: "Eureka Coworking, Nagpur and Pune" },
    ],
  },
  sections: [
    {
      kind: "answer",
      q: "What does a website design company do for a business?",
      a: "A website design company decides what your site says, in what order, and how it looks and works on a phone. Rajmudra, a website design company in Nagpur, plans the pages, writes or edits the words, designs each screen and builds the finished site. Prices start at ₹25,000, with a fixed quote before work begins.",
    },
    { kind: "custom", node: <BeforeAfter /> },
    {
      kind: "rows",
      title: "The questions a page has to answer",
      intro: "Picture someone looking for a dentist in Dharampeth at 9pm, with four tabs open. They ask the same things of every site, in roughly this order.",
      items: [
        { title: "Is this what I'm looking for?", body: "The first line should name the service and the place in plain words. \"Root canal and braces, Dharampeth\" does more work than \"Creating beautiful smiles\". We write that line before we draw anything." },
        { title: "Have they done this before?", body: "We use your own photos, projects and people, and link to things a visitor can check, such as your Google profile. If you have no photos worth using, we'll tell you which ten to take." },
        { title: "What will it cost me?", body: "You don't have to publish a rate card. A starting price, or a line on what changes the price, saves you calls from people who were never going to buy." },
        { title: "How do I ask?", body: "Phone, WhatsApp and a short form stay within reach of the thumb on every page. We ask only for what you need to reply. Each extra field gives someone a reason to leave." },
      ],
    },
    {
      kind: "work",
      title: "Client sites you can open",
      intro: "All of these are live. Try them on your phone and judge for yourself.",
      slugs: ["eureka-coworking", "linestory-studio", "alpha-adventures", "edulocus", "dru-foundation", "ashlar-studio"],
    },
    {
      kind: "split",
      title: "Sometimes the best design is to get out of the way",
      body: [
        "Linestory Studio is an architecture practice in Nagpur. People choose an architect by looking at buildings, so their home page is the buildings. There's no welcome banner to scroll past.",
        "The menu, the filter for finished and ongoing work, and the phone number stay in one quiet panel at the side. A trekking company needs the opposite treatment, which is why we don't start from a template.",
      ],
      pic: { src: "/work/linestory-studio.jpg", alt: "Linestory Studio home page, a grid of building photographs beside a fixed panel with menu and work filter", width: 1280, height: 800 },
      cta: { label: "Read the Linestory project", href: "/case-studies/linestory-studio" },
      flip: true,
    },
    {
      kind: "steps",
      title: "From first call to a design you approve",
      intro: "You see each stage and can change it before we move to the next. Changing a sentence is cheap. Changing a finished site isn't.",
      items: [
        { title: "Talk", body: "Who buys from you, what they ask on the phone, and which enquiries you'd like more of." },
        { title: "Write", body: "The page list and the actual words, in a document you can mark up." },
        { title: "Design", body: "The home page first, on phone and desktop, with your real text in it. The other pages follow from there." },
        { title: "Build and check", body: "We build it, test the forms and phone links, and put it on your own domain." },
      ],
    },
    {
      kind: "price",
      title: "What website design costs",
      intro: "This is where our websites start. A quote goes up with the number of different page designs, the writing and photography you need, and extras such as bookings or payments.",
      items: [
        {
          name: "Business website",
          from: "₹25,000",
          unit: "per project",
          includes: ["Page plan and design for phone and desktop", "Enquiry form, call and WhatsApp buttons", "Titles, descriptions and sitemap for Google", "Domain, hosting and code in your name"],
          note: "GST, domain and hosting are extra, and listed in the quote.",
        },
      ],
    },
    {
      kind: "faq",
      title: "Before you hire a designer",
      items: [
        { q: "How much does a website cost in Nagpur?", a: "Ours start at ₹25,000. You'll find cheaper offers in the city, usually a ready template with your name and photos put in. When you compare, check who writes the text, who owns the domain, how many changes are included and what renewal costs next year." },
        { q: "How long does it take to design a website?", a: "Plan for two to three weeks for a small site and four to six for a larger one, counted from the day we have your text and photos. Waiting for content is the most common delay. Your quote carries the actual dates." },
        { q: "Will a redesign hurt my Google ranking?", a: "It can, if page addresses change or useful text is dropped. We list your existing pages first, keep the addresses that already bring visitors, and redirect any that must move. Some movement after a redesign is normal, and we check Search Console for errors after launch." },
        { q: "Do you use templates?", a: "We design the pages for your business. We do reuse sound parts underneath, such as form code and image handling, because rebuilding those for every client would cost you money and gain you nothing." },
        { q: "Can the website be in Marathi or Hindi as well?", a: "Yes. Tell us at the start, because it affects the choice of typeface, the menu and the amount of writing. Each language gets its own pages, so Google can show the right one." },
        { q: "How many changes can I ask for?", a: "The number of rounds is written in your quote. Two at the design stage and one after the build is usual. Fixing our own mistakes never counts as a round." },
        { q: "What do you need from me to start?", a: "A list of what you sell, the questions customers ask most, your logo if you have one, and any photos. A phone call is enough to begin. You don't need a written brief." },
      ],
    },
    {
      kind: "links",
      title: "Where to go next",
      items: [
        { label: "What a website costs in Nagpur", href: "/blog/website-cost-nagpur", note: "And what you pay every year after" },
        { label: "Website development in Nagpur", href: "/web-development-company-in-nagpur", note: "How the site is built: speed, editing, hosting and handover" },
        { label: "Branding and logo design", href: "/branding-agency-in-nagpur", note: "If the business needs an identity before it needs a website" },
        { label: "Shopify stores", href: "/shopify-development-company-in-nagpur", note: "If people should be able to buy from the page" },
        { label: "SEO and AI search", href: "/seo-company-in-nagpur", note: "Getting found once the site is good enough to visit" },
        { label: "All prices", href: "/pricing", note: "What moves a quote up or down" },
      ],
    },
    {
      kind: "form",
      heading: "Send us your current site, or none at all",
      blurb: "Tell us what you do and who you'd like to hear from. We'll reply with what we'd change first and what it would cost.",
      services: ["Business Website", "Landing Page", "Redesign / Rebuild", "E-commerce", "Web Application", "Maintenance & Support", "Not sure yet"],
      source: "Website Design",
    },
  ],
  schema: { type: "Service", name: "Website design in Nagpur", serviceType: "Website design", fromPrice: 25000, local: true },
  updated: "2026-12-28",
};
