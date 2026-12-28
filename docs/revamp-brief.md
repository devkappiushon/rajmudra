# Rajmudra revamp: brief

Decided with the founder on 28 December 2026. Status: waiting for his approval.

## Goal
A visitor should feel within one screen that this is a serious company: it builds the digital infrastructure a business runs on, AI first, and it has a full multimedia agency beside it. The design language and colours stay.

## Decisions
- **Structure:** one homepage that leads with AI infrastructure and opens into two sections, Infrastructure and Media.
- **Buyers:** funded startups and mid-size firms, institutions and associations, local businesses in Nagpur.
- **Infrastructure sells:** AI agents and automation; custom software and AI apps; websites, stores and AI search. No voice assistant page.
- **Media sells:** video, reels and ad films; brand identity and graphic design; animation, motion and AI video; social media, ads and copy; SEO.
- **Prices:** websites from ₹25,000; software and AI from ₹1.5 lakh; monthly work from ₹20,000.
- **Proof:** real only. Remove invented quotes, placeholder case studies and "4.5/5 from over 100 reviews".
- **Logos:** two groups, "Clients" and "Brands our founder has worked on".
- **Images:** the flat drawn style of the fort, plus real product screens and real team photos.
- **30 Days, 30 Websites** becomes **28 Days, 28 Websites**, in February.
- **Academy** opens 1 March.
- **Restaurant Marketing** stays, for search.
- **Company:** Rajmudra Media LLP.
- **Release:** one launch, built on top of the calmer design (pull request 48).

## Words
- Home: "We build the digital infrastructure your business runs on."
- Media: "A multimedia agency for brands that want to be noticed."
- Say what a thing does before what it's called. No claim without something a visitor can open and check.
- Strongest proof: Rajmudra builds and runs its own products.

## Pages
| Group | Pages |
|---|---|
| New | `/infrastructure`, `/multimedia-agency`, AI agents and automation, custom software and AI apps, video production, brand identity, animation and AI video |
| Rewrite, keep the address | home, about, solutions, pricing, contact, case studies, careers, partners, book a demo, newsletter, write for us, all "in Nagpur" service pages, Restaurant Marketing |
| Rewrite as product pages | Alluminaty, Archflow, EZShop, Indian Sports Club, Leader, Marketing Bug, Meeticulous, The Parliament, Ticket Dino, Coffee and Toffee |
| Relaunch | 28 Days, 28 Websites (old address redirects), Academy with its opening date |
| Check facts only | legal pages. Wording changes need the founder's yes |
| Leave alone | payments, invoices, login, members and admin, apart from shared menu and footer |

## Problems to fix on the way
- Solutions says every product is live, but Ticket Dino is listed as launching soon.
- LinkedIn and Instagram links still point to Timewheel accounts. X and YouTube are empty.
- `/review` offers customers ready-written reviews to copy to Google. Replace with prompts that help them write their own.
- Old Timewheel files and unused stock images are still in `public/`.

## Build order, on one branch
1. Home, both section pages, menu, footer, shared cards and image style
2. Infrastructure and Media service pages
3. Products and case studies
4. Company pages, pricing, Academy, 28 Days
5. Images, link check, search titles, phone check, critique and fix pass

## Done means
- Every public page rewritten and seen on desktop and phone
- No invented proof, broken link, old image or empty social link
- Every old address works or redirects
- Production build passes, and the founder has approved the preview
