// Case studies of Rajmudra's own products. Each one is about a decision we made,
// so it doesn't repeat the product page. Facts match lib/pages/<product>.tsx.
// Only Meeticulous and The Parliament are live.
import type { CaseStudy } from "./case-studies";

type Entry = {
  slug: string; name: string; category: string; tagline: string; description: string; summary: string;
  title: string; tags: string[]; accent: string; liveUrl: string; status: string;
  problem: [title: string, body: string];
  decisions: { title: string; rows: [title: string, body: string][] };
  now: [title: string, body: string];
  closing: [title: string, body: string];
};

// The two that are live show their real home page. The Parliament's is nnawca.org, which runs on it.
const SCREENS: Record<string, CaseStudy["image"]> = {
  meeticulous: { src: "/products/meeticulous-home.png", width: 1600, height: 900 },
  "the-parliament": { src: "/products/parliament-nnawca.png", width: 1600, height: 860 },
};

const product = (e: Entry): CaseStudy => ({
  slug: e.slug, name: e.name, tagline: e.tagline, category: e.category, summary: e.summary,
  metaDescription: e.description, accent: e.accent, image: SCREENS[e.slug] ?? null, tags: e.tags,
  href: `/case-studies/${e.slug}`, liveUrl: e.liveUrl,
  meta: { services: ["Idea", "design", "code", "support"] },
  content: {
    hero: { title: e.title, summary: e.summary, badge: e.status },
    sections: [
      { eyebrow: "The problem", title: e.problem[0], body: e.problem[1] },
      { eyebrow: "Decisions", title: e.decisions.title, body: "", table: { rows: e.decisions.rows.map(([key, value]) => ({ key, value })) } },
      { eyebrow: "Today", title: e.now[0], body: e.now[1] },
    ],
    closing: { title: e.closing[0], body: e.closing[1], ctaLabel: "Book a demo", ctaHref: "/book-a-demo" },
  },
});

