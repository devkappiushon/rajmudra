import type { ReactNode } from "react";
import type { Ground, Scene } from "@/components/kit/label";

export type Family = "infra" | "media" | "product" | "company";
export type Cta = { label: string; href: string };
export type Pic =
  | { scene: Scene; name: string; ground?: Ground; left?: string; right?: string }
  /** `phone` is the same site on a phone, 560 x 896, shown in front of the "screen" window. */
  | { src: string; alt: string; width: number; height: number; phone?: string };

/** One block of a page. Pages choose their own blocks and order. `id` makes it linkable. */
export type Section = { id?: string } & (
  /** The question the page answers, answered first in 40 to 60 plain words. Good for AI search. */
  | { kind: "answer"; q: string; a: string; points?: string[] }
  /** Bold solid tiles. Use for 3 to 6 things of equal weight. */
  | { kind: "tiles"; title: string; intro?: string; items: { title: string; body: string; href?: string; scene?: Scene; ground?: Ground }[] }
  /** Wide rows: a heading on the left, detail on the right. Use for services with real detail. */
  | { kind: "rows"; title: string; intro?: string; items: { title: string; body: string; list?: string[]; href?: string }[] }
  /** Only for things that happen in order. */
  | { kind: "steps"; title: string; intro?: string; items: { title: string; body: string; time?: string }[] }
  /** Picture beside words. `flip` puts the picture on the left. */
  | { kind: "split"; title: string; body: string[]; list?: string[]; pic: Pic; flip?: boolean; cta?: Cta; dark?: boolean }
  | { kind: "table"; title: string; intro?: string; head: string[]; rows: string[][]; note?: string }
  | { kind: "price"; title: string; intro?: string; items: { name: string; from: string; unit?: string; includes: string[]; note?: string }[]; note?: string }
  /** Real case studies, by slug. Placeholder studies are skipped automatically. */
  | { kind: "work"; title: string; intro?: string; slugs: string[] }
  /** Rajmudra's own products, by slug (see lib/pages/catalog.ts). */
  | { kind: "products"; title: string; intro?: string; slugs: string[] }
  | { kind: "faq"; title: string; items: { q: string; a: string }[] }
  | { kind: "links"; title: string; items: { label: string; href: string; note: string }[] }
  | { kind: "cta"; title: string; body: string; primary: Cta; secondary?: Cta }
  /** The working enquiry form. It has id="contact", so link to "#contact". One per page. */
  | { kind: "form"; heading: string; blurb: string; services: string[]; source: string }
  /** Anything else, for a tool, a calculator or an existing form. */
  | { kind: "custom"; node: ReactNode }
);

export type PageContent = {
  path: string;
  /** Short name for breadcrumbs and structured data. */
  name: string;
  /** Title 50 to 60 characters with the main keyword first. Description 140 to 160. The layout adds ", Rajmudra". */
  meta: { title: string; description: string };
  /** Parent page for the breadcrumb. */
  parent?: { name: string; path: string };
  /** Sets how blocks look, so each part of the site has its own feel. Worked out from `parent` when left out. */
  family?: Family;
  hero: {
    kicker?: string;
    title: string;
    lead: string;
    primary: Cta;
    secondary?: Cta;
    pic: Pic;
    /** How the top of the page looks. "split": framed picture beside words. "band": full colour with the drawing
        standing on the floor. "reel": a strip of film frames below. "screen": a wide real screenshot below. */
    look?: "split" | "band" | "reel" | "screen";
    /** Colour for "band" and "reel". */
    ground?: Ground;
    /** Frames for "reel". */
    frames?: { scene: Scene; ground: Ground }[];
    /** Checkable facts only. */
    facts?: { k: string; v: string }[];
  };
  sections: Section[];
  /** Adds Service or SoftwareApplication data. `fromPrice` in rupees, only if the page shows it. */
  schema?: { type: "Service" | "SoftwareApplication"; name: string; serviceType?: string; fromPrice?: number; local?: boolean; url?: string };
  /** ISO date of the last real edit. */
  updated?: string;
  noindex?: boolean;
};
