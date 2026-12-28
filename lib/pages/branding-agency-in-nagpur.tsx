import type { PageContent } from "@/components/kit/types";

export const page: PageContent = {
  path: "/branding-agency-in-nagpur",
  name: "Branding and design",
  parent: { name: "Multimedia agency", path: "/multimedia-agency" },
  meta: {
    title: "Branding Agency in Nagpur for Logos, Identity and Print",
    description: "Branding agency in Nagpur for logos, brand identity, packaging and print. See what an identity includes, which files to ask for and how to write a useful brief.",
  },
  hero: {
    kicker: "Branding agency in Nagpur",
    title: "A brand your painter, printer and web team can all get right.",
    lead: "We design logos, brand systems, packaging and print, then write down how to use them. The board over your shop and the header on your GST invoice should belong to the same company.",
    primary: { label: "Start a brand brief", href: "#contact" },
    secondary: { label: "How to brief us", href: "#brief" },
    pic: { scene: "signboard", name: "Identity", ground: "teal" },
    look: "reel",
    ground: "marigold",
    frames: [{ scene: "drawing", ground: "sky" }, { scene: "signboard", ground: "teal" }, { scene: "shop", ground: "magenta" }, { scene: "parcel", ground: "indigo" }],
    facts: [
      { k: "Price", v: "quoted after a call" },
      { k: "Every file you'll receive", v: "listed in the quote" },
    ],
  },
  sections: [
    {
      kind: "answer",
      q: "What does a branding agency do?",
      a: "A branding agency decides how a business should look and sound, then designs the parts that carry it: name, logo, colours, typefaces, packaging and print. Rajmudra Media does this in Nagpur for new and growing businesses, and finishes with a guideline document so other people can apply the brand correctly.",
    },
    {
      kind: "table",
      title: "What a brand identity includes",
      intro: "A logo by itself leaves everyone else guessing. These are the parts that remove the guesswork.",
      head: ["Part", "What it settles", "Where you'll notice it"],
      rows: [
        ["Logo set", "Main, small and one-colour versions", "Signboard, app icon, rubber stamp"],
        ["Colours", "Exact codes for screen, print and paint", "Your orange stays the same orange at two printers"],
        ["Typefaces", "Fonts for headings and text, including Devanagari if you use it", "Brochures, slides, Marathi boards"],
        ["Voice", "A few rules on how you write, with examples", "WhatsApp replies, captions, notices"],
        ["Templates", "Ready layouts for everyday items", "Letterhead, visiting card, invoice, social post"],
        ["Guidelines", "All of the above in one document", "Any vendor you hire later"],
      ],
      note: "You may not need all six. A single shop often needs a logo set, colours and a board. We'll quote only what you'll use.",
    },
    {
      kind: "split",
      title: "We test it where it will be used",
      body: [
        "A logo that looks fine in a presentation can fail on a delivery bag. So before you choose, we show each option in the places your customers will see it: a WhatsApp profile photo the size of a fingernail, a board read from across the road, a black and white photocopy.",
        "This is also how a decision gets made without ten people voting on their favourite colour. The option that still works in the hardest place has a real argument behind it.",
      ],
      pic: { scene: "shop", name: "On the street", ground: "marigold" },
      flip: true,
    },
    {
      kind: "tiles",
      title: "What we design",
      items: [
        { title: "Logo and identity", body: "For a new business, or one whose logo exists only as a photo of the signboard.", ground: "orange" },
        { title: "Packaging", body: "Labels, boxes and pouches, laid out with the printer's cutting template and room for the details the law asks for.", ground: "indigo" },
        { title: "Print", body: "Brochures, menus, admission booklets, standees and annual reports, supplied ready for press.", ground: "marigold" },
        { title: "Digital kit", body: "Social templates, presentation decks, email signatures and icons in the same style.", ground: "teal" },
      ],
    },
    {
      kind: "split",
      title: "Files to insist on, whoever you hire",
      body: [
        "A redesign often starts because nobody can find the original logo file. Before you pay any agency's final bill, check that you have these and can open them.",
        "Our quote lists every file you'll receive, including editable originals, and the number of revision rounds included.",
      ],
      list: ["Vector logo (SVG, PDF or AI), which prints at any size", "PNG with a clear background, for screens", "Colour codes: HEX for web, CMYK for print", "Font names and their licences", "The guideline document as a PDF"],
      pic: { scene: "parcel", name: "Handover", ground: "magenta" },
      dark: true,
    },
    { kind: "custom", node: <div id="brief" className="scroll-mt-24" /> },
    {
      kind: "rows",
      title: "How to brief a branding agency",
      intro: "One honest page is enough. If you can answer these five questions, any designer will do better work for you.",
      items: [
        { title: "Who buys from you?", body: "Describe two real customers. “A school principal comparing three vendors” helps us far more than “everyone aged 18 to 60”." },
        { title: "Why do they choose you?", body: "Use the words customers use. If they say you pick up the phone, write that down." },
        { title: "What must stay?", body: "A colour people recognise, a family name, a symbol an institution has used for decades. A redesign can keep these and still look new." },
        { title: "Where will it appear first?", body: "List the first five items you'll print or publish. They decide what we design and test first." },
        { title: "Who approves it?", body: "Name one person, two at most. We'll talk to them at the start, before anyone has fallen in love with a sketch." },
      ],
    },
    {
      kind: "faq",
      title: "Branding questions",
      items: [
        { q: "How much does branding cost in Nagpur?", a: "We quote after a call because the range is wide: a logo set for one shop and an identity with packaging for twelve products are different jobs. You get a fixed quote before work starts, with each item listed, so you can cut the scope if you need to." },
        { q: "What is the difference between a logo and a brand identity?", a: "A logo is one mark. A brand identity is the whole kit around it: colours, type, layouts, tone and rules. The logo tells people whose van it is, and the identity makes the van, the bill and the website look related." },
        { q: "How long does a brand identity take?", a: "Plan in weeks rather than days, since there are decisions between each stage. How quickly one person on your side can approve things affects the date more than the drawing does. We put the dates in the quote." },
        { q: "Will you register the trademark?", a: "No, registration is a legal process and you should use a trademark attorney. Speak to one before you settle on a name or logo, because a clash found after printing is expensive." },
        { q: "Can you redesign our logo without losing recognition?", a: "Yes. We first find out what customers actually remember, which is often a colour or the lettering, and keep that. Institutions with alumni or members usually need a careful update rather than a new symbol." },
        { q: "Do you use AI to design logos?", a: "We may use AI for early exploration, but a designer draws the final mark. A generated image can resemble someone else's work and often can't be scaled cleanly for a board." },
      ],
    },
    {
      kind: "links",
      title: "Where the brand goes next",
      items: [
        { label: "Website design", href: "/website-design-company-in-nagpur", note: "Put the new identity online, from ₹25,000" },
        { label: "Social media", href: "/social-media-marketing-company-in-nagpur", note: "Use the templates every week" },
        { label: "Video production", href: "/video-production-company-in-nagpur", note: "Introduce the new look on film" },
        { label: "Restaurant marketing", href: "/restaurant-marketing", note: "Menus, boards and packaging for food businesses" },
      ],
    },
    {
      kind: "form",
      heading: "Send us a rough brief",
      blurb: "It doesn't have to be neat. Tell us what the business does, what you use today and where the new brand will appear first. We'll reply within one business day.",
      services: ["Logo", "Full brand identity", "Redesign", "Packaging", "Print and brochures", "Not sure yet"],
      source: "Branding Agency in Nagpur",
    },
  ],
  schema: { type: "Service", name: "Branding and graphic design", serviceType: "Brand identity and graphic design", local: true },
  updated: "2026-12-28",
};
