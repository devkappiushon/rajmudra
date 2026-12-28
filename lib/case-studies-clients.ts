// Client work. Everything under "On the site" was read on the live site on
// 28 December 2026. No results, quotes or traffic numbers: a visitor can't check them.
// adetc-studios and power-consilium were offline that day, so they have no link and no
// screenshot. Add liveUrl and image back when the sites respond.
import type { CaseStudy } from "./case-studies";

type Row = [title: string, body: string];
type Entry = {
  slug: string; name: string; category: string; tagline: string; description: string; summary: string;
  title: string; tags: string[]; services: string[]; accent: string; liveUrl?: string;
  problem: { title: string; body: string; bullets?: string[] };
  site?: { title: string; rows: Row[] };
  extra?: CaseStudy["content"]["sections"];
  closing: [title: string, body: string];
};

const study = (e: Entry): CaseStudy => ({
  slug: e.slug, name: e.name, tagline: e.tagline, category: e.category, summary: e.summary,
  metaDescription: e.description, accent: e.accent, tags: e.tags,
  image: e.liveUrl ? { src: `/work/${e.slug}.jpg`, width: 1280, height: 800 } : null,
  href: `/case-studies/${e.slug}`, liveUrl: e.liveUrl,
  meta: { client: e.name, services: e.services },
  content: {
    hero: { title: e.title, summary: e.summary },
    sections: [
      { eyebrow: "The problem", ...e.problem },
      ...(e.site ? [{ eyebrow: "On the site", title: e.site.title, body: "", table: { rows: e.site.rows.map(([key, value]) => ({ key, value })) } }] : []),
      ...(e.extra ?? []),
    ],
    closing: { title: e.closing[0], body: e.closing[1], ctaLabel: "Tell us about it", ctaHref: "/contact" },
  },
});

const WEB = ["Website design", "Development"];

