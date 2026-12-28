import type { Metadata } from "next";
import cards from "@/lib/og-cards.json";
import { site } from "@/lib/site";

// Social tags (Open Graph + X/Twitter) for a page. Next merges metadata
// shallowly per key, so a page that sets its own `openGraph` drops the root one,
// while a page that sets nothing inherits the homepage's og:url and twitter
// title. Every page builds both blocks here so url, title, description and
// image always travel together.

// Share cards (1200 x 630), one per page. scripts/og-cards.mjs draws them from the
// page's own headline and picture and writes the list. A page with no card of its
// own, such as a post published from the admin, uses the card of the section above it.
type Card = { url: string; width: number; height: number; alt: string };
const CARDS = cards as Record<string, { file: string; alt: string }>;

/** The share card for a path. */
export function cardFor(path: string): Card {
  let p = new URL(path, site.url).pathname;
  while (p !== "/" && !CARDS[p]) p = p.slice(0, p.lastIndexOf("/")) || "/";
  const { file, alt } = CARDS[p];
  return { url: `/og/${file}`, width: 1200, height: 630, alt };
}

/** Default card for the root layout. */
export const SITE_CARD = cardFor("/");

export function social(o: {
  path: string;
  title: string;
  description: string;
  type?: "website" | "article";
}): Pick<Metadata, "openGraph" | "twitter"> {
  const url = new URL(o.path, site.url).toString();
  const images = { images: [cardFor(o.path)] };
  return {
    openGraph: { type: o.type ?? "website", url, siteName: site.name, title: o.title, description: o.description, ...images },
    twitter: { card: "summary_large_image", title: o.title, description: o.description, ...images },
  };
}
