import Link from "next/link";
import { formatDate, type PostMeta } from "@/lib/posts";
import { subUrl } from "@/lib/subdomains";

export default function PostCard({ post }: { post: PostMeta }) {
  return (
    <article className="group relative grid gap-2 border-b border-line py-7 md:grid-cols-[11rem_1fr] md:gap-10">
      <p className="text-sm text-muted tabular-nums">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <span className="block">{post.readingMinutes} min read</span>
      </p>
      <div>
        <h3 className="text-2xl font-semibold transition-colors group-hover:text-accent">
          <Link
            href={subUrl("blog", `/${post.slug}`)}
            className="after:absolute after:inset-0"
          >
            {post.title}
          </Link>
        </h3>
        <p className="mt-2 leading-relaxed text-muted">{post.description}</p>
        {post.tags.length > 0 && (
          <p className="mt-3 eyebrow">{post.tags.join(" · ")}</p>
        )}
      </div>
    </article>
  );
}
