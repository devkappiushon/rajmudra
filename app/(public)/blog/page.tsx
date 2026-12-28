import type { Metadata } from "next";
import { social } from "@/lib/metadata";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbLd } from "@/lib/jsonld";
import { getAllPosts } from "@/lib/blog";
import { BlogListing } from "@/components/blog/blog-listing";

const TITLE = "Digital Marketing, SEO and AI Search Blog";
const DESC =
  "Practical guides on AI for business, SEO, AI search, websites and marketing, written by the team at Rajmudra that builds and runs these systems every day.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/blog" },
  ...social({ path: "/blog", title: TITLE, description: DESC }),
};

// Saving in the admin blog editor revalidates this page; the timer makes
// scheduled posts appear on time.
export const revalidate = 300;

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
      <div className="mx-auto max-w-6xl px-6 py-14 md:py-20">
        <h1 className="k-h1 k-h1-sm">Notes from the workshop</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Guides on AI for business, search, websites and marketing, from the people who build them.
        </p>

        {posts.length === 0 ? (
          <p className="mt-16 text-muted-foreground">Posts coming soon.</p>
        ) : (
          <BlogListing posts={posts} />
        )}
      </div>
    </>
  );
}
