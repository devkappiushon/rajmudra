import type { PageContent } from "@/components/kit/types";

export const page: PageContent = {
  path: "/digital-marketing-company-in-nagpur",
  name: "Digital marketing",
  parent: { name: "Multimedia agency", path: "/multimedia-agency" },
  meta: {
    title: "Digital Marketing Company in Nagpur for Google and Meta Ads",
    description: "Digital marketing company in Nagpur for Google and Meta ads, content, email and WhatsApp. See where every rupee goes. From ₹20,000 a month, ad spend separate.",
  },
  hero: {
    kicker: "Digital marketing company in Nagpur",
    title: "Know what each enquiry cost you.",
    lead: "We run Google and Meta ads for businesses in Nagpur and across India, and join them to the page, email and WhatsApp message that follow. Every month you see what was spent and what came back.",
    primary: { label: "Get a plan for your budget", href: "#contact" },
    secondary: { label: "How we report spend", href: "#report" },
    pic: { scene: "postbox", name: "Enquiries", ground: "teal" },
    look: "reel",
    ground: "teal",
    frames: [{ scene: "loudspeaker", ground: "marigold" }, { scene: "laptop", ground: "sky" }, { scene: "postbox", ground: "indigo" }, { scene: "chart", ground: "magenta" }],
    facts: [
      { k: "Management", v: "from ₹20,000 a month" },
      { k: "Ad spend", v: "separate, paid to Google or Meta" },
      { k: "Ad accounts", v: "in your name" },
    ],
  },
  sections: [
    {
      kind: "answer",
      q: "What does a digital marketing company do?",
      a: "A digital marketing company brings a business enquiries and sales through online channels such as search, social media, email and WhatsApp. Rajmudra Media, based in Nagpur, focuses on Google and Meta ads, writes the content and landing pages they need, sets up the follow-up messages and reports the cost of each enquiry every month.",
    },
    {
      kind: "table",
      title: "Which channel does what",
      intro: "Each one has a job. You probably don't need all of them in the first month.",
      head: ["Channel", "Best at", "Weak at", "Start here if"],
      rows: [
        ["Google Search ads", "Reaching people who are looking right now", "Creating demand for something new", "People already search for what you sell"],
        ["Meta ads (Instagram, Facebook)", "Showing your offer to the right kind of person", "Catching urgent needs", "Your product looks good or needs explaining"],
        ["Content and SEO", "Steady visits without paying per click", "Speed", "You can wait some months for it to build"],
        ["Email", "Bringing past customers back", "Reaching strangers", "You have a list of people who agreed to hear from you"],
        ["WhatsApp", "Quick replies, reminders and repeat orders", "Mass messages to people who never asked", "Most enquiries already come there"],
      ],
    },
    {
      kind: "steps",
      title: "What should happen to an enquiry at 11pm",
      intro: "Ads often work while you're asleep. If nobody answers until noon, the money was spent for a competitor. This is an example of the path we set up.",
      items: [
        { title: "The ad", time: "11:02pm", body: "Someone searches for a modular kitchen and taps your ad." },
        { title: "The page", time: "11:03pm", body: "It opens on kitchens, with prices, photos and a WhatsApp button. It isn't your homepage." },
        { title: "The reply", time: "11:05pm", body: "An automatic WhatsApp message thanks them, asks two useful questions and says when a person will call." },
        { title: "The call", time: "10:15am", body: "Your team sees the name, the ad they came from and their answers. The result of the call goes back into the report." },
      ],
    },
    {
      kind: "rows",
      title: "What's in the monthly work",
      items: [
        { title: "Google ads", body: "Search campaigns built around the phrases buyers use, plus a list of phrases to block. A dental clinic shouldn't pay for people searching for dentistry courses.", list: ["Search and Maps placements", "Call and form tracking"] },
        { title: "Meta ads", body: "Several versions of the picture, film and opening line, so results choose the winner. We make them too, so a tired ad can be replaced without finding a new vendor.", list: ["Instagram and Facebook", "Lead forms or your own page"] },
        { title: "Landing pages and content", body: "The page has to repeat the ad's promise, load quickly on a phone and make the next step obvious. We write it. If you need a full site, that's a separate project from ₹25,000.", href: "/website-design-company-in-nagpur" },
        { title: "Email and WhatsApp", body: "Follow-ups for people who asked and went quiet, and reminders for past customers. We only message people who agreed to it. Meta charges for WhatsApp marketing messages, and we show that cost separately." },
      ],
    },
    { kind: "custom", node: <div id="report" className="scroll-mt-24" /> },
    {
      kind: "split",
      title: "How we report your spend",
      body: [
        "Clicks and impressions are easy to grow and hard to bank. Our report starts from the enquiry and works towards the sale.",
        "Here's the arithmetic with made-up numbers. You spend ₹30,000 on ads and get 60 enquiries, so each cost ₹500. Your team says 20 were serious and 6 bought. Each new customer cost ₹5,000 in ads. Now you can decide whether that's worth it, and our fee should be added to the sum too.",
      ],
      list: ["Spend, by campaign, matched to the platform's own bill", "Enquiries, with calls, forms and WhatsApp counted separately", "Quality, using the notes your sales team gives us", "What we stopped, what we'll try and why"],
      pic: { scene: "receipt", name: "Every rupee", ground: "marigold" },
      dark: true,
    },
    {
      kind: "table",
      title: "Where your money goes",
      head: ["You pay for", "Who gets it", "How it's set"],
      rows: [
        ["Management", "Rajmudra", "From ₹20,000 a month, by channels and workload"],
        ["Ad spend", "Google or Meta, from your account", "A limit you approve"],
        ["WhatsApp marketing messages", "Meta, usually through a messaging provider", "Per message delivered"],
        ["Films, animation or a new website", "Rajmudra", "Fixed quote, only if you need one"],
      ],
      note: "If your total budget is small, we may suggest starting with one channel, or fixing your Google Business Profile before you buy a single ad.",
    },
    {
      kind: "faq",
      title: "Digital marketing questions",
      items: [
        { q: "How much does digital marketing cost in Nagpur?", a: "Our management starts at ₹20,000 a month, and ad spend is separate. The fee depends on how many channels we run and how much new material they need. You get a fixed quote before we begin." },
        { q: "How much should I spend on ads?", a: "Enough to get a clear answer in a month or two. We work it out from the price of a click in your trade, how many visitors usually enquire and what a customer is worth to you. If the sum doesn't work, we'll say so before you spend." },
        { q: "Should I choose SEO or paid ads?", a: "Choose ads if you need enquiries soon, and SEO if you can invest for several months. Many businesses run ads first, learn which phrases bring buyers, then write pages for those phrases." },
        { q: "How soon will I see results?", a: "Ads can bring visits as soon as they're approved and live. The first weeks are for learning which phrases, audiences and pictures work, so judge the cost per enquiry after that. We don't promise a number of leads." },
        { q: "Who owns the ad accounts and the data?", a: "You do. Accounts are opened in your name and billed to you, and we're added as managers. If you leave, the campaign history and customer lists stay with you." },
        { q: "How do I choose a digital marketing company?", a: "Ask three things: whose name the ad account is in, what a normal report looks like, and what they'd stop doing if results were poor. Be careful of anyone who guarantees leads or a first-place ranking." },
      ],
    },
    {
      kind: "links",
      title: "Go deeper",
      items: [
        { label: "SEO in Nagpur", href: "/seo-company-in-nagpur", note: "Search visits you don't pay for by the click" },
        { label: "Social media marketing", href: "/social-media-marketing-company-in-nagpur", note: "Posts, reels and replies, month by month" },
        { label: "Video production", href: "/video-production-company-in-nagpur", note: "Ad films and product videos" },
        { label: "All media services", href: "/multimedia-agency", note: "How film, design and ads fit together" },
      ],
    },
    {
      kind: "form",
      heading: "Give us your numbers",
      blurb: "Tell us what you sell, roughly what a customer is worth and what you spend today. We'll reply within one business day with where we'd start, or tell you if ads aren't the answer yet.",
      services: ["Google ads", "Meta ads", "SEO", "Social media", "Content", "Email", "WhatsApp", "Not sure yet"],
      source: "Digital Marketing Agency in Nagpur",
    },
  ],
  schema: { type: "Service", name: "Digital marketing", serviceType: "Digital marketing and paid advertising", fromPrice: 20000, local: true },
  updated: "2026-12-28",
};
