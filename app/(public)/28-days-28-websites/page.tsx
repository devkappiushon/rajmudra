import { KitPage, pageMetadata } from "@/components/kit/page";
import type { PageContent } from "@/components/kit/types";
import { LeadForm } from "@/components/shared/lead-form";
import { site } from "@/lib/site";

// The founder has confirmed the name and the month only. Don't add a price, a
// discount or a selection date until he does.
const page: PageContent = {
  path: "/28-days-28-websites",
  name: "28 Days, 28 Websites",
  updated: "2026-12-28",
  meta: {
    title: "28 Days, 28 Websites: Get a Business Website Built",
    description: "Through February 2027, Rajmudra in Nagpur is building 28 websites in 28 days. Tell us about your business and apply. Terms are shared before work starts.",
  },
  hero: {
    kicker: "February 2027",
    title: "28 days. 28 websites. Is one of them yours?",
    lead: "This February we're building a website a day for businesses that need one. Tell us what you do and why you need it. We'll choose 28.",
    primary: { label: "Apply for a website", href: "#contact" },
    secondary: { label: "How it works", href: "#how" },
    pic: { scene: "truck", name: "28 websites", ground: "marigold", right: "Feb 2027" },
    facts: [{ k: "When", v: "1 to 28 February 2027" }, { k: "How many", v: "28 websites" }, { k: "Terms", v: "In writing, before we start" }],
  },
  sections: [
    {
      kind: "answer",
      q: "What is 28 Days, 28 Websites?",
      a: "28 Days, 28 Websites is a challenge by Rajmudra, a software and multimedia company in Nagpur. Through February 2027 the team is building 28 business websites in 28 days. Any business can apply with a short form. Selected businesses receive the terms in writing before any work starts.",
    },
    { kind: "custom", node: <div id="how" className="scroll-mt-20" /> },
    {
      kind: "steps",
      title: "From your form to your website",
      items: [
        { title: "You apply", body: "Fill in the form below. Tell us what your business does and what a visitor should do on your site." },
        { title: "We choose", body: "A person on our team reads every application and may call you with a question or two." },
        { title: "You see the terms", body: "If you're selected, we send you what is included and what we need from you. You can still say no." },
        { title: "We build", body: "Your website gets its turn in February. You check it before it goes live." },
      ],
    },
    {
      kind: "rows",
      title: "Help us say yes",
      intro: "A website goes up quickly when the owner is ready. These things help more than a long application.",
      items: [
        { title: "One clear job", body: "\"I want patients in Dharampeth to book by WhatsApp\" tells us what to build. \"I want a modern website\" doesn't." },
        { title: "Your own photos", body: "Your shop, your team, your food, your site work. Clear phone pictures in daylight are fine." },
        { title: "The facts in one place", body: "Services, timings, address, phone number, and prices if you show them. A page of notes is enough." },
        { title: "Someone who can decide", body: "One person who can answer questions and approve the pages. With a day for each website, waiting for five opinions won't work." },
      ],
    },
    {
      kind: "split",
      flip: true,
      title: "Who should apply",
      body: ["A clinic that lives on referrals, a coaching class whose only page is on Instagram, a factory whose website still shows the old phone number. If people look you up and find nothing useful, apply."],
      list: ["Shops, clinics and local services", "New businesses and ideas", "Schools, trusts and associations", "Freelancers and professionals"],
      pic: { scene: "shop", name: "Your shop", ground: "sky", right: "Feb 2027" },
    },
    {
      kind: "faq",
      title: "Before you apply",
      items: [
        { q: "What will it cost me?", a: "We'll share the terms with selected businesses, in writing, before anything starts. Applying doesn't commit you to anything, and nobody will ask you for a payment in the form." },
        { q: "How will you choose the 28?", a: "We look for a clear need, an owner who is ready with the basic details, and a job that suits a quick build. Being a big or a small business makes no difference." },
        { q: "Will I own the website?", a: "Yes. With our projects, the client owns the code, the domain, the content and the accounts. We'll put that in your terms too." },
        { q: "Can I apply if I already have a website?", a: "Yes. Send us the address and tell us what's wrong with it. Replacing an old site can matter more than making a first one." },
        { q: "Can you build an online store or an app this way?", a: "It isn't the right route for a large store or custom software, which need more time than this. Write to us through the contact page and we'll plan that separately." },
        { q: "What if I'm not selected?", a: "You can still work with us at any time of the year. Our pricing page shows where projects start." },
        { q: "Wasn't this called 30 Days, 30 Websites?", a: "Yes. It moved to February, and February 2027 has 28 days." },
      ],
    },
    {
      kind: "links",
      title: "While you decide",
      items: [
        { label: "Websites we've built", href: "/case-studies", note: "Open the live sites" },
        { label: "Website design in Nagpur", href: "/website-design-company-in-nagpur", note: "If you'd rather not wait for February" },
        { label: "Pricing", href: "/pricing", note: "Where our regular projects start" },
        { label: "Free SEO report", href: "/seo-report", note: "See how your current site is doing" },
      ],
    },
    {
      kind: "custom",
      node: (
        <LeadForm
          heading="Apply for one of the 28"
          blurb="It takes about three minutes. The more specific you are about your business, the easier it is for us to say yes."
          serviceLabel="What do you need?"
          serviceOptions={["28 Days: my first website", "28 Days: replace an old website", "28 Days: website for a school, trust or association"]}
          source="28-days-28-websites"
          idPrefix="days28"
          submitLabel="Send application"
          successHeading="We have your application."
          successBody="A person on our team will read it. If your business is selected, we'll contact you with the terms before anything starts."
          infoRows={[{ k: "Email", v: site.contact.email }, { k: "Phone", v: site.contact.phone }, { k: "Based in", v: "Nagpur, India" }]}
        />
      ),
    },
  ],
};

export const metadata = pageMetadata(page);

export default function Page() {
  return <KitPage page={page} />;
}
