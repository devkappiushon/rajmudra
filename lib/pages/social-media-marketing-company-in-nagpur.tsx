import type { PageContent } from "@/components/kit/types";

export const page: PageContent = {
  path: "/social-media-marketing-company-in-nagpur",
  name: "Social media marketing",
  parent: { name: "Multimedia agency", path: "/multimedia-agency" },
  meta: {
    title: "Social Media Marketing Company in Nagpur for Reels and Ads",
    description: "Social media marketing company in Nagpur that plans, makes and publishes your posts and reels, answers comments and reports each month. From ₹20,000 a month.",
  },
  hero: {
    kicker: "Social media marketing company in Nagpur",
    title: "Social media that sounds like you, every week of the month.",
    lead: "We plan the month with you, make the posts and reels, publish them and answer the people who write back. You approve everything before it goes out.",
    primary: { label: "Plan your next month", href: "#contact" },
    secondary: { label: "See all prices", href: "/pricing" },
    pic: { scene: "loudspeaker", name: "Social", ground: "magenta" },
    look: "reel",
    ground: "magenta",
    frames: [{ scene: "phone", ground: "marigold" }, { scene: "loudspeaker", ground: "teal" }, { scene: "calendar", ground: "sky" }, { scene: "chart", ground: "indigo" }],
    facts: [
      { k: "Price", v: "from ₹20,000 a month" },
      { k: "Ad spend", v: "separate, paid from your account" },
      { k: "Your pages", v: "stay in your name" },
    ],
  },
  sections: [
    {
      kind: "answer",
      q: "What does a social media marketing company do?",
      a: "A social media marketing company decides what a business should post, makes it, publishes it, replies to people and measures what came of it. Rajmudra Media does this for businesses in Nagpur and across India, with posts, reels, captions and paid promotion handled in one monthly plan from ₹20,000, ad spend separate.",
    },
    {
      kind: "rows",
      title: "What we take off your desk",
      items: [
        { title: "The monthly plan", body: "One sheet with dates, topics, formats and the reason for each post. It includes your own calendar: admission season, a new batch, a sale, the week you're shut." },
        { title: "Design, reels and captions", body: "Made for each platform. A carousel that works on Instagram gets rewritten for LinkedIn, because the reader is in a different mood there. Captions in English, Hindi or Marathi.", list: ["Carousels and single posts", "Reels and stories"] },
        { title: "Replies", body: "Comments and messages get a first answer during office hours, Monday to Saturday. We agree which questions we can answer ourselves and which come to you, such as a complaint or a medical query." },
        { title: "Paid promotion", body: "When a post is already doing well with your followers, we can put money behind it. For full campaigns across Google and Meta, see our digital marketing work.", href: "/digital-marketing-company-in-nagpur" },
      ],
    },
    {
      kind: "table",
      title: "A sample week for a physiotherapy clinic",
      intro: "This is an invented example to show the thinking. The clinic wants people with back pain to book a first visit.",
      head: ["Day", "Post", "Why it's there"],
      rows: [
        ["Monday", "Reel: three desk stretches, shown by the clinic's own physiotherapist", "Useful to strangers, and it introduces a face"],
        ["Wednesday", "Carousel: “Do I need an X-ray before I visit?”", "Answers a question reception hears daily"],
        ["Thursday", "Story: open slots for Saturday with a WhatsApp link", "Gives ready people something to tap"],
        ["Saturday", "Photo: the exercise room at 7am, with timings", "Shows what a first visit looks like"],
      ],
      note: "Four posts with a reason beat a daily “Good morning” graphic. How many you need goes into the plan.",
    },
    {
      kind: "tiles",
      title: "Pick channels by who buys",
      intro: "Two channels looked after properly will do more for you than five that are half empty.",
      items: [
        { title: "Instagram", body: "Shops, food, fitness, travel, interiors and anything people like to look at before they visit.", ground: "magenta" },
        { title: "Facebook", body: "Local services, families and older buyers. Reviews and messages matter as much as posts.", ground: "indigo" },
        { title: "LinkedIn", body: "Firms that sell to other firms, and founders who are hiring. A person's profile often travels further than the company page.", ground: "teal" },
        { title: "YouTube", body: "Subjects people search for. A clear answer on video can keep bringing viewers long after you upload it.", ground: "orange" },
      ],
    },
    {
      kind: "split",
      title: "What the monthly report says",
      body: [
        "It's short enough to read with your tea. It says what we published, who saw it, what they did next and what we'd change.",
        "We put enquiries and saves above likes. If a format isn't working, the report says so and the next plan drops it. We never buy followers, and we'd ask you not to either: they make your real numbers unreadable.",
      ],
      list: ["Reach, and how much came from people who don't follow you", "Saves, shares, profile visits and link taps", "Messages and enquiries, with what people asked", "Next month's changes, in plain words"],
      pic: { scene: "chart", name: "Report", ground: "marigold" },
    },
    {
      kind: "price",
      title: "What it costs",
      items: [
        { name: "Monthly social media", from: "₹20,000", unit: "a month", includes: ["Monthly plan you approve", "Design, captions and publishing", "Replies to comments and messages", "Monthly report and a call"], note: "The quote states the number of posts, reels and channels." },
        { name: "Ads on social media", from: "₹20,000", unit: "a month", includes: ["Campaign and audience setup", "Ad creatives and testing", "Weekly checks on spend", "Cost per enquiry in your report"], note: "Ad spend is separate and goes straight to the platform." },
      ],
      note: "A full shoot day or a brand film is quoted separately.",
    },
    {
      kind: "faq",
      title: "Social media questions",
      items: [
        { q: "How much does social media marketing cost in Nagpur?", a: "Our monthly social media work starts at ₹20,000 a month. The price rises with the number of channels, reels and languages. Money for ads is separate, and you decide the amount." },
        { q: "How many posts do we need in a month?", a: "Enough to stay visible at a quality you can keep up. For many small businesses that's two to four good posts a week. We'd rather agree a smaller number and publish all of them than promise a post a day." },
        { q: "How long before social media brings enquiries?", a: "Expect to judge it over months, not weeks, if you aren't running ads. Paid promotion can bring messages sooner. Nobody can honestly promise a number of followers or leads, and we don't." },
        { q: "Who owns the pages and the content?", a: "You do. Pages and ad accounts are in your name and we work as added users. If we stop working together, you remove our access and keep everything." },
        { q: "Do we have to be in the videos?", a: "It helps, because people follow people. We'll make it easy with short questions and one filming session for several reels. If nobody wants to be on camera, we'll use your work, your place and voiceover." },
        { q: "Can you handle negative comments?", a: "Yes. We agree the approach first: answer calmly, move private details to a message, and pass anything serious to you. We don't delete fair criticism." },
      ],
    },
    {
      kind: "links",
      title: "Useful alongside",
      items: [
        { label: "Film a month of reels in one day", href: "/blog/film-a-month-of-reels-in-one-day", note: "A shoot plan you can copy" },
        { label: "Video production", href: "/video-production-company-in-nagpur", note: "Batch shoots for reels and ad films" },
        { label: "Branding and design", href: "/branding-agency-in-nagpur", note: "Fix the look before you post more of it" },
        { label: "SEO in Nagpur", href: "/seo-company-in-nagpur", note: "Reach people who are already searching" },
        { label: "Restaurant marketing", href: "/restaurant-marketing", note: "Social media for places that serve food" },
      ],
    },
    {
      kind: "form",
      heading: "Tell us what you post today",
      blurb: "Paste your page link and say what you'd like more of: visits, calls, orders or applicants. We'll look at the page and reply within one business day.",
      services: ["Social media strategy", "Monthly management", "Posts and reels", "Social media ads", "Comments and messages", "Not sure yet"],
      source: "Social Media Marketing Company in Nagpur",
    },
  ],
  schema: { type: "Service", name: "Social media marketing", serviceType: "Social media marketing", fromPrice: 20000, local: true },
  updated: "2026-12-28",
};
