import { productCaseStudies } from "./case-studies-products";
import { clientSiteCaseStudies } from "./case-studies-clients";

export type CaseStudyStat = { value: string; label: string };

export type CaseStudyMeta = {
  date?: string;
  duration?: string;
  readTime?: string;
  budget?: string;
  services?: string[];
  client?: string;
};

export type CaseStudyQuote = { text: string; name?: string; role?: string };

export type CaseStudyFaq = { q: string; a: string };

export type CaseStudyTable = {
  heading?: string;
  labels?: { key: string; value: string; why: string };
  note?: string;
  rows: { key: string; value: string; why?: string }[];
};

/** A drag-to-compare screenshot pair. Both sides are public-root paths and are
 *  only rendered once the files exist on disk, so a case study can be written
 *  before its screenshots are captured. */
export type CaseStudyComparison = {
  before: { src: string; alt: string };
  after: { src: string; alt: string };
  beforeLabel?: string;
  afterLabel?: string;
  /** Height-to-width ratio for the frame, e.g. "16/10". */
  aspect?: string;
  caption?: string;
};

export type CaseStudySection = {
  eyebrow: string;
  title: string;
  body: string;
  bullets?: string[];
  table?: CaseStudyTable;
  comparison?: CaseStudyComparison;
  image?: { src: string; width: number; height: number };
};

export type CaseStudyContent = {
  hero: {
    title: string;
    titleAccent?: string;
    summary?: string;
    badge?: string;
    primaryCta?: { label: string; href: string };
    secondaryCta?: { label: string; href: string };
  };
  stats?: CaseStudyStat[];
  sections: CaseStudySection[];
  closing?: { title: string; body: string; ctaLabel: string; ctaHref: string };
};

export type CaseStudy = {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  summary: string;
  // Search/social description when the summary runs past ~160 characters.
  metaDescription?: string;
  accent: string;
  image: { src: string; width: number; height: number } | null;
  tags: string[];
  href: string;
  liveUrl?: string;
  meta?: CaseStudyMeta;
  quote?: CaseStudyQuote;
  faq?: CaseStudyFaq[];
  /** Template data for the generic detail page. */
  content: CaseStudyContent;
  /** Demo entry, not a documented client build: never featured or linked as proof. */
  placeholder?: boolean;
};

// Client work first, then our own products. Edit entries in the two files above.
// Only publish what a visitor can check: no quotes, results or numbers without
// something public to open.
export const caseStudies: CaseStudy[] = [...clientSiteCaseStudies, ...productCaseStudies];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((cs) => cs.slug === slug);
}
