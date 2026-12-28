import type { PageContent } from "@/components/kit/types";

const formats = [
  { name: "Wide, 16:9", use: "YouTube, your website, a screen at an event", w: 192, h: 108, f: "#ffb703" },
  { name: "Tall, 9:16", use: "Reels, Shorts, WhatsApp Status", w: 90, h: 160, f: "#fe5100" },
  { name: "Portrait, 4:5", use: "Instagram and Facebook feed", w: 112, h: 140, f: "#0b7a6e" },
  { name: "Square, 1:1", use: "Feed ads and product listings", w: 124, h: 124, f: "#c90c69" },
];

function Formats() {
  return (
    <section className="bg-[var(--desi-cream)]">
      <div className="mx-auto w-full max-w-6xl px-6 py-16 md:py-24">
        <h2 className="k-h2 max-w-3xl">One shoot, framed for every screen</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">A wide film cropped for a phone cuts off faces and text. We decide the shapes before the shoot, so the camera leaves room for each one.</p>
        <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {formats.map((x) => (
            <li key={x.name}>
              <svg viewBox="0 0 200 170" className="h-auto w-full max-w-[220px]" aria-hidden>
                <rect x={4} y={166 - x.h} width={x.w} height={x.h} rx={4} fill={x.f} stroke="#0f1111" strokeWidth={4} />
                <circle cx={4 + x.w / 2} cy={166 - x.h * 0.52} r={15} fill="#fffdf7" stroke="#0f1111" strokeWidth={4} />
                <path d={`M${4 + x.w / 2 - 27} 164q0-${x.h * 0.32} 27-${x.h * 0.32}t27 ${x.h * 0.32}Z`} fill="#231a5b" stroke="#0f1111" strokeWidth={4} strokeLinejoin="round" />
              </svg>
              <h3 className="k-h3 mt-5">{x.name}</h3>
              <p className="mt-1.5 text-foreground/75">{x.use}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export const page: PageContent = {
  path: "/video-production-company-in-nagpur",
  name: "Video production",
  parent: { name: "Multimedia agency", path: "/multimedia-agency" },
  meta: {
    title: "Video Production Company in Nagpur for Films and Reels",
    description: "Video production company in Nagpur for brand films, ad films, product videos and reels. What happens before, during and after a shoot, and what sets the cost.",
  },
  hero: {
    kicker: "Video production company in Nagpur",
    title: "Films people finish watching, made in Nagpur.",
    lead: "Brand films, ad films, product videos and reels. We write the script, run the shoot and edit the final cuts, and we agree what the film has to achieve before anyone books a camera.",
    primary: { label: "Ask for a film quote", href: "#contact" },
    secondary: { label: "What sets the cost", href: "#cost" },
    pic: { scene: "projector", name: "Film", ground: "indigo" },
    look: "reel",
    ground: "indigo",
    frames: [{ scene: "clapper", ground: "sky" }, { scene: "projector", ground: "orange" }, { scene: "phone", ground: "marigold" }, { scene: "shop", ground: "teal" }],
    facts: [
      { k: "Quote", v: "after a call, fixed before we shoot" },
      { k: "Reply", v: "within one business day" },
      { k: "Samples", v: "shared on a call, matched to your brief" },
    ],
  },
  sections: [
    {
      kind: "answer",
      q: "What does a video production company do?",
      a: "A video production company turns a business goal into a finished film. It writes the script, plans the shoot, brings the crew and equipment, films, edits, adds sound and captions, and exports files for each platform. Rajmudra Media handles all of this from Nagpur for brand films, ad films, product videos and reels.",
    },
    {
      kind: "rows",
      title: "Which film do you need?",
      intro: "Start with who is watching and what they already know about you.",
      items: [
        { title: "Brand film", body: "For people who are considering you and want to know who's behind the business. It suits a website homepage, an investor meeting, an annual function or a hiring page. Real people and real places matter more here than effects.", list: ["Usually one to three minutes", "Interviews, workplace, process"] },
        { title: "Ad film", body: "For people who weren't looking for you. It has one message and a few seconds to earn attention, so most of the effort goes into the script and the opening shot.", list: ["Usually 15 to 45 seconds", "Several openings to test in ads"] },
        { title: "Product video", body: "For someone who's close to buying and has a doubt. How big is it? How does it fit? What's in the box? Show the answer on camera and the product page has less explaining to do.", list: ["Demos, close-ups, unboxing", "Works on product pages and listings"] },
        { title: "Reels", body: "For being seen regularly. We plan them in batches, so one day at your shop or office can cover several weeks of posts. If you want them published for you too, that's part of our social media work.", list: ["Vertical, captioned", "Shot in batches"], href: "/social-media-marketing-company-in-nagpur" },
      ],
    },
    {
      kind: "steps",
      title: "Before, during and after the shoot",
      intro: "Changing a line in a script costs a few minutes. Changing it after the shoot can mean a second shoot, so you approve the plan first.",
      items: [
        { title: "Brief and script", time: "Before", body: "We agree the viewer, the single message and where the film will run. You approve the script and a simple storyboard." },
        { title: "Shoot plan", time: "Before", body: "Locations, people, props, permissions and a timetable for the day. You know who has to be there and when." },
        { title: "Shoot", time: "During", body: "We film to an agreed shot list. Someone from your side should be present to check facts, uniforms, labels and names." },
        { title: "Edit and delivery", time: "After", body: "A first cut for your comments, then colour, sound, captions and exports in every shape you need." },
      ],
    },
    { kind: "custom", node: <><Formats /><div id="cost" className="scroll-mt-24" /></> },
    {
      kind: "table",
      title: "What makes a film cost more or less",
      intro: "Two one-minute films can differ widely in price. These are the choices behind the difference, and most of them are yours.",
      head: ["Choice", "Keeps the cost down", "Adds to it"],
      rows: [
        ["Days and places", "One location, one day", "Several locations, travel, night shoots"],
        ["People on screen", "Your own team and customers", "Actors, models, make-up, voice artist"],
        ["Equipment and crew", "Small crew, available light", "Drone, lighting rigs, set building"],
        ["Edit", "Clean cuts, titles, licensed music", "Animation, heavy colour work, original music"],
        ["Versions", "One language, one length", "Hindi, Marathi and English versions, many cut-downs"],
      ],
      note: "We quote after a call and list each of these in the quote, so you can remove something and see what it saves.",
    },
    {
      kind: "split",
      title: "What you get at the end",
      body: [
        "You get finished files your team can use without editing software, named so you can tell which is which six months later.",
        "Raw footage is large, and agencies treat it differently. We write the terms into the quote: whether you want it, who stores it and for how long.",
      ],
      list: ["Final film in the agreed lengths and shapes", "Captions, because many people watch with the sound off", "Thumbnail or cover image", "Note of the music licence and where you may use it"],
      pic: { scene: "phone", name: "Final cut", ground: "orange" },
      cta: { label: "Plan a shoot", href: "#contact" },
    },
    {
      kind: "faq",
      title: "Video production questions",
      items: [
        { q: "How much does a corporate video cost in Nagpur?", a: "It depends on shoot days, locations, people on screen and editing, so we quote after a call. Tell us your budget if you have one. We can usually suggest a version of the idea that fits it, or say plainly when it doesn't." },
        { q: "How long does it take to make a video?", a: "A simple reel can be shot and edited in days, while a brand film with scripting, several locations and approvals usually takes weeks. Your quote has a delivery date, along with the dates by which we need your approvals." },
        { q: "Do you write the script?", a: "Yes. We interview you, draft it and read it aloud with a timer before you approve it. If you already have a script, we'll check its length and flag lines that are hard to film." },
        { q: "Can you make films in Hindi and Marathi?", a: "Yes. Tell us before the shoot, because a second language may need extra takes, another voice artist or more room on screen for text." },
        { q: "Can I see your previous films?", a: "Yes, on a call. We'll share samples close to the kind of film you want, and tell you what our part in each one was." },
        { q: "Do we have to appear on camera?", a: "No. A voiceover over shots of your work, customer interviews or animation can carry the film. That said, a founder who speaks simply often comes across better than a hired presenter." },
      ],
    },
    {
      kind: "links",
      title: "Related work",
      items: [
        { label: "Film a month of reels in one day", href: "/blog/film-a-month-of-reels-in-one-day", note: "A shoot plan you can copy" },
        { label: "Animation and explainers", href: "/animation-company-in-nagpur", note: "When there's nothing to point a camera at" },
        { label: "Digital marketing", href: "/digital-marketing-company-in-nagpur", note: "Run the finished film as an ad" },
        { label: "Branding", href: "/branding-agency-in-nagpur", note: "Titles, colours and logo that match the film" },
        { label: "Website design", href: "/website-design-company-in-nagpur", note: "A page worth sending viewers to" },
      ],
    },
    {
      kind: "form",
      heading: "Tell us about the film",
      blurb: "Who should watch it, where will it run and when do you need it? If you've seen a film you like, paste the link. We'll reply within one business day.",
      services: ["Brand film", "Ad film", "Product video", "Reels", "Event film", "Not sure yet"],
      source: "Video Production Company in Nagpur",
    },
  ],
  schema: { type: "Service", name: "Video production", serviceType: "Video production", local: true },
  updated: "2026-12-28",
};
