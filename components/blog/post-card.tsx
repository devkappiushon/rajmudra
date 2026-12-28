import Link from "next/link";
import type { PostMeta } from "@/lib/blog";

// Shared blog card, used by the blog index and the related-posts strip so both
// render identical cards. No hooks or fs imports, so it works in server and
// client trees alike.

export function Thumb({ post, className = "", eager = false }: { post: PostMeta; className?: string; eager?: boolean }) {
  return post.cover ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={post.cover}
      alt={post.title}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={`w-full object-cover ${className}`}
    />
  ) : (
    <div className={`flex w-full items-center justify-center bg-[#ffb703] ${className}`}>
      <span className="text-lg font-black tracking-tight text-[#0f1111]">
        Rajmudra
      </span>
    </div>
  );
}

export function PostCard({ post }: { post: PostMeta }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border-[3px] border-[#0f1111] bg-card text-left"
    >
      <Thumb post={post} className="aspect-[16/9] border-b-[3px] border-[#0f1111]" />
      <div className="flex flex-1 flex-col p-5">
        <span className="text-sm font-semibold text-brand-text">{post.category}</span>
        <h3 className="k-h3 mt-2 group-hover:underline">{post.title}</h3>
        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
      </div>

    </Link>
  );
}
