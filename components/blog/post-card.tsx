import Link from "next/link";
import { SceneArt } from "@/components/kit/label";
import type { PostMeta } from "@/lib/blog";

const BG = { orange: "#fe5100", marigold: "#ffb703", teal: "#0b7a6e", magenta: "#c90c69", indigo: "#231a5b", cream: "#fbf4e6", sky: "#bfe0dc" } as const;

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
  ) : post.scene ? (
    <div className={`relative w-full overflow-hidden ${className}`} style={{ backgroundColor: BG[post.ground ?? "marigold"] }}>
      <SceneArt scene={post.scene} className="absolute inset-x-0 bottom-0 mx-auto h-[90%] w-auto" />
    </div>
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
