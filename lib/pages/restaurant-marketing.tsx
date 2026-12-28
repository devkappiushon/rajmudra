import type { PageContent } from "@/components/kit/types";

export const page: PageContent = {
  path: "/restaurant-marketing",
  name: "Restaurant marketing",
  parent: { name: "Multimedia agency", path: "/multimedia-agency" },
  meta: {
    title: "Restaurant Marketing in India: Google, Reels and Orders",
    description: "Restaurant marketing for cafés, restaurants and cloud kitchens: Google listing, menu, reels, Zomato and Swiggy pages, and direct orders. From ₹20,000 a month.",
  },
  hero: {
    title: "Restaurant marketing that starts with “where should we eat?”",
    lead: "People check Google, look at a reel, open the menu and then decide. We fix each of those steps for restaurants, cafés and cloud kitchens, and help more of your regulars order from you directly.",
    primary: { label: "Send us your restaurant", href: "#contact" },
    secondary: { label: "Check it yourself first", href: "#checklist" },
    pic: { scene: "cup", name: "Full house", ground: "orange" },
    look: "reel",
    ground: "orange",
    frames: [{ scene: "map", ground: "sky" }, { scene: "cup", ground: "marigold" }, { scene: "phone", ground: "teal" }, { scene: "truck", ground: "magenta" }],
    facts: [
      { k: "Monthly work", v: "from ₹20,000, ad spend separate" },
      { k: "Works for", v: "one outlet or several" },
      { k: "Based in", v: "Nagpur, serving India" },
    ],
  },
  sections: [
    {
      kind: "answer",
      q: "What is restaurant marketing?",
      a: "Restaurant marketing is the work of getting people to find a restaurant, choose it and come back. In India that usually means a complete Google listing, a readable menu, regular photos and reels, good Zomato and Swiggy pages, and a way to order directly. Rajmudra Media does this from ₹20,000 a month.",
    },
    {
      kind: "table",
      title: "Where diners decide, and what they need there",
      head: ["Place", "The question in their head", "What has to be right"],
      rows: [
        ["Google Search and Maps", "Is it open, close and any good?", "Timings, phone, photos, menu, recent reviews with replies"],
        ["Instagram", "Does it look like my kind of place?", "Reels of real dishes, location and a link that opens the menu"],
        ["Your menu", "What will this cost us?", "Current prices, veg and non-veg marks, readable on a phone"],
        ["Zomato and Swiggy", "What arrives, and how fast?", "Clear dish names, honest photos, items in stock"],
        ["Your website or WhatsApp", "Can I order or book without an app?", "A short order path and a quick reply"],
      ],
    },
    { kind: "custom", node: <div id="checklist" className="scroll-mt-24" /> },
    {
      kind: "steps",
      title: "Test your restaurant in ten minutes",
      intro: "Do this on a phone that isn't yours, using mobile data. No agency needed.",
      items: [
        { title: "Search your name", body: "Are the timings right for today? Is the first photo one you'd choose? Tap the phone number and see who answers." },
        { title: "Search your dish", body: "Try “tarri poha near me” or whatever you're known for. If you aren't there, note who is and read their listing." },
        { title: "Open the menu", body: "From Google, then from Instagram. Count the taps, and check three prices against the printed menu." },
        { title: "Order something", body: "Order from the app and directly. Compare the time, the packing and what you were charged." },
      ],
    },
    {
      kind: "rows",
      title: "What we do each month",
      intro: "We begin with whatever is losing you customers today, which is often free to fix.",
      items: [
        { title: "Google Business Profile", body: "This is the panel people see when they search your name or “dinner near me”. We fill in the menu, dishes, timings and ordering links, add new photos and draft replies to reviews. Google lets restaurants mark a preferred ordering option, so we make sure it's the one you want." },
        { title: "Menu", body: "We rewrite dish names and descriptions so a first-time visitor knows what they're ordering, and lay the menu out for print and phone. A QR code should open a page that reads easily. Pinching a photo of a laminated card doesn't count." },
        { title: "Photos and reels", body: "One planned shoot between lunch and dinner can cover several weeks. Steam, the first cut, the tawa, the cook who's been there for years. We film food you actually serve in the portion you serve it.", href: "/video-production-company-in-nagpur" },
        { title: "Delivery app pages", body: "On Zomato and Swiggy we work on dish names, categories, photos, combos and ratings replies. We also look at each discount with you, because an offer that fills the kitchen can still lose money after commission and packing." },
        { title: "Local ads", body: "Small Google and Meta campaigns around your area, for lunch hours, a new branch or a slow Tuesday. You set the spend and it's paid from your own ad account.", href: "/digital-marketing-company-in-nagpur" },
      ],
    },
    {
      kind: "split",
      title: "Let the apps introduce you. Keep the regulars.",
      body: [
        "Delivery apps are good at bringing people who've never heard of you, and they charge a commission for it. Paying the same commission on a family that orders every Sunday makes less sense.",
        "So we give regulars an easy reason to come straight to you: a card in the bag with a QR code, a short order page or WhatsApp menu, and UPI payment. With their permission, you can also tell them when the menu changes.",
      ],
      list: ["Works alongside your app listings", "You keep the customer's number and order history", "Check your agreement with each app before pricing differently"],
      pic: { scene: "truck", name: "Direct order", ground: "teal" },
      dark: true,
    },
    {
      kind: "price",
      title: "Two ways to start",
      items: [
        { name: "Monthly restaurant marketing", from: "₹20,000", unit: "a month", includes: ["Google listing and review replies", "Posts and reels to an agreed number", "Delivery page updates", "Monthly report"], note: "Ad spend is separate. Several outlets are quoted together." },
        { name: "Website with menu and ordering", from: "₹25,000", includes: ["Menu page that's easy to update", "Table enquiry or direct order path", "WhatsApp and map links", "Your domain, in your name"], note: "The final price depends on payments and delivery rules." },
      ],
      note: "Brand identity, menu design and a full film shoot are quoted after a call.",
    },
    {
      kind: "faq",
      title: "Restaurant marketing questions",
      items: [
        { q: "How much should a restaurant spend on marketing?", a: "Start from what one more filled table or repeat order earns you after food cost, then set a limit you can hold for three months. Our monthly work starts at ₹20,000. If your listing and menu are wrong, fix those before you spend on ads." },
        { q: "How can I get more orders without Zomato and Swiggy?", a: "Give existing customers a direct route: a QR card in every bag, a short order page or WhatsApp menu, and quick UPI payment. It works best with people who already like your food, so keep the app pages for new customers." },
        { q: "How do I get more Google reviews for my restaurant?", a: "Ask at the right moment, for example when someone praises the food at the counter, and make it one tap with a QR code. Don't pay for reviews or offer a discount for them, since Google's rules don't allow it. Reply to the bad ones as well." },
        { q: "How often should a restaurant post on Instagram?", a: "As often as your kitchen can keep up without stopping service. A couple of reels a week and a story when there's a special is a sensible start for one outlet. One planned shoot can supply several weeks." },
        { q: "Do you work with small, single-outlet restaurants?", a: "Yes. A single outlet often sees the clearest benefit from a correct listing and a better menu, and those don't need a big budget. If you only need a one-time setup, ask for that." },
        { q: "How long does restaurant marketing take to work?", a: "Listing and menu fixes help from the day they're live. Reels, reviews and search build over a few months. We can't promise a number of covers, because food, service and location matter more than any of this." },
      ],
    },
    {
      kind: "links",
      title: "Useful for food businesses",
      items: [
        { label: "Branding and packaging", href: "/branding-agency-in-nagpur", note: "Boards, menus, boxes and bags" },
        { label: "Social media marketing", href: "/social-media-marketing-company-in-nagpur", note: "A monthly plan of posts and replies" },
        { label: "SEO in Nagpur", href: "/seo-company-in-nagpur", note: "Appear for dishes and areas, beyond your name" },
        { label: "Online stores on Shopify", href: "/shopify-development-company-in-nagpur", note: "Sell packed food, pickles and gift boxes" },
      ],
    },
    {
      kind: "form",
      heading: "Send us your restaurant's name",
      blurb: "Add the area and your Google or Instagram link. We'll look at it the way a hungry stranger would and reply within one business day with the first things we'd fix.",
      services: ["Google listing and reviews", "Reels and photos", "Menu design", "Zomato and Swiggy pages", "Direct orders and website", "Local ads", "All of it"],
      source: "Restaurant Marketing",
    },
  ],
  schema: { type: "Service", name: "Restaurant marketing", serviceType: "Restaurant marketing", fromPrice: 20000 },
  updated: "2026-12-28",
};
