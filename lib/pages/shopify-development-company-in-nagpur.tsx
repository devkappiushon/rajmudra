import type { PageContent } from "@/components/kit/types";

// Shopify plan prices and gateway fees are from shopify.com/in/pricing, read on
// 28 December 2026. Check them again whenever this page is edited.
export const page: PageContent = {
  path: "/shopify-development-company-in-nagpur",
  name: "Shopify development",
  parent: { name: "Infrastructure", path: "/infrastructure" },
  meta: {
    title: "Shopify Development Company in Nagpur: Stores from ₹25,000",
    description: "A Shopify development company in Nagpur for new stores, moves and repairs, from ₹25,000. Compare Shopify, a custom store and EZShop before you choose one.",
  },
  hero: {
    title: "Pick the right store first. Then we'll build it.",
    lead: "Rajmudra is a Shopify development company in Nagpur. We also build custom stores and make our own store builder, EZShop, so we can tell you when Shopify is the wrong choice.",
    primary: { label: "Talk about your store", href: "#contact" },
    secondary: { label: "Compare the three", href: "#compare" },
    pic: { scene: "shop", name: "Open for orders", ground: "sky" },
    look: "band",
    ground: "magenta",
    facts: [
      { k: "Store setup", v: "from ₹25,000" },
      { k: "Shopify plan", v: "you pay Shopify directly" },
      { k: "Store account", v: "in your name" },
    ],
  },
  sections: [
    {
      kind: "answer",
      q: "What does a Shopify development company do?",
      a: "A Shopify development company sets up your online store: theme, products, payments, shipping, taxes and apps. Rajmudra does this from Nagpur for sellers across India, from ₹25,000. We also move stores to Shopify and repair slow or cluttered ones. You own the Shopify account and pay its monthly plan directly.",
    },
    { kind: "custom", node: <div id="compare" className="scroll-mt-20" /> },
    {
      kind: "table",
      title: "Shopify, a custom store or EZShop?",
      intro: "EZShop is ours, so read that column with care. We've included the places where it loses.",
      head: ["", "Shopify", "Custom store", "EZShop"],
      rows: [
        ["Best for", "Most brands selling products online", "Unusual pricing, products or approval steps", "Sellers inside India who want GST, COD and WhatsApp built in"],
        ["Platform cost", "₹1,994 a month on Basic, or ₹1,499 a month paid yearly", "Hosting and upkeep, which vary with the build", "Ask us for a quote"],
        ["Fee on each order", "2% on Basic with an outside payment gateway, plus the gateway's own fee", "Gateway fee only", "Gateway fee only"],
        ["GST invoices", "Through settings or an app", "Built to your needs", "Built in"],
        ["COD rules by PIN code", "Through an app", "Built to your needs", "Built in"],
        ["Themes and apps", "A very large choice", "None. You pay for each feature", "No app store, and few layouts"],
        ["Selling abroad", "Yes", "If you build for it", "No, rupees and India only"],
        ["If you leave", "Export products and orders. The theme works only on Shopify", "You own all the code", "You keep the code for your store"],
        ["Track record", "Used worldwide", "Depends on who builds it", "New. Ask for a demo and test it"],
      ],
      note: "Shopify prices and fees are from shopify.com/in/pricing on 28 December 2026. They change, so check the page before you decide.",
    },
    {
      kind: "tiles",
      title: "Our short answer",
      items: [
        { title: "Choose Shopify", body: "You sell physical products, want to run ads soon, or may sell abroad. It costs more each month and saves you from most surprises.", ground: "sky" },
        { title: "Choose custom", body: "Your order doesn't fit a normal cart. Think of made-to-measure furniture, dealer price lists, or a buyer who needs a manager's approval.", ground: "marigold", href: "/custom-software-ai-apps" },
        { title: "Choose EZShop", body: "You sell only in India, a good share of orders are cash on delivery, and paying for several small apps every month annoys you.", ground: "magenta", href: "/products/ezshop" },
      ],
    },
    {
      kind: "rows",
      title: "What we do on Shopify",
      items: [
        { title: "Set up a new store", body: "For a new brand, or for a shop that has been taking orders on Instagram and WhatsApp until now.", list: ["Theme set up in your colours and type", "Products, sizes and collections", "UPI, cards and cash on delivery", "Shipping rates and GST settings", "Policy pages, menus and search titles", "Test orders before we open"] },
        { title: "Move a store to Shopify", body: "We bring over products, customers and past orders from WooCommerce, Magento or a custom site. Shopify uses its own page addresses, so we redirect each old address to its new one. Customer passwords can't be moved. Your customers will have to set a new one, and we'll help you tell them." },
        { title: "Repair a store you already have", body: "Slow stores are often carrying apps nobody uses and photos straight from the camera. We list every app with what it costs and what it does, remove what you don't need, and fix the product and cart pages." },
        { title: "Connect it to the rest of the business", body: "Orders can go to your courier, your accounts and your WhatsApp. When no app does the job properly, we build a small private one for your store." },
      ],
    },
    {
      kind: "split",
      title: "A store doesn't bring its own customers",
      body: [
        "A shop on Sitabuldi main road gets people walking past. A new website gets none. Before you spend everything on the build, keep some budget for product photos and for the first few months of ads or content.",
        "If you can't afford both, tell us. A smaller store with twenty well-shot products is a better start than two hundred products nobody visits.",
      ],
      pic: { scene: "loudspeaker", name: "Tell people", ground: "orange" },
      cta: { label: "See ads and marketing", href: "/digital-marketing-company-in-nagpur" },
    },
    {
      kind: "faq",
      title: "Shopify questions from Indian sellers",
      items: [
        { q: "How much does a Shopify store cost in India?", a: "Our setup starts at ₹25,000. On top of that you pay Shopify for its plan, ₹1,994 a month on Basic or ₹1,499 a month if you pay yearly, plus your payment gateway, any paid apps and GST. Our quote lists each running cost so you can see the first year in full." },
        { q: "Does Shopify charge a commission on every sale?", a: "It charges a fee if you take payments through an outside gateway. On the India pricing page this is 2% on Basic, 1% on Grow and 0.6% on Advanced. Your gateway, such as Razorpay, charges its own fee as well." },
        { q: "How long does it take to build a Shopify store?", a: "Plan for three to six weeks. The setup itself is quick. Product photos, descriptions, sizes and shipping weights take the time, so begin those the day you decide." },
        { q: "Do I need Shopify Plus or a headless store?", a: "Probably not. Plus starts at ₹1,75,000 a month and suits large sellers. Headless means building your own front end on top of Shopify, which costs more to build and to maintain. Start with a normal theme and move when you hit a real limit." },
        { q: "Will I lose my Google ranking if I move to Shopify?", a: "Some change is likely, because page addresses will change. We redirect every old address, carry over titles and descriptions, and watch Search Console for errors after the move. Avoid switching in your busiest sales month." },
        { q: "Do you write the product descriptions and take photos?", a: "We can do both, quoted separately from the store. Or we can give your team a one-page guide on angles, background and what each description must include." },
        { q: "Who owns the store?", a: "You do. The Shopify account, domain, payment gateway and customer list are opened in your name with your bank details. We work as staff users, and you can remove us at any time." },
      ],
    },
    {
      kind: "links",
      title: "Read before you decide",
      items: [
        { label: "EZShop, our store builder", href: "/products/ezshop", note: "What it includes and what it doesn't have yet" },
        { label: "Custom software and AI apps", href: "/custom-software-ai-apps", note: "For orders that don't fit a normal cart" },
        { label: "Product video and photography", href: "/video-production-company-in-nagpur", note: "Shown on the page and used again in ads" },
        { label: "SEO and AI search", href: "/seo-company-in-nagpur", note: "Getting category and product pages found" },
        { label: "Website development", href: "/web-development-company-in-nagpur", note: "If you need enquiries, not a cart" },
      ],
    },
    {
      kind: "form",
      heading: "Tell us what you sell",
      blurb: "How many products, where you ship, and how you take orders today. We'll tell you which of the three we'd choose and why.",
      services: ["New Shopify Store", "Store Migration", "Theme Redesign", "Custom App Development", "Maintenance & Support", "Not sure which platform"],
      source: "Shopify Development",
    },
  ],
  schema: { type: "Service", name: "Shopify development in Nagpur", serviceType: "Shopify store development", fromPrice: 25000, local: true },
  updated: "2026-12-28",
};
