import type { PageContent } from "@/components/kit/types";

// Checked against the real build (github.com/sndatarkar/indian-squad-1) on
// 28 Dec 2026: it is a fan site, not club-management software.
const BUILD = "https://sports-club-nine-tau.vercel.app/cricket";

export const page: PageContent = {
  path: "/products/indian-sports-club",
  name: "Indian Sports Club",
  parent: { name: "Solutions", path: "/solutions" },
  meta: {
    title: "Indian Sports Club: Team India Players, Fixtures and XI",
    description: "Indian Sports Club is a fan site for Indian sport, built by Rajmudra. Check players and fixtures, pick your playing XI and take a quiz. In development.",
  },
  hero: {
    kicker: "Indian Sports Club, for fans",
    title: "Team India's players, fixtures and your playing XI",
    lead: "A fan site for people who argue about the batting order. Look up a player, check the next match in Indian time, then pick the eleven you'd send out.",
    primary: { label: "Open the current build", href: BUILD },
    secondary: { label: "Build something like it", href: "#contact" },
    pic: { src: "/products/indian-sports-club-schedule.jpg", alt: "Indian Sports Club showing India's cricket schedule with dates, match, format and venue", width: 1280, height: 800 },
    look: "screen",
    ground: "sky",
    facts: [
      { k: "Sports", v: "Cricket first, others being added" },
      { k: "Match times", v: "Indian Standard Time" },
      { k: "Status", v: "In development, open to try" },
    ],
  },
  sections: [
    {
      kind: "answer",
      q: "What is Indian Sports Club?",
      a: "Indian Sports Club is a website for followers of Indian sport, built by Rajmudra in Nagpur. It brings player profiles, the match schedule, records, a quiz and a playing XI picker into one place. Cricket is the most complete section today, and the site is still in development.",
    },
    {
      kind: "rows",
      title: "What you can do on it",
      items: [
        { title: "Pick your playing XI", body: "Choose eleven players with at least one wicketkeeper. Your team is saved on your own device, with men's and women's sides kept separately." },
        { title: "Look up a player", body: "Filter the squad by batters, bowlers, all-rounders and wicketkeepers, and compare two players side by side." },
        { title: "Check the next match", body: "India's upcoming men's and women's matches with the format, venue and start time in IST." },
        { title: "Test yourself", body: "A quiz, records and short explainers for people who started following the game recently." },
      ],
    },
    {
      kind: "split",
      flip: true,
      dark: true,
      title: "Why a software company built a fan site",
      body: [
        "Sport is a hard test. Everyone arrives in the same ten minutes after a wicket, on a phone, on a weak connection, and they notice at once if a score or a name is wrong.",
        "A league, an academy or a sports brand needs the same things: fast pages, correct data and something to do between matches. We can build that for you.",
      ],
      pic: { scene: "cricket", name: "Match day", ground: "marigold" },
      cta: { label: "Tell us about your sport", href: "#contact" },
    },
    {
      kind: "faq",
      title: "Questions from fans and clubs",
      items: [
        { q: "Is Indian Sports Club an official site of any team?", a: "No. It's an independent fan site. It isn't connected with the BCCI, any league or any player." },
        { q: "Do I need an account to pick a team?", a: "No. The playing XI picker saves your team on the device you're using." },
        { q: "Which sports does it cover?", a: "Cricket has the most detail. Pages for hockey, kabaddi, badminton, football and Formula 1 are being built." },
        { q: "Can you build software to run our club?", a: "Yes, as a custom project. Fees, fixtures and ground bookings for a club would be quoted separately, starting at ₹1.5 lakh." },
      ],
    },
    {
      kind: "links",
      title: "Related",
      items: [
        { label: "Custom software and AI apps", href: "/custom-software-ai-apps", note: "For a club, league or academy" },
        { label: "Ticket Dino", href: "/products/ticket-dino", note: "Sell entry to a final or a sports day" },
        { label: "Video and ad films", href: "/video-production-company-in-nagpur", note: "Match films and player stories" },
        { label: "All our products", href: "/solutions", note: "The ten we build ourselves" },
      ],
    },
    {
      kind: "form",
      heading: "Have a sport to put online?",
      blurb: "Tell us the sport, who follows it and what you'd like them to do on the site.",
      services: ["Fan or league website", "Club or academy software", "Tournament site", "Something else"],
      source: "Indian Sports Club",
    },
  ],
  updated: "2026-12-28",
};
