import type { PageContent } from "@/components/kit/types";

const chat: { me?: boolean; t: string; x: string }[] = [
  { t: "11:02 pm", x: "Hello, is there an evening batch for 11th commerce? What are the fees?" },
  { me: true, t: "11:02 pm", x: "Yes, the evening batch runs Monday to Friday, 6 to 8 pm. Fees depend on the subjects, so our counsellor will take you through them. Which subjects do you need?" },
  { t: "11:04 pm", x: "Accounts and maths" },
  { me: true, t: "11:04 pm", x: "Thank you. The counsellor is free for a short call tomorrow at 11:00 am or 4:30 pm. Which suits you?" },
  { t: "11:05 pm", x: "4.30" },
  { me: true, t: "11:05 pm", x: "Booked for 4:30 pm tomorrow. We'll remind you here before the call." },
];

const behind = [
  { h: "Reads the message", b: "It picks out the class, the stream and a question about fees." },
  { h: "Checks what it's allowed to say", b: "Batch timings are on the approved list. Fees are marked for a person, so it doesn't guess a number." },
  { h: "Looks at the calendar", b: "It offers two slots that are really free, then blocks the one the parent picks." },
  { h: "Writes the CRM row", b: "CRM means your list of leads and customers. Nobody has to copy the chat into it later." },
];

const row = [
  ["Enquiry", "11th commerce, evening"],
  ["Subjects", "Accounts, maths"],
  ["Source", "WhatsApp, 11:02 pm"],
  ["Next step", "Call at 4:30 pm"],
  ["Owner", "Counsellor"],
];

function Example() {
  return (
    <section id="example" className="scroll-mt-24 border-y-[3px] border-[#0f1111] bg-[#ffb703] text-[#0f1111]">
      <div className="mx-auto w-full max-w-6xl px-6 py-16 md:py-24">
        <h2 className="k-h2 max-w-3xl">An example: one enquiry at 11 pm</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed">This is a made-up coaching class in Dharampeth, not a client. The office shut at 8. A parent writes on WhatsApp.</p>
        <div className="mt-10 grid gap-5 lg:grid-cols-[1fr_1.1fr]">
          <div className="rounded-xl border-[3px] border-[#0f1111] bg-[#fffdf7]">
            <h3 className="border-b-[3px] border-[#0f1111] bg-[#0b7a6e] px-5 py-3.5 font-semibold text-[#fffdf7]">What the parent sees</h3>
            <ol className="flex flex-col gap-3 p-5">
              {chat.map((m, i) => (
                <li key={i} className={`max-w-[85%] rounded-lg border-2 border-[#0f1111] px-4 py-3 text-[15px] leading-snug ${m.me ? "self-end bg-[#bfe0dc]" : "self-start bg-[#fbf4e6]"}`}>
                  <span className="mb-1 block text-xs font-semibold">{m.me ? "Agent" : "Parent"}, {m.t}</span>{m.x}
                </li>
              ))}
            </ol>
          </div>
          <div className="flex flex-col rounded-xl border-[3px] border-[#0f1111] bg-[#fffdf7]">
            <h3 className="border-b-[3px] border-[#0f1111] bg-[#231a5b] px-5 py-3.5 font-semibold text-[#fffdf7]">What happens behind it</h3>
            <ol className="flex-1 px-5">
              {behind.map((b, i) => (
                <li key={b.h} className="grid grid-cols-[2.25rem_1fr] gap-3 border-b-2 border-[#0f1111]/15 py-4">
                  <span className="grid size-9 place-items-center rounded-full border-[3px] border-[#0f1111] bg-[#fe5100] font-bold">{i + 1}</span>
                  <div><p className="font-bold">{b.h}</p><p className="mt-1 text-[15px] leading-relaxed text-[#0f1111]/80">{b.b}</p></div>
                </li>
              ))}
            </ol>
            <div className="p-5">
              <p className="text-sm font-semibold">The new CRM row</p>
              <dl className="mt-2 overflow-hidden rounded-lg border-2 border-[#0f1111] text-[15px]">
                {row.map(([k, v]) => <div key={k} className="grid grid-cols-[6.5rem_1fr] border-b border-[#0f1111]/20 last:border-b-0"><dt className="bg-[#fbf4e6] px-3 py-2 font-semibold">{k}</dt><dd className="px-3 py-2">{v}</dd></div>)}
              </dl>
            </div>
          </div>
        </div>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed">At 9:30 the next morning the counsellor opens one line instead of a chat to scroll through. The agent has also drafted a fee message, which goes out only after the counsellor reads it and presses send.</p>
      </div>
    </section>
  );
}

