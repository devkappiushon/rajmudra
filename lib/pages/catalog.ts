import type { Ground, Scene } from "@/components/kit/label";

// Rajmudra's own products: one list for the homepage, menu, footer and product
// strips. `live` only when anyone can open and use it today.
export type CatalogItem = { slug: string; name: string; line: string; href: string; scene: Scene; ground: Ground; live?: string };

export const catalog: CatalogItem[] = [
  { slug: "meeticulous", name: "Meeticulous", line: "Bookings and payments for independent professionals", href: "/products/meeticulous", scene: "clock", ground: "marigold", live: "https://meeticulous.com" },
  { slug: "the-parliament", name: "The Parliament", line: "Member platform for associations and institutions", href: "/products/the-parliament", scene: "fort", ground: "teal", live: "https://nnawca.org" },
  { slug: "alluminaty", name: "Alluminaty", line: "Alumni management for schools and colleges", href: "/products/alluminaty", scene: "school", ground: "indigo" },
  { slug: "ezshop", name: "EZShop", line: "Online stores with UPI, COD and GST invoices", href: "/products/ezshop", scene: "shop", ground: "magenta" },
  { slug: "ticket-dino", name: "Ticket Dino", line: "Event tickets and QR check-in", href: "/products/ticket-dino", scene: "ticket", ground: "orange" },
  { slug: "coffee-and-toffee", name: "Coffee and Toffee", line: "Tips and memberships for creators", href: "/coffee-and-toffee", scene: "cup", ground: "sky" },
  { slug: "archflow", name: "Archflow", line: "Project workspace for architects", href: "/products/archflow", scene: "drawing", ground: "marigold" },
  { slug: "leader", name: "Leader", line: "Lead lists built from maps", href: "/products/leader", scene: "map", ground: "teal" },
  { slug: "marketing-bug", name: "Marketing Bug", line: "A newsletter on AI in marketing", href: "/products/marketing-bug", scene: "press", ground: "cream" },
  { slug: "indian-sports-club", name: "Indian Sports Club", line: "Players, fixtures and an XI picker for fans", href: "/products/indian-sports-club", scene: "cricket", ground: "sky" },
];
