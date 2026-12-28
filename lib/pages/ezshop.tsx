import type { PageContent } from "@/components/kit/types";

// Shopify figures are from shopify.com/in/pricing, read on 28 December 2026.
export const page: PageContent = {
  path: "/products/ezshop",
  name: "EZShop",
  parent: { name: "Solutions", path: "/solutions" },
  updated: "2026-12-28",
  meta: {
    title: "Online Store Builder in India with UPI, COD and GST",
    description: "EZShop is an online store builder for shops and brands in India, with UPI, cash on delivery and GST invoices built in. See how it compares with Shopify.",
  },
  schema: { type: "SoftwareApplication", name: "EZShop" },
  hero: {
    kicker: "EZShop by Rajmudra",
    title: "An online store that already knows UPI, COD and GST",
    lead: "EZShop is an online store builder for shops and brands that sell within India. It runs on your domain and your own payment account, and we set it up with you.",
    primary: { label: "Book a demo", href: "/book-a-demo" },
    secondary: { label: "Compare with Shopify", href: "#compare" },
    pic: { scene: "shop", name: "EZShop", ground: "magenta" },
    look: "band",
    ground: "magenta",
    facts: [
      { k: "Commission to us", v: "none on orders" },
      { k: "Sells in", v: "India, in rupees" },
      { k: "Status", v: "Built, ask for a demo" },
    ],
  },
  sections: [
    {
      kind: "answer",
      q: "What is EZShop?",
      a: "EZShop is an online store builder from Rajmudra for shops and brands in India. It gives you a store on your own domain with UPI, card and cash on delivery payments, GST invoices, Shiprocket shipping and WhatsApp order updates. EZShop takes no commission on orders. Razorpay and couriers still charge their usual fees.",
    },
    {
      kind: "rows",
      title: "What happens to an order",
      intro: "Follow one order from a boutique in Sitabuldi to a customer in Pune. It's an example, but these are the parts that normally need three apps and a spreadsheet.",
      items: [
        { title: "The customer pays, or chooses COD", body: "UPI, cards and netbanking go through your Razorpay account. The payment is checked before the order is confirmed, so a screenshot proves nothing and isn't needed.", list: ["COD with a minimum, maximum and fee", "Checkout without an account"] },
        { title: "Stock goes down by one", body: "Each size or colour has its own count. The piece is held while someone is paying, which stops the last one being sold twice.", list: ["Low-stock warning", "A reason saved for every change"] },
        { title: "The GST invoice is made", body: "Your store works out CGST and SGST for a buyer in Maharashtra, or IGST for one outside, from the delivery address. Refund the order and it makes the credit note.", list: ["HSN code and rate on each product", "Invoice numbers in order, by financial year"] },
        { title: "A courier is booked", body: "Connect Shiprocket and your staff can book a pickup and print the label from the order page. You can also block PIN codes you don't serve, or block only COD there." },
        { title: "The customer is told", body: "Updates go by email, and on WhatsApp to customers who agree to it, when the order is placed, shipped, delivered or refunded." },
      ],
    },
    {
      kind: "split",
      dark: true,
      title: "One screen for whoever packs, refunds and restocks",
      body: [
        "Orders, refunds, stock and customers sit in one admin panel. Staff see what their role allows, and an activity log shows who changed what.",
        "You can edit products, menus, policy pages and the home page sections without calling us.",
      ],
      list: ["Coupons with limits you set", "Packing slips", "Orders, customers and products export to CSV"],
      pic: { scene: "parcel", name: "Orders and stock", ground: "sky" },
      flip: true,
    },
    { kind: "custom", node: <div id="compare" className="scroll-mt-20" /> },
    {
      kind: "table",
      title: "EZShop, Shopify or a marketplace?",
      intro: "Shopify is the bigger and more proven product. A marketplace such as Amazon or Flipkart brings buyers, which neither a Shopify store nor ours will do by itself.",
      head: ["", "EZShop", "Shopify", "Marketplace"],
      rows: [
        ["Best for", "Selling only in India, with help on hand", "Many apps and themes, or selling abroad", "Reaching people already shopping there"],
        ["Running cost", "Quoted, plus hosting and your provider accounts", "Basic is ₹1,499 a month, billed yearly", "Fees on each sale, by category"],
        ["Fee on each order", "None to us", "2% on Basic with an outside payment provider", "Yes"],
        ["Payment gateway charge", "Yes, to Razorpay", "Yes, to your provider", "Depends on the marketplace"],
        ["GST invoices and COD rules", "Built in", "Through settings and apps", "Set by the marketplace"],
        ["Customer list", "Yours", "Yours", "Mostly stays with the marketplace"],
        ["Themes and add-ons", "Sections you arrange, no app store", "Very large choice", "A standard product page"],
      ],
      note: "Shopify's prices are from shopify.com/in/pricing on 28 December 2026. Check the current page before you decide. Many sellers use a marketplace to be found and their own store for repeat customers.",
    },
    {
      kind: "tiles",
      title: "When you should choose something else",
      intro: "We build Shopify stores too, so there's no reason to push you into the wrong one.",
      items: [
        { title: "You sell abroad", body: "EZShop works in rupees and within India only.", ground: "cream" },
        { title: "You need reviews or wishlists now", body: "Product reviews, wishlists and abandoned-cart reminders aren't built yet.", ground: "cream" },
        { title: "You run many warehouses", body: "One EZShop store has one stock count per item, not one for each location.", ground: "cream" },
      ],
    },
    {
      kind: "faq",
      title: "What shop owners ask",
      items: [
        { q: "How much does EZShop cost?", a: "We quote after a short call, because it depends on your catalogue and how much of the setup you want us to do. For a guide, our website and store projects start at ₹25,000. We'll also list what Razorpay, hosting and shipping will charge you." },
        { q: "Is EZShop a good Shopify alternative in India?", a: "It can be, if you sell only within India and want GST invoices, COD rules and WhatsApp updates in the store from the start. Choose Shopify if you need its app store, a wide choice of themes or sales in other currencies." },
        { q: "What do I need to open an online store?", a: "A bank account, a PAN, a Razorpay account with its identity check complete, a domain name, clear product photos and your delivery and return policy. Your accountant can tell you whether you need GST registration for what you sell." },
        { q: "Can I turn off cash on delivery for some areas?", a: "Yes. You can block COD for chosen PIN codes, set a minimum and maximum order value for it, and add a COD fee." },
        { q: "What if I'm not registered for GST?", a: "You can switch GST off in the settings and turn it on when you register." },
        { q: "Who owns the store and its data?", a: "You do. The domain, Razorpay account, customer list and orders are all in your name, and you can export them." },
        { q: "Can you move my products from Instagram or a marketplace?", a: "Yes, as part of the setup if you'd like us to. Send the photos, prices and stock in a spreadsheet and we'll add them. We'll agree the number of products in the quote." },
      ],
    },
    {
      kind: "links",
      title: "Related pages",
      items: [
        { label: "Shopify development", href: "/shopify-development-company-in-nagpur", note: "If the table points you to Shopify" },
        { label: "Website design in Nagpur", href: "/website-design-company-in-nagpur", note: "For a business that doesn't sell online" },
        { label: "SEO", href: "/seo-company-in-nagpur", note: "So people can find the store on Google" },
        { label: "Social media marketing", href: "/social-media-marketing-company-in-nagpur", note: "Posts and ads that send people to it" },
      ],
    },
    {
      kind: "cta",
      title: "Tell us what you sell",
      body: "We'll show you the store and its admin panel with products like yours. If Shopify or a marketplace suits you better, we'll say so on the call.",
      primary: { label: "Book a demo", href: "/book-a-demo" },
      secondary: { label: "Contact us", href: "/contact" },
    },
  ],
};