export const productCaseStudies: CaseStudy[] = [
  product({
    slug: "meeticulous", name: "Meeticulous", category: "Our product, live", accent: "#ffb703", status: "Live",
    tagline: "Why the payment comes before the slot",
    description: "How we designed Meeticulous, our booking and payment software for professionals in India, and why a slot is confirmed only after the client has paid.",
    summary: "Meeticulous is our booking software for people who sell their time. One decision shaped the rest of it: a slot belongs to the client only once the money has arrived.",
    title: "The booking isn't real until it's paid",
    tags: ["Product Design", "Payments", "Scheduling"], liveUrl: "https://meeticulous.com",
    problem: ["Asking for money is the hard part", "Finding a free hour isn't what tires a physiotherapist or a tutor. Following up is. They block the time, send a UPI number, wait, send a polite reminder, and sometimes sit alone at 6pm because the client never came."],
    decisions: { title: "Four choices that followed", rows: [
      ["Pay, then confirm", "The client chooses a time and pays in the same visit. Until the payment arrives, nothing is confirmed."],
      ["No account for clients", "A one-time code is enough. Asking a first-time client to create a password loses the booking."],
      ["Refund rules shown early", "The professional sets them and the client reads them before paying, so nobody argues about them later."],
      ["AI drafts, a person approves", "It can write the description of a service, but nothing appears on the page until the owner has read it."],
    ] },
    now: ["We run it every day", "Meeticulous is open to anyone at meeticulous.com, with a Starter plan that has no monthly fee. We answer its support emails and pay its hosting bill, so we live with every choice on this page."],
    closing: ["Does your business run on appointments?", "We can show you how this one works inside, and tell you whether you need your own system or a ready-made page."],
  }),
  product({
    slug: "the-parliament", name: "The Parliament", category: "Our product, live", accent: "#0b7a6e", status: "Live at nnawca.org",
    tagline: "One register that outlasts the committee",
    description: "How we built The Parliament, a member platform for associations that keeps dues, roles and records in one register. It runs nnawca.org in Nagpur today.",
    summary: "The Parliament is our member platform for associations and institutions. We designed it for the week after an election, when a new committee takes over the records.",
    title: "What happens when the secretary changes?",
    tags: ["Membership", "Payments", "Access Control"], liveUrl: "https://nnawca.org",
    problem: ["The register lives on one person's laptop", "In many associations the member list is a spreadsheet, the dues are screenshots on the treasurer's phone, and the notices are somewhere in WhatsApp. When the committee changes, the new team inherits whatever it can find."],
    decisions: { title: "What we decided early", rows: [
      ["Payment and membership are one record", "When dues are paid, the member's status and renewal date change with them. There is no second list to update."],
      ["Power belongs to the role", "The treasurer sees payments because they are the treasurer. At handover, you change the role and leave the records alone."],
      ["Every admin action is logged", "If a member is approved or suspended, the log shows who did it."],
      ["WhatsApp can stay", "Members keep their groups for conversation. The platform holds the register, the money and the official notices."],
    ] },
    now: ["In use in Nagpur", "The Parliament runs nnawca.org, the site of the Nagpur Navodaya Alumni Welfare and Charitable Association. Its events, gallery and membership pages are public, so you can look around before you talk to us."],
    closing: ["Is your next election coming up?", "Bring your member list and tell us who keeps it now. We'll show you what the handover could look like."],
  }),
  product({
    slug: "alluminaty", name: "Alluminaty", category: "Our product, by demo", accent: "#231a5b", status: "Built, shown by demo",
    tagline: "Proving that an old student is genuine",
    description: "How Alluminaty, our alumni management software for schools and colleges, checks that a person really studied there before they enter the directory.",
    summary: "Alluminaty is our alumni software for schools and colleges. The interesting part isn't the directory. It is how a person gets into it.",
    title: "Anyone can type a batch year into a form",
    tags: ["Web App", "Membership"], liveUrl: "/products/alluminaty",
    problem: ["A list nobody trusts is no use", "Schools do have records of former students. They sit in admission registers, old spreadsheets and three Facebook groups. Nobody can say which phone numbers still work, or whether a person asking to join was ever a student."],
    decisions: { title: "How we made the list reliable", rows: [
      ["A batch-mate vouches", "The system suggests verified alumni from the same batch. One of them confirms that they studied together."],
      ["The office has the last word", "An admin approves each person from a single queue. The verified mark appears only after that."],
      ["Groups fill themselves", "Once approved, a student of 2009 lands in the 2009 group. No volunteer has to add people one by one."],
      ["The school can take the list out", "The member list exports to a spreadsheet file at any time."],
    ] },
    now: ["Built on something that runs", "Alluminaty shares its foundation with The Parliament, which runs the alumni network at nnawca.org. We show Alluminaty by demo, and quote for each institution after seeing its records."],
    closing: ["Do you know where your 2009 batch is?", "Tell us how your office keeps alumni records. We'll show you what one batch would see."],
  }),
  product({
    slug: "ticket-dino", name: "Ticket Dino", category: "Our product, launching soon", accent: "#fe5100", status: "Launching soon",
    tagline: "Designing for the last seat and the gate",
    description: "How we designed Ticket Dino, our event ticketing software that is launching soon, around two problems: the last seat sold twice and the queue at the gate.",
    summary: "Ticket Dino is our ticketing software for organisers, and it is launching soon. Selling a ticket is simple. We spent our time on the two moments when it goes wrong.",
    title: "Two people, one seat, both have paid",
    tags: ["Product Design", "Ticketing", "Payments"], liveUrl: "/products/ticket-dino",
    problem: ["Ticketing fails at the edges", "For most of a sale nothing interesting happens. Then two people reach for the last seat in the same minute. A week later, two hundred people reach the gate in the same ten minutes, some of them holding a forwarded screenshot."],
    decisions: { title: "What we designed for", rows: [
      ["A seat on hold", "When someone starts paying, their seat is held for ten minutes. Nobody else can pay for it in that time."],
      ["A code that works once", "Every ticket has its own QR code. The second scan of the same code is refused, so a screenshot gets one person in."],
      ["A phone is the scanner", "Gate staff use an ordinary phone camera, or type the code if a screen is cracked."],
      ["A live count at the door", "The organiser can see how many people are inside while the event is running."],
    ] },
    now: ["Not open yet", "We haven't announced a date. If you have an event coming up, tell us when it is and we'll say plainly whether Ticket Dino will be ready for it."],
    closing: ["Has one of your events gone wrong at the gate?", "Tell us what happened. That story is more useful to us than a feature list."],
  }),
  product({
    slug: "coffee-for-me", name: "Coffee and Toffee", category: "Our product, by demo", accent: "#0b7a6e", status: "Built, shown by demo",
    tagline: "Making a ₹50 tip worth sending",
    description: "How we designed Coffee and Toffee, our tipping page for Indian creators, so that a ₹50 tip by UPI is worth the trouble for the fan and for the creator.",
    summary: "Coffee and Toffee is our support page for Indian creators. We started from the smallest payment a fan might make and worked back from there.",
    title: "What does it take to send someone ₹50?",
    tags: ["Product Design", "Payments", "Creator Tools"], liveUrl: "/coffee-and-toffee",
    problem: ["Small amounts can't carry big fees", "Someone enjoys a video and wants to give ₹50. Many tipping sites are built around dollars and cards. By the time a fee and a conversion are taken out, the gesture has lost most of its value."],
    decisions: { title: "What we kept, and what we cut", rows: [
      ["UPI first", "Fans pay in rupees from the app they already use. Cards and net banking also work."],
      ["No platform fee on tips", "Only the payment company's own charge applies. The fan can choose to cover that as well."],
      ["The bank account is the creator's", "Razorpay sends the money on to the creator. There is no wallet to withdraw from."],
      ["The supporter list can leave", "Creators can download it as a spreadsheet whenever they want."],
    ] },
    now: ["Ready to be shown", "The product is built, and we show it by demo. It works in Indian rupees only, so a creator whose fans mostly live abroad will be better served elsewhere."],
    closing: ["Do people already want to pay you?", "Send us a link to your work and we'll show you what your page could look like."],
  }),
];
