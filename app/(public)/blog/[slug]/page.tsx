import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { Check } from "lucide-react";
import { SceneArt, type Ground } from "@/components/kit/label";
import { site } from "@/lib/site";
import { organizationLd, websiteLd, breadcrumbLd } from "@/lib/jsonld";
import {
  getAllSlugs,
  getPost,
  getRenamedSlug,
  getRelatedPosts,
  getAdjacentPosts,
  extractHeadings,
  formatDate,
  slugify,
} from "@/lib/blog";
import { TableOfContents } from "@/components/blog/table-of-contents";
import { ShareRail } from "@/components/blog/share-rail";
import { AuthorCard } from "@/components/blog/author-card";
import { RelatedPosts } from "@/components/blog/related-posts";
import { PostNav } from "@/components/blog/post-nav";
import { Comments } from "@/components/blog/comments";
import { ReadingProgress } from "@/components/blog/reading-progress";
import { PostCta } from "@/components/blog/post-cta";

// Posts come from the admin blog editor. Saving revalidates the page at once;
// this timer is the backstop that makes scheduled posts appear on time.
export const revalidate = 300;

export async function generateStaticParams() {
  return (await getAllSlugs()).map((slug) => ({ slug }));
}

const GROUND: Record<Ground, string> = {
  orange: "bg-[#fe5100] text-[#0f1111]", marigold: "bg-[#ffb703] text-[#0f1111]", teal: "bg-[#0b7a6e] text-[#fffdf7]",
  magenta: "bg-[#c90c69] text-[#fffdf7]", indigo: "bg-[#231a5b] text-[#fffdf7]", cream: "bg-[#fbf4e6] text-[#0f1111]", sky: "bg-[#bfe0dc] text-[#0f1111]",
};
const FAQ_ID = "frequently-asked-questions";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  const { meta, seo } = post;
  const url = `${site.url}/blog/${slug}`;
  // Without its own image, a post uses opengraph-image.tsx. Next adds a hash to that address, so let Next write the tag.
  const image = seo.ogImage ? { url: seo.ogImage, alt: seo.ogImageAlt || meta.title } : null;
  const [index, follow] = seo.robots.split(",");
  return {
    title: seo.metaTitle ? { absolute: seo.metaTitle } : meta.title,
    description: meta.description,
    keywords: seo.keywords.length ? seo.keywords : undefined,
    alternates: { canonical: seo.canonical || url },
    robots: { index: index !== "noindex", follow: follow !== "nofollow" },
    openGraph: {
      type: "article",
      url,
      siteName: site.name,
      title: meta.ogTitle ?? seo.metaTitle ?? meta.title,
      description: meta.ogDescription ?? meta.description,
      publishedTime: meta.date,
      modifiedTime: meta.updated,
      authors: [meta.author],
      tags: meta.tags,
      ...(image ? { images: [image] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: meta.ogTitle ?? seo.metaTitle ?? meta.title,
      description: meta.ogDescription ?? meta.description,
      ...(image ? { images: [image.url] } : {}),
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) {
    const renamed = await getRenamedSlug(slug);
    if (renamed) permanentRedirect(`/blog/${renamed}`);
    notFound();
  }
  const { meta, html, comments, faq, tldr, author, seo } = post;
  const url = `${site.url}/blog/${slug}`;
  const headings = [...extractHeadings(html), ...(faq.length ? [{ text: "Frequently asked questions", id: FAQ_ID }] : [])];
  const [related, { prev, next }] = await Promise.all([getRelatedPosts(slug, meta.category), getAdjacentPosts(slug)]);

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: meta.title,
    description: meta.description,
    datePublished: meta.date,
    dateModified: meta.updated,
    articleSection: meta.category,
    keywords: [...new Set([...seo.keywords, ...meta.tags])].join(", "),
    inLanguage: "en",
    wordCount: post.wordCount,
    ...(seo.ogImage || meta.cover ? { image: new URL(seo.ogImage || meta.cover!, site.url).toString() } : {}),
    mainEntityOfPage: url,
    isPartOf: { "@id": `${site.url}/#website` },
    author: author.name === "Rajmudra" ? { "@id": `${site.url}/#organization` } : {
      "@type": "Person",
      name: author.name,
      jobTitle: author.role,
      description: author.bio,
      ...(author.url ? { url: author.url } : {}),
      ...(author.photo ? { image: author.photo } : {}),
      ...(author.sameAs ? { sameAs: author.sameAs } : {}),
      worksFor: { "@id": `${site.url}/#organization` },
    },
    publisher: { "@id": `${site.url}/#organization` },
  };
  const graphLd = {
    "@context": "https://schema.org",
    "@graph": [organizationLd(), websiteLd(), articleLd],
  };
  const faqLd =
    faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }
      : null;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: meta.title, path: `/blog/${slug}` },
  ];

  return (
    <div className="overflow-x-clip">
      <ReadingProgress />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graphLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(crumbs)) }} />
      {faqLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />}

      <header className={`overflow-hidden border-b-[3px] border-[#0f1111] ${GROUND[meta.ground ?? "marigold"]}`}>
        <div className="mx-auto grid w-full max-w-6xl items-end gap-6 px-6 pt-10 md:pt-14 lg:grid-cols-[1.3fr_0.7fr] lg:gap-10">
          <div className="pb-6 lg:self-center lg:pb-14">
            <nav aria-label="Breadcrumb" className="mb-5 text-sm opacity-80">
              <Link href="/blog" className="hover:underline">Blog</Link>
              <span aria-hidden className="px-2">/</span><span>{meta.category}</span>
            </nav>
            <h1 className="k-h1 k-h1-sm">{meta.title}</h1>
            {meta.excerpt && <p className="mt-6 max-w-2xl text-lg leading-relaxed opacity-90 md:text-xl">{meta.excerpt}</p>}
            <p className="mt-6 font-semibold">{author.name}, {formatDate(meta.date)}. {meta.readingTime} min read.</p>
          </div>
          {meta.cover ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={meta.cover} alt={meta.coverAlt || meta.title} className="mb-10 w-full rounded-xl border-[3px] border-[#0f1111] object-cover" />
          ) : (
            <SceneArt scene={meta.scene ?? "press"} className="mx-auto w-full max-w-[300px] md:max-w-[380px]" />
          )}
        </div>
      </header>

      <div className="bg-[#fffdf7]"><div className="mx-auto max-w-6xl px-6 pb-16 md:pb-24">
        {/* body layout: share rail · article · toc */}
        <div className="pt-10 md:pt-14 lg:grid lg:grid-cols-[3rem_minmax(0,1fr)_15rem] lg:gap-10">
          <div className="hidden lg:block">
            <div className="sticky top-28"><ShareRail url={url} title={meta.title} /></div>
          </div>

          <article className="mx-auto min-w-0 max-w-2xl">
            {/* mobile share row */}
            <div className="mb-6 lg:hidden"><ShareRail url={url} title={meta.title} /></div>

            {tldr && (
              <aside className="mb-8 rounded-xl border-[3px] border-[#0f1111] bg-[#fbf4e6] p-6">
                <p className="font-bold">In short</p>
                <p className="mt-2 text-lg leading-relaxed">{tldr}</p>
              </aside>
            )}

            {meta.takeaways && meta.takeaways.length > 0 && (
              <aside className="mb-8 rounded-2xl border border-brand/20 bg-brand/5 p-6">
                <p className="text-xs font-bold uppercase tracking-wide text-brand-text">Key takeaways</p>
                <ul className="mt-3 space-y-2">
                  {meta.takeaways.map((t) => (
                    <li key={t} className="flex gap-2.5 text-sm text-foreground/80">
                      <Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </aside>
            )}

            <div className="blog-body" dangerouslySetInnerHTML={{ __html: html }} />

            {faq.length > 0 && (
              <section className="blog-body mt-12" aria-labelledby={FAQ_ID}>
                <h2 id={FAQ_ID}>Frequently asked questions</h2>
                {faq.map((f) => (
                  <div key={f.q}>
                    <h3>{f.q}</h3>
                    <p>{f.a}</p>
                  </div>
                ))}
              </section>
            )}

            {/* tags */}
            {meta.tags.length > 0 && (
              <div className="mt-10 flex flex-wrap gap-2 border-t border-border pt-6">
                {meta.tags.map((t) => (
                  <Link
                    key={t}
                    href={`/blog/tag/${slugify(t)}`}
                    className="rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-brand hover:text-brand-text"
                  >
                    #{t}
                  </Link>
                ))}
              </div>
            )}

            <AuthorCard author={author} />
            {/* Posts from the code have no comments: those live in the database. */}
            {!meta.scene && <Comments postSlug={slug} postTitle={meta.title} comments={comments} />}
          </article>

          <div className="hidden lg:block">
            <div className="sticky top-28"><TableOfContents headings={headings} /></div>
          </div>
        </div>

        <PostCta />
        <RelatedPosts posts={related} />
        <PostNav prev={prev} next={next} />
      </div></div>
    </div>
  );
}
