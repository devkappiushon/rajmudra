import { SampleCampaign } from "@/components/kit/sample-campaign";
import type { PageContent } from "@/components/kit/types";

export const page: PageContent = {
  path: "/multimedia-agency",
  name: "Multimedia agency",
  family: "media",
  meta: {
    title: "Multimedia Agency in Nagpur for Film, Design and Ads",
    description: "A multimedia agency in Nagpur for video, branding, animation, social media, ads and SEO. The same team also builds the website your campaign sends people to.",
  },
  hero: {
    kicker: "Rajmudra Media",
    title: "A multimedia agency for brands that want to be noticed.",
    lead: "Your film, your logo, your posts and your ads should look like they came from the same company. We make them together in Nagpur, and we build the website they send people to.",
    primary: { label: "Tell us what you need", href: "#contact" },
    secondary: { label: "See starting prices", href: "/pricing" },
    pic: { scene: "radio", name: "Media", ground: "marigold" },
    look: "reel",
    ground: "orange",
    frames: [
      { scene: "signboard", ground: "marigold" },
      { scene: "projector", ground: "teal" },
      { scene: "bioscope", ground: "sky" },
      { scene: "phone", ground: "indigo" },
      { scene: "loudspeaker", ground: "magenta" },
    ],
    facts: [
      { k: "Monthly work", v: "from ₹20,000, ad spend separate" },
      { k: "Films, identity, animation", v: "quoted after a call" },
      { k: "Office", v: "Mate Square, Nagpur" },
    ],
  },
  sections: [
    {
      kind: "answer",
      q: "What does a multimedia agency do?",
      a: "A multimedia agency plans and makes a brand's communication across formats: video, graphic design, animation, written copy, social posts and advertising. Rajmudra Media does this from Nagpur and also builds websites, so the campaign and the page it leads to are planned as one job, with one brief and one point of contact.",
    },
    { kind: "custom", node: <SampleCampaign /> },
    {
      kind: "tiles",
      title: "Six kinds of work, one brief",
      intro: "Take one or combine them. If you only need a logo or a single reel, you won't be sold a retainer.",
      items: [
        { title: "Video production", body: "Brand films, ad films, product videos and reels, from script to final cut.", href: "/video-production-company-in-nagpur", scene: "projector", ground: "teal" },
        { title: "Branding and design", body: "Logo, colours, type, packaging and print, with written rules for using them.", href: "/branding-agency-in-nagpur", scene: "signboard", ground: "marigold" },
        { title: "Animation and AI video", body: "Explainers and motion graphics for things a camera can't show.", href: "/animation-company-in-nagpur", scene: "bioscope", ground: "sky" },
        { title: "Social media", body: "A monthly calendar, made, published and answered on the channels your buyers use.", href: "/social-media-marketing-company-in-nagpur", scene: "loudspeaker", ground: "indigo" },
        { title: "Google and Meta ads", body: "Paid campaigns joined with email and WhatsApp, reported in rupees per enquiry.", href: "/digital-marketing-company-in-nagpur", scene: "postbox", ground: "cream" },
        { title: "SEO", body: "Pages and content that help people find you on Google and in AI answers.", href: "/seo-company-in-nagpur", scene: "map", ground: "orange" },
      ],
    },
    {
      kind: "split",
      title: "Most campaigns break at the handover",
      body: [
        "Picture a clinic in Dharampeth that hires a filmmaker, a freelance designer and an ads person. The film says one thing, the poster says another, and the ad opens a homepage that mentions neither. Everyone did their part, and the patient still left.",
        "We start from the last step instead: what should this person do once they're interested? The page, the enquiry form and the WhatsApp reply are settled first. Then we make the film and the ads that lead there.",
      ],
      pic: { scene: "train", name: "One line", ground: "sky" },
      flip: true,
    },
    {
      kind: "table",
      title: "Multimedia agency, digital marketing agency or production house?",
      intro: "The names overlap, and many firms use more than one. This is how the work usually divides.",
      head: ["", "Multimedia agency", "Digital marketing agency", "Production house"],
      rows: [
        ["Main job", "Make the brand's material in several formats and put it to use", "Bring traffic and enquiries from online channels", "Shoot and edit film"],
        ["You usually get", "Films, design, copy, social posts, campaigns", "Ad campaigns, SEO, email, reports", "Finished videos in agreed formats"],
        ["Choose it when", "Your brand looks different in every place, or a launch needs many pieces", "Your material is ready and you need more people to see it", "You have a script and a media plan already"],
        ["Ask before signing", "Which parts are made in house, and who runs the project?", "Who owns the ad account and its history?", "Who keeps the raw footage, and for how long?"],
      ],
      note: "We work as the first, take on the second as monthly work, and quote film projects on their own.",
    },
    {
      kind: "rows",
      title: "Three ways clients can start",
      items: [
        { title: "A launch", body: "A new shop, product, course or branch. We agree the date, then work backwards through identity, website, film and ads.", list: ["Fixed list of pieces", "Fixed quote before work starts"] },
        { title: "A tidy-up", body: "The business has grown but the logo exists only as a JPG, the brochure is from another era and the Instagram page has its own colours. We rebuild the core identity, then replace things in order of how often customers see them.", list: ["Audit of what you use today", "Replacement order you can budget for"] },
        { title: "Monthly work", body: "Social posts, ads, content or SEO that need attention every week. Monthly work starts at ₹20,000 a month and money spent on ads is separate.", list: ["Written monthly scope", "Ad accounts stay in your name"] },
      ],
    },
    {
      kind: "links",
      title: "Websites we've already built",
      items: [
        { label: "AdEtc Studios", href: "/case-studies/adetc-studios", note: "Website for a film studio in Ahmedabad" },
        { label: "Alpha Adventures", href: "/case-studies/alpha-adventures", note: "Website for a trekking and camping operator" },
        { label: "Eureka Coworking", href: "/case-studies/eureka-coworking", note: "Website for coworking space in Nagpur and Pune" },
        { label: "Linestory Studio", href: "/case-studies/linestory-studio", note: "Website for an architecture studio in Nagpur" },
      ],
    },
    {
      kind: "faq",
      title: "Questions before you call",
      items: [
        { q: "How much does a multimedia agency in Nagpur cost?", a: "At Rajmudra, monthly work such as social media, ads, content or SEO starts at ₹20,000 a month, with ad spend separate. Films, brand identities and animation are quoted after a call because the scope changes the cost so much. Websites start at ₹25,000." },
        { q: "Can I hire you for one thing only?", a: "Yes. A single film, logo or landing page is a normal project. We'll tell you if something else has to be fixed first, for example an ad campaign that would send people to a page that doesn't load on a phone." },
        { q: "Do you work with businesses outside Nagpur?", a: "Yes. Design, animation, ads and websites are handled over calls and shared files. For a shoot in another city, travel and local crew are listed in the quote." },
        { q: "Can I see your film and design work?", a: "Ask on a call and tell us what you're planning. We don't have a public showreel yet, so we'd rather share samples that relate to your job than a link to a page with nothing on it." },
        { q: "Who will I deal with?", a: "One person who runs your project and answers for all of it. Shubham Datarkar founded the company and Durga Laxne leads marketing and SEO. You can meet us at Eureka Coworking, Mate Square." },
        { q: "Do you use AI in the work?", a: "Yes, for drafts, storyboards and some video scenes. A person checks everything before you see it, and we tell you which parts of a finished piece were made with AI." },
      ],
    },
    {
      kind: "links",
      title: "Useful next pages",
      items: [
        { label: "Website design in Nagpur", href: "/website-design-company-in-nagpur", note: "The page your campaign lands on, from ₹25,000" },
        { label: "Restaurant marketing", href: "/restaurant-marketing", note: "Google listing, menu, reels and direct orders" },
        { label: "Pricing", href: "/pricing", note: "Starting prices for every service" },
        { label: "About Rajmudra", href: "/about", note: "Who we are and what else we build" },
      ],
    },
    {
      kind: "form",
      heading: "What are you trying to get noticed for?",
      blurb: "A launch, a new look or a steady flow of enquiries: tell us in a few lines. We'll reply within one business day with questions or a suggested first step.",
      services: ["Video production", "Branding and design", "Animation and AI video", "Social media", "Google and Meta ads", "SEO", "Several of these"],
      source: "Multimedia Agency",
    },
  ],
  schema: { type: "Service", name: "Multimedia agency services", serviceType: "Video, branding, animation, social media, advertising and SEO", local: true },
  updated: "2026-12-28",
};
