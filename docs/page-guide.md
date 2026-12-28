# How to write a Rajmudra page

Read this, `components/kit/types.ts` and `components/kit/sections.tsx` before you start.

## The company
Rajmudra Media LLP, Nagpur, Maharashtra. Founder: Shubham Datarkar. It has two sides:
- **Infrastructure** (AI first): AI agents and automation, custom software and AI apps, websites, stores, and AI search.
- **Media** (multimedia agency): video, reels and ad films; brand identity and graphic design; animation, motion and AI video; social media, ads and copy; SEO.

Line: "We build the digital infrastructure your business runs on." What makes it believable: the same team builds and runs its own ten products.
Readers: founders and operations heads at startups and mid-size firms, heads of institutions and associations, owners of local businesses in Nagpur.

## Facts you may use
- Prices: websites and stores from ₹25,000. Software and AI systems from ₹1.5 lakh. Monthly work (SEO, social, ads, content) from ₹20,000 a month, ad spend separate. Films, brand identity and animation: quoted after a call. Never show any older price.
- Live today: Meeticulous (meeticulous.com) and The Parliament (runs nnawca.org, the alumni network of a school in Nagpur). For other products say "built", "in development" or "ask for a demo". Never say live, launched or used by anyone. Ticket Dino is launching soon.
- Ten products of our own. Real client sites are in `lib/client-sites.ts` and `lib/case-studies-clients.ts`. Entries with `placeholder: true` are not real: never mention them.
- Clients own their code, domains, data and accounts. Fixed quote before work starts. Reply within one business day. Mon to Sat, 10:00 to 19:00 IST. Office: Eureka Coworking, Mate Square, Nagpur.
- WhatsApp and phone +91 79041 09359, namaskar@rajmudramedia.com.
- Team: Shubham Datarkar (founder), Durga Laxne (marketing and SEO), Aastha Nikhare (product and engineering).

## Never
- Invent a client, quote, rating, number, award, partner, certification, result or team size. If a claim can't be opened and checked, leave it out. An example must be called an example.
- Promise rankings, leads or a return. Name a logo or brand as a client unless it's in the two client files.
- Mention a Rajmudra community, membership, member login or premium. The Parliament is a "member platform".
- Mention AI voice assistants or phone bots as a service.
- Use old "Timewheel", "Desi Digital", "ecosystem" or "ownership-first" wording.

## Words
- Plain, confident and specific. Short sentences. A shop owner and a CTO should both follow it. Indian English spelling, ₹, lakh.
- Say what the thing does for the reader, then what it's called. Explain a technical word the first time.
- Active voice, "you" and "we". Sentence case. No em dashes, no slogans in pairs, no "not just X but Y", no lists of three for rhythm, no "unlock", "elevate", "seamless", "cutting-edge", "empower", "leverage", "solutions" as filler.
- Every page needs its own argument. Don't paste a paragraph from one page into another.
- Desi, not festive: local examples (a clinic in Dharampeth, a WhatsApp enquiry at 11pm, a GST invoice, a school office). No festivals, no namaste jokes, no ornament.

## Search and AI answers
- One main search phrase per page, used naturally in the title, H1 or lead, first answer and URL. Title 50 to 60 characters, before ", Rajmudra" is added. Description 140 to 160 characters.
- Second block on a service or product page: `answer`. Ask the question people really search and answer it fully in 40 to 60 words that make sense when quoted alone. Name the company once.
- 5 to 8 FAQ items that people actually ask: cost, time, ownership, what's included, how to choose, what happens after launch. First sentence answers. Do one or two web searches to find the real questions.
- Use a `table` where people compare. Link to at least four related pages with useful link words.
- 700 to 1,300 words of real content on service pages, 500 to 1,000 on products.
- Keep every existing URL. Keep useful local detail from the old page.

## Look
- Build with the kit only. Pages are a content file, `lib/pages/<slug>.tsx`, exporting `const page: PageContent`, and a short route: `export const metadata = pageMetadata(page); export default function Page() { return <KitPage page={page} />; }`.
- Vary the order and type of blocks so pages don't look cloned. 6 to 10 blocks. `steps` only for a real sequence. One `split` with `dark` at most. End with `form` or `cta`.
- Infrastructure pictures show computers, servers, chips and databases (scenes `server`, `chip`, `computer`, `database`, `laptop`). No power lines, factories, dams or water tanks, and no such comparisons in the words.
- Pictures: a `scene` label for ideas, a real screenshot for real things. The scene must suit the subject. Name on the label: 1 to 3 words. Never use picsum, stock photos or old collage images.
- Need a new drawing? Use `custom` with a small SVG in the same style: flat brand colours, 4px ink outline, no gradients or shadows. Don't edit files in `components/kit`; report what you need.
- Colours: ink #0f1111, cream #fbf4e6, orange #fe5100, marigold #ffb703, teal #0b7a6e, magenta #c90c69, indigo #231a5b.

## Working rules
- Touch only your own files. Don't edit shared files, delete old components, run git, install packages, build, type-check, or start a server.
- The site runs at http://localhost:4317. To look at a page, from the `shoot` folder next to the repo: `MSYS_NO_PATHCONV=1 timeout 60 node shot.mjs <your-tag> /path /path@390`. It writes `out/<your-tag>_path1280.png`. Two pages at a time at most: memory is short. Look at every page you make on desktop, and at least two on a phone.
- Read your own work once as a sceptical buyer and fix what sounds like any agency.
