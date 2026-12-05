import Image from "next/image";
import Link from "next/link";
import { formatDate, type PostMeta } from "@/lib/blog";

export default function PostCard({ post }: { post: PostMeta }) {
  return (
    <article className="group h-full overflow-hidden rounded-[var(--radius-card)] border border-line bg-card shadow-card transition-all duration-300 ease-smooth hover:-translate-y-1 hover:border-line-strong">
      <Link href={`/blog/${post.slug}`} className="flex h-full flex-col">
        <div className="relative aspect-[16/9] overflow-hidden border-b border-line bg-card-hover">
          <Image
            src={post.image}
            alt={post.imageAlt}
            width={1200}
            height={800}
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="flex flex-1 flex-col p-5">
          <div className="flex flex-wrap items-center gap-3 text-xs text-fg-faint">
            {post.tags[0] ? (
              <span className="rounded-full border border-line bg-white/5 px-2.5 py-1 font-semibold uppercase tracking-wider text-fg-dim">
                {post.tags[0]}
              </span>
            ) : null}
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span>· {post.readingMinutes} min read</span>
          </div>
          <h3 className="mt-3 font-display text-lg font-bold leading-snug">{post.title}</h3>
          <p className="mt-2 flex-1 text-sm text-fg-dim">{post.subtitle}</p>
          <span className="mt-4 text-sm font-semibold">Read More →</span>
        </div>
      </Link>
    </article>
  );
}