export const page: PageContent = {
  path: "/ai-automation-agency-in-nagpur",
  name: "AI agents and automation",
  parent: { name: "Infrastructure", path: "/infrastructure" },
  meta: {
    title: "AI Automation Agency in Nagpur: AI Agents for Business",
    description: "AI automation agency in Nagpur building AI agents that reply on WhatsApp, book calls and update your CRM. From ₹1.5 lakh, with your approval built in.",
  },
  hero: {
    title: "AI agents for the work that repeats every day",
    lead: "We're an AI automation agency in Nagpur. We build agents that answer enquiries, book calls, sort documents and keep your records up to date, with your team approving anything that matters.",
    primary: { label: "Describe the job", href: "#contact" },
    secondary: { label: "See an example", href: "#example" },
    pic: { scene: "chip", name: "AI agents", ground: "teal" },
    facts: [
      { k: "Build", v: "from ₹1.5 lakh" },
      { k: "AI and message usage", v: "billed at cost" },
      { k: "Reply to you", v: "within one business day" },
    ],
  },
  sections: [
    {
      kind: "answer",
      q: "What does an AI agent do for a business?",
      a: "An AI agent is software that reads a message or document, decides the next step from rules you set, and does it in your other tools. It can answer an enquiry, book a slot, update a CRM or draft a quotation. Rajmudra builds AI agents for businesses in Nagpur and across India.",
      points: ["A chatbot mostly talks. An agent also gets the task done", "Ordinary automation follows fixed steps. An agent can handle a message worded in a new way"],
    },
    { kind: "custom", node: <Example /> },
    {
      kind: "table",
      title: "Which jobs to give an agent, and which to keep",
      intro: "The test is simple: could you explain the job to a new assistant on one page, and would a mistake be easy to put right?",
      head: ["Job", "Good fit?", "Why"],
      rows: [
        ["First reply to enquiries", "Yes", "The questions repeat and the answers are already written down somewhere"],
        ["Booking and rescheduling", "Yes", "The calendar settles what is free, so there is little to get wrong"],
        ["Reading purchase orders or invoices into a sheet", "Yes, with a check", "It saves typing. A person should still compare totals and GST numbers"],
        ["Drafting quotations", "Draft only", "The agent fills the format and a person sets the price and sends it"],
        ["Payment reminders", "Yes, within limits", "Fixed wording and a fixed schedule work well. A dispute goes to a person"],
        ["Medical, legal or loan decisions", "No", "A wrong answer can harm someone, and a qualified person has to be responsible"],
        ["An angry customer", "No", "The agent should notice it and hand over at once"],
        ["A job done twice a month", "Rarely", "The build costs more than the time it saves"],
      ],
    },
    {
      kind: "split",
      dark: true,
      title: "It asks before it acts",
      body: [
        "AI can sound sure and be wrong. We plan for that from the start. The agent answers from information you've approved, and when it can't find an answer it says so and calls a person.",
        "Refunds, prices, discounts and anything that commits your business wait for a yes from someone you name.",
      ],
      list: ["A record of every message and action, so you can check what it did", "Access only to the tools and data the job needs", "A pause switch your own staff can use", "Tested on your real past questions before customers meet it"],
      pic: { scene: "laptop", name: "Human check", ground: "sky" },
    },
    {
      kind: "rows",
      title: "Tools an agent can work with",
      intro: "You keep the tools you have. If a product has an API, a doorway other software can use, we can usually connect it. We check yours before quoting.",
      items: [
        { title: "Where people write to you", body: "WhatsApp through Meta's official business platform, your website chat, forms and email." },
        { title: "Where you keep records", body: "Google Sheets, a CRM such as Zoho or HubSpot, or a system we build for you." },
        { title: "Where time and money are kept", body: "Google Calendar for slots, and Razorpay for payment links and payment status." },
        { title: "Where your answers live", body: "Price lists, policies, brochures and PDFs. You approve what goes in, and you can change it without calling us." },
      ],
    },
    {
      kind: "table",
      title: "What an AI agent costs to build and to run",
      intro: "The build is a fixed quote, paid to us. Model, message and hosting bills come from other companies, so we list them separately and pass them on at cost.",
      head: ["Cost", "Who charges", "How it's counted"],
      rows: [
        ["The build, once", "Rajmudra", "From ₹1.5 lakh for one job: mapping it, connecting the agreed tools, approval steps, testing and staff training. More tools or languages raise the price"],
        ["AI model, monthly", "The model company", "By the amount of text read and written. Short chats cost less than long documents"],
        ["WhatsApp messages, monthly", "Meta", "Per message your business sends that is delivered. Messages from customers to you are free"],
        ["Hosting and database, monthly", "The hosting company", "A monthly plan, sized to how much the agent is used"],
        ["Care and changes", "Rajmudra", "Optional, with the fee and what it covers written in your quote"],
      ],
      note: "Checked in December 2026: Meta's pricing page says each business number gets 1,000 free service messages (replies to customers) a month. Meta changes its rates, so we recheck them when we quote.",
    },
    {
      kind: "faq",
      title: "Before you hire an AI automation agency",
      items: [
        { q: "How much does an AI agent cost in India?", a: "Our builds start at ₹1.5 lakh. Ready-made WhatsApp bots cost much less per month and are fine for a fixed menu of answers. A custom agent makes sense when it has to follow your own rules and work inside your calendar, CRM or billing." },
        { q: "How long does it take to build?", a: "It depends mostly on how many tools it connects to and how ready your information is. We give dates with the quote. The first version should do one job for a small group before it's opened to everyone." },
        { q: "Can the agent reply in Hindi and Marathi?", a: "Yes, current AI models can read and write both, including Hindi typed in English letters. Quality differs by language and subject, so we test with your real messages and someone on your team who speaks the language approves the replies." },
        { q: "Will customers know they are talking to AI?", a: "We recommend telling them in the first message, along with how to reach a person. People are more patient with an assistant when it's open about what it is." },
        { q: "What happens when the agent gets something wrong?", a: "Your team sees it in the activity record, corrects the customer and pauses the agent if needed. We trace the cause, which is often a missing or outdated answer, fix it and test that case again." },
        { q: "Is our customer data safe?", a: "We give the agent only the data its job needs, and accounts stay in your name. Before work starts we list which companies process your data, such as the model provider and Meta, so you can approve them. If something shouldn't leave your systems, tell us at the scope stage." },
        { q: "Will an AI agent replace our staff?", a: "It takes over tasks, and most jobs are more than one task. Somebody still has to answer unusual questions, build trust and close the sale. Plan what your team will do with the time before you automate." },
      ],
    },
    {
      kind: "links",
      title: "Related services",
      items: [
        { label: "Custom software with AI inside", href: "/custom-software-ai-apps", note: "When you need screens and records as well as an agent" },
        { label: "Web app development in Nagpur", href: "/web-app-development-company-in-nagpur", note: "Portals and dashboards with logins" },
        { label: "Meeticulous", href: "/products/meeticulous", note: "Our own booking product, with reminders and payments" },
        { label: "All starting prices", href: "/pricing", note: "Websites, software and monthly work" },
      ],
    },
    {
      kind: "form",
      heading: "Which job would you hand over first?",
      blurb: "Tell us what comes in, what your team does with it and where it ends up. We'll say whether an agent suits it, even if the answer is no.",
      services: ["Replying to enquiries", "Bookings and reminders", "Reading documents or invoices", "Follow-ups and CRM updates", "Something else", "Not sure yet"],
      source: "AI Automation page",
    },
  ],
  schema: { type: "Service", name: "AI agents and automation", serviceType: "AI automation", fromPrice: 150000, local: true },
  updated: "2026-12-28",
};
