// Every site link, grouped. Drives the menu, the footer and the /sitemap page.

export type SiteLink = { label: string; href: string; note?: string };
export type SiteLinkGroup = { title: string; href?: string; links: SiteLink[] };

export const infrastructureLinks: SiteLink[] = [
  { label: "AI agents and automation", href: "/ai-automation-agency-in-nagpur", note: "Repeat work, handled day and night" },
  { label: "Custom software and AI apps", href: "/custom-software-ai-apps", note: "Tools built around how you work" },
  { label: "Web apps", href: "/web-app-development-company-in-nagpur", note: "Portals, dashboards and logins" },
  { label: "Website design", href: "/website-design-company-in-nagpur", note: "Pages that bring enquiries" },
  { label: "Website development", href: "/web-development-company-in-nagpur", note: "Fast, solid and easy to edit" },
  { label: "Shopify stores", href: "/shopify-development-company-in-nagpur", note: "Set up, moved or repaired" },
];

export const mediaLinks: SiteLink[] = [
  { label: "Video and ad films", href: "/video-production-company-in-nagpur", note: "Brand films, reels and product video" },
  { label: "Brand identity", href: "/branding-agency-in-nagpur", note: "Logo, system, packaging and print" },
  { label: "Animation and AI video", href: "/animation-company-in-nagpur", note: "Explainers and motion graphics" },
  { label: "Social media", href: "/social-media-marketing-company-in-nagpur", note: "Planned, made and posted for you" },
  { label: "Ads and digital marketing", href: "/digital-marketing-company-in-nagpur", note: "Google and Meta, with plain reports" },
  { label: "SEO and AI search", href: "/seo-company-in-nagpur", note: "Found on Google and in AI answers" },
];

export const productLinks: SiteLink[] = [
  { label: "Meeticulous", href: "/products/meeticulous" },
  { label: "The Parliament", href: "/products/the-parliament" },
  { label: "Alluminaty", href: "/products/alluminaty" },
  { label: "EZShop", href: "/products/ezshop" },
  { label: "Ticket Dino", href: "/products/ticket-dino" },
  { label: "All ten products", href: "/solutions" },
];

// The blog has no posts yet, so nothing links to it. Add { label: "Blog", href: "/blog" }
// here once the first post is out.
export const companyLinks: SiteLink[] = [
  { label: "About", href: "/about" },
  { label: "Work", href: "/case-studies" },
  { label: "Pricing", href: "/pricing" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export const moreLinks: SiteLink[] = [
  { label: "Free SEO report", href: "/seo-report" },
  { label: "28 Days, 28 Websites", href: "/28-days-28-websites" },
  { label: "Academy", href: "/academy" },
  { label: "Restaurant marketing", href: "/restaurant-marketing" },
  { label: "Partners", href: "/partners" },
  { label: "Newsletter", href: "/newsletter" },
  { label: "Leave a review", href: "/review" },
];

export const legalLinks: SiteLink[] = [
  { label: "Privacy", href: "/legal/privacy" },
  { label: "Terms", href: "/legal/terms" },
  { label: "Cookies", href: "/legal/cookies" },
  { label: "Refunds and service levels", href: "/legal/refund" },
  { label: "Disclaimer", href: "/legal/disclaimer" },
  { label: "Company and GST details", href: "/legal/company" },
  { label: "Sitemap", href: "/sitemap" },
];

export const footerRows: SiteLinkGroup[][] = [
  [
    { title: "Infrastructure", href: "/infrastructure", links: infrastructureLinks },
    { title: "Media", href: "/multimedia-agency", links: mediaLinks },
    { title: "Products", href: "/solutions", links: productLinks },
    { title: "Company", href: "/about", links: companyLinks },
  ],
  [
    { title: "More", links: moreLinks },
    { title: "Legal", links: legalLinks },
  ],
];