export const clientSiteCaseStudies: CaseStudy[] = [
  study({
    slug: "eureka-coworking", name: "Eureka Coworking", category: "Coworking, Nagpur and Pune", accent: "#0b7a6e",
    tagline: "Two cities, and one free tour to book",
    description: "How the Eureka Coworking website sends people looking for desks, cabins or meeting rooms to the right branch in Nagpur or Pune, then to a free tour.",
    summary: "Eureka rents desks, cabins and meeting rooms in Nagpur and Pune. Nobody signs up for an office from a web page, so this site is built to get people through the door.",
    title: "A coworking website that asks for a visit",
    tags: ["Coworking", "Web Design", "Local SEO"], services: WEB, liveUrl: "https://eurekacoworking.in/",
    problem: {
      title: "Which branch is near me?",
      body: "A chartered accountant who wants a quiet desk near Mate Square has no use for a page about Baner Road. The first thing a visitor needs to settle is the city. The second is whether the place feels right, and only a visit answers that.",
    },
    site: { title: "What to look for on the site", rows: [
      ["City first", "Nagpur and Pune are the two buttons on the opening screen, and each city has its own page."],
      ["One main request", "The button in the menu says Schedule A Free Tour."],
      ["The real space", "The opening picture is Eureka's own wall and seating, so the visit holds no surprises."],
    ] },
    extra: [{ eyebrow: "Disclosure", title: "We work there too", body: "Rajmudra's office is at Eureka's Mate Square branch in Nagpur. If you come to meet us, you'll see the place this website is selling." }],
    closing: ["Do your customers need to visit first?", "Tell us what they ask on the phone before they come. That is usually what the website should answer."],
  }),
  study({
    slug: "dru-foundation", name: "DRU Foundation", category: "NGO, Mumbai", accent: "#0b7a6e",
    tagline: "Five programmes, each with its own page",
    description: "The DRU Foundation website gives five programmes for women in Mumbai a page each, and keeps donating, volunteering and partnering one click away.",
    summary: "DRU Foundation is a Mumbai NGO that works with women through skills training, food support, self-help groups and health care. Its website has to explain that work and make it simple to help.",
    title: "An NGO website where giving takes one click",
    tags: ["NGO", "Web Design"], services: WEB, liveUrl: "https://drufoundation.org/",
    problem: {
      title: "Three visitors, three questions",
      body: "A donor wants to know where the money goes. A volunteer wants to know what they would do on a Saturday. A company wants to know whom to call. If all of them land on one long page about the mission, most leave without doing anything.",
    },
    site: { title: "What to look for on the site", rows: [
      ["Programmes by name", "Hunar for skills, Annapoorna for food, Saathi for self-help groups, Swaasth for health and Gunakaar for giving. Each opens on its own page."],
      ["Donations in rupees", "The home page offers set amounts from ₹100 to ₹10,000, or any amount the donor types."],
      ["Three ways to help", "Volunteer, partner and donate sit together under Get Involved."],
    ] },
    closing: ["Does your trust or NGO need a clearer site?", "Send us your current page and the one thing you want visitors to do. We'll tell you what is in the way."],
  }),
  study({
    slug: "alpha-adventures", name: "Alpha Adventures", category: "Treks and travel, Nagpur", accent: "#fe5100",
    tagline: "Treks listed with dates, days and prices",
    description: "Alpha Adventures runs treks and trips from Nagpur. See the old and new website side by side, and how each trip now shows its place, days and price.",
    summary: "Alpha Adventures is a Nagpur operator running Sahyadri treks, backpacking trips and tours, plus programmes for companies and colleges. The new site is organised the way people plan a trip.",
    title: "From a trek poster to a trip you can plan",
    tags: ["Travel", "Web Design"], services: ["Website redesign", "Development"], liveUrl: "https://alphaadventures.in/",
    problem: {
      title: "The photo sells it, the details book it",
      body: "People fall for a picture of Kalsubai at sunrise. Then they ask how many days, how much, and whether a beginner can manage. The old home page led with a mood and a single button. The answers were further in.",
    },
    extra: [
      { eyebrow: "The change", title: "Before and after", body: "Drag the handle to compare the old home page with the redesign.", comparison: {
        before: { src: "/case-studies/alpha-adventures/before.jpg", alt: "Alpha Adventures home page before the redesign" },
        after: { src: "/case-studies/alpha-adventures/after.png", alt: "Alpha Adventures home page after the redesign" },
        aspect: "1905/932", caption: "Some pictures had not loaded when we captured the old page.",
      } },
      { eyebrow: "On the site", title: "What to look for on the site", body: "", table: { rows: [
        { key: "Search on the first screen", value: "Visitors pick a trek and a category straight away. A link to ask for a custom trip sits just below." },
        { key: "Facts on every card", value: "Place, number of days and price per person appear together, so two trips can be compared without opening both." },
        { key: "A travel calendar", value: "People who know their dates but not their destination can start from the month." },
        { key: "Groups have their own door", value: "Corporate and student programmes are separate from the weekend treks, because the person asking is different." },
      ] } },
    ],
    closing: ["Do you sell trips, classes or events by date?", "Tell us how people book with you today. We'll show you what the listing should say."],
  }),
  study({
    slug: "linestory-studio", name: "Linestory Studio", category: "Architecture, Nagpur", accent: "#ffb703",
    tagline: "The home page is the portfolio",
    description: "Linestory Studio's website opens on its projects. See how a Nagpur architecture practice shows offices, homes and restaurants with a simple works filter.",
    summary: "Linestory is an architecture and interior design studio in Nagpur. Its work covers offices, private homes and restaurants, and its website opens directly on the buildings.",
    title: "An architect's website with no welcome speech",
    tags: ["Architecture", "Portfolio", "Web Design"], services: WEB, liveUrl: "https://linestorystudio.in/",
    problem: {
      title: "Show me something like mine",
      body: "A family building a house in Besa and a company fitting out an office both want the same first answer: have you done this before? An introduction about design philosophy delays that answer. So we left it out of the home page.",
    },
    site: { title: "What to look for on the site", rows: [
      ["Projects from the first second", "Nine projects fill the screen, each with its name and place. Every one opens on its own page."],
      ["A filter that means something", "Completed, Ongoing and Interior Design. Visitors can tell finished work from work still on site."],
      ["Contact never scrolls away", "On a computer, the email, phone number and Google rating stay in the panel on the left."],
    ] },
    closing: ["Is your best work hard to find on your site?", "Pick the five projects you'd show a new client over chai. We'll build the page around those."],
  }),
  study({
    slug: "ashlar-studio", name: "Ashlar Studio", category: "Architecture, Nagpur", accent: "#fe5100",
    tagline: "Every project and service on its own page",
    description: "Ashlar Studio is an architecture and interiors practice in Nagpur. Its website gives each project and each service a page, sorted by type of building.",
    summary: "Ashlar Studio designs homes, restaurants and workplaces in Nagpur. The practice offers far more than drawings, and the website gives each service room to be explained.",
    title: "A website for a practice that does more than plans",
    tags: ["Architecture", "Portfolio", "Web Design"], services: WEB, liveUrl: "https://ashlar-studio.vercel.app/",
    problem: {
      title: "What else do you do?",
      body: "Most people call an architect for a house plan. Ashlar also handles interiors, 3D building models, renovation, valuation and turnkey work. Listed in one paragraph, those services disappear. Someone searching for a valuation needs a page about valuation.",
    },
    site: { title: "What to look for on the site", rows: [
      ["Projects sorted by type", "Residential, commercial, hospitality, interiors and planning each open as a filtered list."],
      ["Local detail", "Project pages name the part of Nagpur and the problem the design solved, such as a narrow plot in Shankarpur."],
      ["A page for each service", "Architecture, interiors, 3D building models (BIM), renovation, valuation and more, each at its own address."],
    ] },
    closing: ["Do clients know everything you offer?", "Send us your list of services. We'll tell you which ones deserve a page and which don't."],
  }),
  study({
    slug: "edulocus", name: "Edulocus", category: "Education, Nagpur", accent: "#0b7a6e",
    tagline: "Written for students and their parents",
    description: "Edulocus is a Nagpur education consultancy. Its website explains career guidance, college planning and study abroad to students and to their parents.",
    summary: "Edulocus helps students choose a career, a college or a course abroad. Its office is in Civil Lines, Nagpur. The website speaks to the student and to the parent sitting next to them.",
    title: "One decision, and a whole family reading",
    tags: ["Education", "Web Design"], services: WEB, liveUrl: "https://edulocus.vercel.app/",
    problem: {
      title: "The student isn't the only reader",
      body: "A student asks which course suits them. Their parents ask what it costs, who the counsellor is and what happens with the visa. A page that answers only one side ends in an argument at home, and nobody calls.",
    },
    site: { title: "What to look for on the site", rows: [
      ["Three clear services", "Career discovery, college planning and study abroad, each with its own page."],
      ["Parents are invited", "The site offers joint sessions with parents and says so on the home page."],
      ["The first question answered", "The FAQ states that the first career discussion is free, and what paid counselling starts from."],
      ["Five steps", "Discover, plan, shortlist, apply, achieve. A family can see where they are in the process."],
    ] },
    closing: ["Do two people decide before they call you?", "Tell us who they are and what each one worries about. We'll plan pages for both."],
  }),
  study({
    slug: "rising-sun-electric", name: "Rising Sun Electric", category: "Solar installation, Mumbai", accent: "#231a5b",
    tagline: "Solar explained by the monthly bill",
    description: "Rising Sun Electric installs solar systems in Mumbai. Its website starts from the monthly electricity bill and has a page for each kind of customer.",
    summary: "Rising Sun Electric, based in Malad, installs solar for homes, housing societies, offices and factories. The website starts with the number every customer already knows: the electricity bill.",
    title: "Selling solar without the engineering lecture",
    tags: ["Solar", "Web Design"], services: WEB, liveUrl: "https://solarrse.com/",
    problem: {
      title: "What will I save, and who does the paperwork?",
      body: "Most people asking about solar don't know what size of system they need. They know their bill, their roof and that there is a government subsidy. A site full of panel specifications talks past them.",
    },
    site: { title: "What to look for on the site", rows: [
      ["A form that asks about the bill", "Name, phone, pin code and average monthly bill. That is enough for a useful first call."],
      ["Three kinds of customer", "Residential, commercial and industrial solar have separate pages."],
      ["Pages for local areas", "Malad, Kandivali, Borivali, Andheri and Ghatkopar each have a page, because people search by neighbourhood."],
      ["The job in five steps", "Site visit, design, permits, installation and switching on, in the order they happen."],
    ] },
    closing: ["Do you sell something people find technical?", "Tell us the question you answer ten times a day. That belongs on the first screen."],
  }),
  study({
    slug: "wecos", name: "WeCos", category: "Startup services", accent: "#231a5b",
    tagline: "Nine services on one readable page",
    description: "WeCos helps startups with technology, hiring, compliance, funding and more. Its website fits nine services on one page that a busy founder can scan.",
    summary: "WeCos supports startups with everything from hiring and accounting to compliance and funding. The website has to show that range to a founder who came for only one thing.",
    title: "Nine services, for a founder who needs one",
    tags: ["Startup", "Web Design"], services: WEB, liveUrl: "https://wecos.online/",
    problem: {
      title: "A long list helps nobody",
      body: "A founder arrives with one urgent gap. It might be a compliance filing due this week or a first hire. If the site describes the whole company before it mentions that gap, the founder goes looking for a specialist.",
    },
    site: { title: "What to look for on the site", rows: [
      ["One line for each service", "Technology, marketing, hiring, compliance, accounting, funding, operations, sales and strategy. Each gets one sentence."],
      ["The people behind it", "A separate page introduces the collaborators who do the work."],
      ["Light and dark", "Visitors can switch the whole site to a dark version."],
    ] },
    closing: ["Do you offer more than people realise?", "Tell us which service pays the bills and which one you want to grow. The page should follow that."],
  }),
  study({
    slug: "leo-coffee", name: "Leo Coffee", category: "Coffee, online store", accent: "#ffb703",
    tagline: "One shop for homes, hotels and cafés",
    description: "Leo Coffee's Shopify store sells filter coffee to homes, offers plans of 3 to 24 months and takes bulk enquiries from hotels, restaurants and cafés.",
    summary: "Leo Coffee is a family-run South Indian coffee brand founded in 1910. Its Shopify store sells to homes and to hotels, restaurants and cafés from one catalogue.",
    title: "A 1910 coffee brand with a store open all night",
    tags: ["Shopify", "B2B"], services: ["Shopify development"], liveUrl: "https://www.leocoffee.co.in/",
    problem: {
      title: "A 250g buyer and a hotel buyer",
      body: "Someone who wants a small pack of Madras Blend and a hotel that orders by the kilo shouldn't have to use the same page. Running two websites isn't the answer either, because the coffee is the same. The catalogue has to branch.",
    },
    site: { title: "What to look for on the store", rows: [
      ["Coffee sorted the way people ask", "Fresh ground, packed, decoction and instant each have a collection. So does brewing equipment."],
      ["Coffee on a plan", "Customers subscribe for 3, 6, 12 or 24 months and choose a delivery date."],
      ["A section for hotels and cafés", "Bulk coffee, called HORECA in the trade, has its own collection and its own blend."],
    ] },
    closing: ["Do you sell to shops and to homes?", "Tell us how each one orders today. Shopify can often handle both without a second site."],
  }),
  study({
    slug: "everything-powerlifting", name: "Everything Powerlifting", category: "Strength gear, online store", accent: "#c90c69",
    tagline: "SEO and articles for a gear shop",
    description: "SEO and content work for Everything Powerlifting, an Indian store for lifting shoes, mouthpieces and chalk: product pages, guides and links between them.",
    summary: "Everything Powerlifting sells shoes, mouthpieces and chalk to people who lift seriously. We worked on how the store is found in search, through its product pages and its articles.",
    title: "Answer the lifter first, then show the shoe",
    tags: ["SEO", "Content"], services: ["SEO", "Content"], liveUrl: "https://everythingpowerlifting.com/",
    problem: {
      title: "People search for the problem, not the brand",
      body: "A lifter whose grip fails types a question about chalk. They don't type the name of a shop. Big retailers already crowd the plain product searches, so a specialist store does better by being the one that explains the subject properly.",
    },
    site: { title: "What the work covered", rows: [
      ["Guides for lifters", "Articles on the questions people have before they buy. The store's blog compares mouthpieces and explains how to use liquid chalk."],
      ["Product pages", "Titles and descriptions written around the words lifters use, such as deadlift shoes and squat shoes."],
      ["Links between the two", "Each guide points to the product it is about, so a reader can go straight to it."],
    ] },
    extra: [{ eyebrow: "Results", title: "Why there are no numbers here", body: "Search traffic sits in the client's private accounts, and you couldn't check it from this page. If you are considering us for SEO, ask on a call how we measure it. We'll explain it on your own site's data." }],
    closing: ["Do you know more than your website shows?", "Tell us the five questions customers ask before buying. Those are your first five articles."],
  }),
  study({
    slug: "power-consilium", name: "Power Consilium", category: "Power backup, across India", accent: "#ffb703",
    tagline: "Four kinds of UPS customer, kept apart",
    description: "Power Consilium supplies, rents and maintains UPS systems across India. How we planned a website around four services and four very different buyers.",
    summary: "Power Consilium supplies, rents and looks after UPS systems, the battery units that keep computers and machines running in a power cut. It works across India.",
    title: "A power backup website for planned and urgent calls",
    tags: ["Power Systems", "Web Design", "B2B"], services: WEB,
    problem: {
      title: "A dead battery can't wait for a brochure",
      body: "An office manager renewing a yearly maintenance contract has weeks to compare. A clinic whose UPS batteries failed this morning has an hour. When both read the same general page, the urgent one gives up first.",
      bullets: ["Yearly maintenance: what is covered and how often someone visits", "Battery replacement: a number to call now", "Rental: how long, and what it costs to return", "New systems: capacity, brand and delivery"],
    },
    extra: [{ eyebrow: "The approach", title: "Sort by urgency, then by service", body: "We gave each of the four services its own section and its own way to get in touch. The wording avoids electrical terms where a plain one exists, because the person calling often isn't the person who installed the system." }],
    closing: ["Do some of your customers call in a panic?", "Tell us what an urgent call sounds like. Your website should be ready for it."],
  }),
  study({
    slug: "adetc-studios", name: "AdEtc Studios", category: "Film production, Ahmedabad", accent: "#c90c69",
    tagline: "A film studio's website, led by the films",
    description: "AdEtc Studios makes ad films, TV commercials, brand films and documentaries in Ahmedabad. How we planned a studio website that puts the films first.",
    summary: "AdEtc Studios in Ahmedabad makes ad films, TV commercials, brand films and documentaries, and does its own editing and finishing. We designed its website around the films.",
    title: "Nobody hires a film studio for its paragraphs",
    tags: ["Video", "Web Design"], services: WEB,
    problem: {
      title: "Can I see something you've made?",
      body: "That is the first question every studio gets. A marketing head looking for a 30-second commercial wants to watch three of them, quickly, on a phone. They don't want to scroll through a documentary to get there.",
      bullets: ["Ad films", "TV commercials", "Brand films", "Documentaries"],
    },
    extra: [{ eyebrow: "The approach", title: "Films first, sorted by kind", body: "We split the portfolio into those four kinds and put it ahead of everything else. The one claim we gave words to is that editing and finishing happen inside the studio, because it changes how fast a client's corrections come back." }],
    closing: ["Does your work speak better than you do?", "Send us your three best pieces. We'll suggest how to show them."],
  }),
  study({
    slug: "shubham-datarkar", name: "Shubham Datarkar", category: "Our founder's own site", accent: "#fe5100",
    tagline: "Our founder's own site, tools and games",
    description: "The personal website of Shubham Datarkar, founder of Rajmudra: services with stated starting prices, a blog, free tools and word games, all in one place.",
    summary: "The personal site of Shubham Datarkar, who founded Rajmudra. We designed and built it to hold the consulting, writing, free tools and games in one place.",
    title: "A personal site with more than a biography",
    tags: ["Personal Brand", "SEO", "Web Design"], services: ["Design", "Development", "SEO"], liveUrl: "https://shubhamdatarkar.com/",
    problem: {
      title: "One person, too many projects",
      body: "Consulting, writing, tools and games don't fit neatly on a business card. The site opens with one sentence about being found in AI answers and keeps everything else a click away, for people who want to look around.",
    },
    site: { title: "What to look for on the site", rows: [
      ["Prices in the open", "Each service shows what it starts from, so nobody has to call just to find out."],
      ["Free tools", "Small calculators and checkers that work without an account."],
      ["Daily word games", "Puzzles that change every day, for people who came for the marketing and stayed."],
    ] },
    closing: ["Are you the face of your business?", "Tell us what you want to be asked about. We'll build the site around that one subject."],
  }),
];
