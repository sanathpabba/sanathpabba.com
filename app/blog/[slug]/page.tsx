import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, getPost, getPosts } from "@/lib/posts";
import { site } from "@/lib/site";
import { mainUrl, subUrl } from "@/lib/subdomains";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: subUrl("blog", `/${post.slug}`) },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      authors: [site.name],
    },
  };
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  return (
    <article className="container-page max-w-3xl pt-20 sm:pt-24">
      <Link
        href={subUrl("blog")}
        className="text-sm font-medium text-muted hover:text-fg"
      >
        ← All posts
      </Link>
      <header className="mt-8">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-muted">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span aria-hidden>·</span>
          <span>{post.readingMinutes} min read</span>
          {post.tags.map(tag => (
            <span
              key={tag}
              className="text-xs font-semibold tracking-wider text-gold uppercase"
            >
              {tag}
            </span>
          ))}
        </div>
        <h1 className="mt-4 text-4xl leading-tight font-semibold sm:text-5xl">
          {post.title}
        </h1>
        {post.description && (
          <p className="mt-4 text-xl leading-relaxed text-muted">
            {post.description}
          </p>
        )}
        <div className="mt-8 h-px w-16 bg-gold" />
      </header>
      <div
        className="post mt-10"
        dangerouslySetInnerHTML={{ __html: post.html }}
      />
      <footer className="mt-16 flex items-center gap-4 card p-6">
        <span className="grid size-12 shrink-0 place-items-center rounded bg-accent font-serif font-semibold text-bg">
          SP
        </span>
        <div>
          <p className="font-serif text-lg font-semibold">{site.name}</p>
          <p className="text-sm text-muted">
            {site.role} in {site.location}.{" "}
            <Link href={mainUrl("/about")} className="font-medium text-accent">
              More about me
            </Link>
          </p>
        </div>
      </footer>
    </article>
  );
}
