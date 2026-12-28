"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PostMeta } from "@/lib/blog";
import { PostCard, Thumb } from "@/components/blog/post-card";
import { RevealHeading } from "@/components/anim/reveal-heading";

// Client-side blog index: featured post, category tabs, load-more, hover cards.
// Takes plain PostMeta[] from the server (no lib/blog import here — that pulls fs).

const PAGE = 6;

function fmt(date: string): string {
  const d = new Date(date);
  return Number.isNaN(+d)
    ? date
    : d.toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" });
}

function Featured({ post }: { post: PostMeta }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group grid overflow-hidden rounded-xl border-[3px] border-[#0f1111] bg-card md:grid-cols-2"
    >
      <Thumb post={post} eager className="h-full min-h-[260px] border-b-[3px] border-[#0f1111] md:min-h-[360px] md:border-b-0 md:border-r-[3px]" />
      <div className="flex flex-col justify-center p-7 md:p-10">
        <span className="font-semibold text-brand-text">{post.category}</span>
        <RevealHeading as="h2" className="k-h2 mt-3 group-hover:underline">{post.title}</RevealHeading>
        <p className="mt-4 text-foreground/75 md:text-lg">{post.excerpt}</p>
        <span className="mt-5 flex items-center gap-3 text-sm text-muted-foreground">
          {fmt(post.date)}, {post.readingTime} min read
          <span className="inline-flex items-center gap-1 font-semibold text-brand-text">
            Read <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
        </span>
      </div>
    </Link>
  );
}

export function BlogListing({ posts }: { posts: PostMeta[] }) {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(posts.map((p) => p.category)))],
    [posts],
  );
  const [cat, setCat] = useState("All");
  const [count, setCount] = useState(PAGE);

  const filtered = cat === "All" ? posts : posts.filter((p) => p.category === cat);
  const [featured, ...rest] = filtered;
  const shown = rest.slice(0, count);

  return (
    <div>
      {/* category tabs */}
      {posts.length > PAGE && (
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              aria-pressed={cat === c}
              onClick={() => { setCat(c); setCount(PAGE); }}
              className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors ${
                cat === c ? "border-brand bg-brand/10 text-brand-text" : "border-border text-muted-foreground hover:border-brand/50"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      )}

      {filtered.length === 0 ? (
        <p className="mt-16 text-muted-foreground">No posts in this category yet.</p>
      ) : (
        <>
          {featured && <div><Featured post={featured} /></div>}

          {shown.length > 0 && (
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {shown.map((p) => <PostCard key={p.slug} post={p} />)}
            </div>
          )}

          {rest.length > count && (
            <div className="mt-10 text-center">
              <button
                onClick={() => setCount((c) => c + PAGE)}
                className="inline-flex items-center rounded-lg border border-border px-6 py-2.5 text-sm font-semibold transition-colors hover:border-brand hover:text-brand-text"
              >
                Load more
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
