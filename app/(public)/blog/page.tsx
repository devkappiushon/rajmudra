import Link from "next/link";
import { SceneArt } from "@/components/kit/label";
import type { Metadata } from "next";
import { social } from "@/lib/metadata";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbLd } from "@/lib/jsonld";
import { getAllPosts } from "@/lib/blog";
import { site } from "@/lib/site";
import { BlogListing } from "@/components/blog/blog-listing";

const TITLE = "Digital Marketing, SEO and AI Search Blog";
const DESC =
  "Practical guides on AI for business, SEO, AI search, websites and marketing, written by the team at Rajmudra that builds and runs these systems every day.";

// An empty blog stays out of search until the first post is published.
export async function generateMetadata(): Promise<Metadata> {
  const empty = (await getAllPosts()).length === 0;
  return {
    title: TITLE,
    description: DESC,
    alternates: { canonical: `${site.url}/blog` },
    ...(empty ? { robots: { index: false, follow: true } } : {}),
    ...social({ path: "/blog", title: TITLE, description: DESC }),
  };
}

// Saving in the admin blog editor revalidates this page; the timer makes
// scheduled posts appear on time.
export const revalidate = 300;

// Shown until the first post is published.
const START = [
  { title: "Six checks before you pay a web developer", note: "Speed, forms, backups and who owns your domain", href: "/web-development-company-in-nagpur#checks" },
  { title: "Which jobs to give an AI agent", note: "And which ones to keep with a person", href: "/ai-automation-agency-in-nagpur" },
  { title: "How to brief a branding agency", note: "Five questions that fit on one page", href: "/branding-agency-in-nagpur" },
  { title: "What moves a quote up or down", note: "Seven things that change the price of a website or software", href: "/pricing" },
];

export default async function BlogPage() {
  const posts = await getAllPosts();

  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />
      <section className="overflow-hidden border-b-[3px] border-[#0f1111] bg-[#c90c69] text-[#fffdf7]">
        <div className="mx-auto grid w-full max-w-6xl items-end gap-6 px-6 pt-12 md:pt-16 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="pb-4 lg:self-center lg:pb-16">
            <h1 className="k-h1 k-h1-sm">Notes from the workshop</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed md:text-xl">Guides on AI for business, search, websites and marketing, from the people who build them.</p>
          </div>
          <SceneArt scene="press" className="mx-auto w-full max-w-[340px] md:max-w-[440px]" />
        </div>
      </section>
      <div className="bg-[#fffdf7]"><div className="mx-auto max-w-6xl px-6 py-14 md:py-20">
        {posts.length === 0 ? (
          <>
            <h2 className="k-h2">Start with these</h2>
            <ul className="mt-8 border-t-[3px] border-[#0f1111]">
              {START.map((s) => (
                <li key={s.href} className="border-b-2 border-[#0f1111]/20">
                  <Link href={s.href} className="group grid gap-2 py-6 md:grid-cols-[1.1fr_0.9fr] md:gap-10">
                    <span className="k-h3 group-hover:underline group-hover:decoration-[#fe5100] group-hover:underline-offset-4">{s.title}</span>
                    <span className="text-foreground/75">{s.note}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <BlogListing posts={posts} />
        )}
      </div></div>
    </>
  );
}
