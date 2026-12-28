/** Homepage questions. The page and its FAQ data both read this list. */
export type HomeFaqItem = { q: string; a: string };

export const homeFaq: { title: string; items: HomeFaqItem[] } = {
  title: "Before you call us",
  items: [
    { q: "What does Rajmudra do?", a: "Rajmudra builds the digital infrastructure a business runs on: AI agents, custom software, websites and online stores. It also has a multimedia agency for video, branding, animation, social media, ads and SEO. Rajmudra Media LLP is based in Nagpur, Maharashtra, and was founded by Shubham Datarkar." },
    { q: "What does AI-first mean in practice?", a: "It means we first look for the repeat work software can do for you: answering common enquiries, sorting leads, filling sheets, chasing documents. We build that in from the start, with a person approving anything that matters. Where plain software does the job better, we use plain software." },
    { q: "How much does a project cost?", a: "Websites and online stores start at ₹25,000. Custom software and AI systems start at ₹1.5 lakh. Monthly work such as SEO, social media or ads starts at ₹20,000 a month, with ad spend separate. You get a fixed written quote before any work begins." },
    { q: "Who owns the code, the domain and the accounts?", a: "You do. The code, domain, content, data, ad accounts and analytics are in your name. If you stop working with us, everything stays with you and keeps running." },
    { q: "Do we need both the infrastructure and the media side?", a: "No. Most projects begin with one: a website, an automation, a film or a campaign. The advantage of having both is that the people making the ad can talk to the people building the page it leads to." },
    { q: "Do you work with businesses outside Nagpur?", a: "Yes. We meet clients in Nagpur in person and work with companies across India over calls, shared documents and WhatsApp." },
    { q: "How soon will we hear back?", a: "Within one business day. A person reads every enquiry and replies with questions, a rough range and a next step." },
  ],
};
