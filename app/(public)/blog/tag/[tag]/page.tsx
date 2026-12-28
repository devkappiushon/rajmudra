import type { Metadata } from "next";
import { social } from "@/lib/metadata";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PostCard } from "@/components/blog/post-card";
import { SceneArt } from "@/components/kit/label";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbLd } from "@/lib/jsonld";
import { getAllTags, getPostsByTag, slugify } from "@/lib/blog";

export const revalidate = 300;

export async function generateStaticParams() {
  return (await getAllTags()).map((tag) => ({ tag: slugify(tag) }));
}

export async function generateMetadata({ params }: { params: Promise<{ tag: string }> }): Promise<Metadata> {
  const { tag } = await params;
  const label = (await getAllTags()).find((t) => slugify(t) === tag) ?? tag;
  const title = `${label} Articles and Guides, Rajmudra Blog`;
  const description = `Rajmudra articles and guides on ${label}: practical, no-fluff advice for growing businesses on marketing, search, AI visibility and websites.`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/blog/tag/${tag}` },
    // A tag with one or two posts repeats the blog page, so keep it out of search until it fills up.
    ...((await getPostsByTag(tag)).length < 3 ? { robots: { index: false, follow: true } } : {}),
    ...social({ path: `/blog/tag/${tag}`, title, description }),
  };
}

export default async function TagPage({ params }: { params: Promise<{ tag: string }> }) {
  const { tag } = await params;
  const label = (await getAllTags()).find((t) => slugify(t) === tag);
  if (!label) notFound();
  const posts = await getPostsByTag(tag);

  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: label, path: `/blog/tag/${tag}` },
        ])}
      />
      <section className="overflow-hidden border-b-[3px] border-[#0f1111] bg-[#ffb703] text-[#0f1111]">
        <div className="mx-auto grid w-full max-w-6xl items-end gap-6 px-6 pt-10 md:pt-14 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="pb-4 lg:self-center lg:pb-14">
            <nav aria-label="Breadcrumb" className="mb-5 text-sm opacity-80">
              <Link href="/blog" className="hover:underline">Blog</Link>
              <span aria-hidden className="px-2">/</span><span aria-current="page">{label}</span>
            </nav>
            <h1 className="k-h1 k-h1-sm">{label}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed md:text-xl">Everything we&apos;ve written on this, newest first.</p>
          </div>
          <SceneArt scene="typewriter" className="mx-auto w-full max-w-[300px] md:max-w-[380px]" />
        </div>
      </section>
      <div className="bg-[#fffdf7]">
        <div className="mx-auto grid max-w-6xl gap-6 px-6 py-14 sm:grid-cols-2 md:py-20 lg:grid-cols-3">
          {posts.map((p) => <PostCard key={p.slug} post={p} />)}
        </div>
      </div>
    </>
  );
}
