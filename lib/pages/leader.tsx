import type { PageContent } from "@/components/kit/types";

export const page: PageContent = {
  path: "/products/leader",
  name: "Leader",
  parent: { name: "Solutions", path: "/solutions" },
  meta: {
    title: "Google Maps lead generation tool for local sales: Leader",
    description:
      "Leader is a Google Maps lead generation tool that runs on your own computer. Search by area and trade, remove duplicates and see who to call first. Get a demo.",
  },
  hero: {
    kicker: "Leader, for local sales teams",
    title: "Build a local lead list from Google Maps",
    lead: "Type “dentist” and “Dharampeth, Sadar”. Leader searches each area, removes the repeats, checks each business's website and gives you one list with the best prospects on top.",
    primary: { label: "Ask for a demo", href: "#contact" },
    secondary: { label: "Read the source code", href: "https://github.com/sndatarkar/leader-one" },
    pic: { src: "/products/leader-leads.jpg", alt: "Leader showing a graded list of businesses, with one open to show what its website is missing", width: 1600, height: 950 },
    look: "screen",
    ground: "teal",
    facts: [
      { k: "Runs on", v: "Your Windows, Mac or Linux PC" },
      { k: "Your list is stored", v: "On that PC" },
      { k: "Source code", v: "Public on GitHub" },
      { k: "On screen", v: "Made-up businesses" },
    ],
  },
  sections: [
    {
      kind: "answer",
      q: "How do you get leads from Google Maps?",
      a: "You search one trade in one area at a time, note each business, remove repeats and check who is worth contacting. Leader, a tool built by Rajmudra, does those steps for you. It runs on your own computer and exports a ranked list that opens in Excel or Google Sheets.",
    },
    {
      kind: "steps",
      title: "From an area name to a call list",
      items: [
        { title: "Search", body: "List your areas and the types of business. 20 areas and 3 search terms make 60 searches, which take about half an hour." },
        { title: "Clean", body: "The same clinic often appears under several searches. Leader merges the copies into one row." },
        { title: "Check", body: "It opens each website and looks for an email address, a WhatsApp link and online booking." },
        { title: "Rank", body: "Established businesses with a weak or missing website rise to the top. You export the list or work through it in the app." },
      ],
    },
    {
      kind: "table",
      title: "How to read the list",
      intro: "Leader gives a reason to call, and tells you when it doesn't know.",
      head: ["Label", "What it means", "What to do"],
      rows: [
        ["Contact first", "A strong match for the kind of help you sell", "Start here, with a personal message"],
        ["Contact next", "A good match with fewer clear gaps", "Work through these second"],
        ["Check by hand", "A weak match, or no way to reach them was found", "Look them up before you spend time"],
        ["Not checked", "The app couldn't tell. It does not mean “no”", "Open the website yourself"],
      ],
    },
    {
      kind: "split",
      dark: true,
      title: "A list is not permission",
      body: [
        "Leader collects details that businesses show in public: name, address, phone, website and rating. A small shop's number may still be the owner's own phone. Treat it that way.",
        "Google's terms restrict copying content from Maps, and India's data protection law covers personal details. You are responsible for how you use the tool, so read both and take legal advice if you plan to use it at scale.",
      ],
      list: [
        "Write to one business at a time, about something real",
        "Say who you are and how to opt out",
        "Stop the first time someone says no",
        "Don't sell the list or use it for bulk messages",
      ],
      pic: { scene: "phone", name: "Ask first", ground: "orange" },
    },
    {
      kind: "rows",
      title: "What helps you keep to that",
      items: [
        { title: "A person approves every email", body: "You can connect a mailbox and write from inside the app. It starts in test mode, where every email comes to you. When real sending is on, the daily limit starts at 20." },
        { title: "“Stop” means stop", body: "Anyone who replies asking to stop goes on a do-not-contact list. A reply of any kind ends the follow-ups, and there are never more than three." },
        { title: "Nothing is uploaded to us", body: "The list sits in a file on your computer, with a backup made each day the app runs. We can't see it." },
      ],
    },
    {
      kind: "faq",
      title: "Before you use it",
      items: [
        { q: "Is it legal to collect leads from Google Maps in India?", a: "There is no single yes or no. Business names and office numbers are usually not personal data, but an owner's mobile number can be. Google's own terms also restrict copying from Maps. Please get advice for your case; we can't give legal advice." },
        { q: "What do I need to run Leader?", a: "A Windows, Mac or Linux computer with at least 8 GB of memory, and two free programs: Node.js and Docker Desktop. Setting up takes about 20 minutes if you follow the guide. You don't need a Google API key." },
        { q: "Is Leader free?", a: "The source code is public on GitHub, where you can read it and see the setup guide. If you want us to install it, train your team or change how it scores a lead, we quote for that work after a call." },
        { q: "Will every row have an email address?", a: "No. Many local businesses don't publish one. Leader shows what it found and marks the rest, so you can filter for businesses you can actually reach." },
        { q: "How many leads will I get?", a: "It depends on the trade and the area, so we don't quote a number. Try one trade in one locality with ten results first. You'll know within minutes whether the list is useful." },
      ],
    },
    {
      kind: "links",
      title: "Related",
      items: [
        { label: "AI agents and automation", href: "/ai-automation-agency-in-nagpur", note: "Follow up on enquiries you already get" },
        { label: "SEO and AI search", href: "/seo-company-in-nagpur", note: "Help customers find you instead" },
        { label: "Free SEO report", href: "/seo-report", note: "Check a website before you call its owner" },
        { label: "All our products", href: "/solutions", note: "The ten we build ourselves" },
      ],
    },
    {
      kind: "form",
      heading: "See a search run live",
      blurb: "Tell us your city, the trade you sell to and what you offer them. We'll run a small search with you on the call.",
      services: ["Demo of Leader", "Help with installing it", "Changes for our team", "Something else"],
      source: "Leader",
    },
  ],
  schema: { type: "SoftwareApplication", name: "Leader" },
  updated: "2026-12-28",
};
