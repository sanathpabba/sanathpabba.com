import type { Metadata } from "next";
import PostCard from "@/components/PostCard";
import { getPosts } from "@/lib/posts";
import { mainUrl, subUrl } from "@/lib/subdomains";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Writing on lakehouse architecture, data governance, Databricks and AI-ready data.",
  alternates: { canonical: subUrl("blog") },
};

export default function Blog() {
  const posts = getPosts();

  return (
    <div className="container-page pt-20 sm:pt-24">
      <p className="eyebrow">Blog</p>
      <h1 className="mt-5 text-5xl font-semibold sm:text-6xl">
        Notes on data & AI
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
        Lakehouse architecture, data governance, Databricks and AI-ready data.
        Subscribe with{" "}
        <a
          href={mainUrl("/rss.xml")}
          className="font-medium text-accent underline underline-offset-4"
        >
          RSS
        </a>
        .
      </p>
      <div className="mt-14 border-t border-line">
        {posts.length > 0 ? (
          posts.map(post => <PostCard key={post.slug} post={post} />)
        ) : (
          <p className="text-muted">No posts yet. Check back soon.</p>
        )}
      </div>
    </div>
  );
}
