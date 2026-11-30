import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/posts";
import { SUBDOMAINS, absoluteUrl, mainUrl, subUrl } from "@/lib/subdomains";

export default function sitemap(): MetadataRoute.Sitemap {
  const main = ["/", "/about", "/projects"].map(p => mainUrl(p));
  const sections = SUBDOMAINS.map(({ slug }) => subUrl(slug));
  const posts = getPosts().map(p => ({
    url: absoluteUrl(subUrl("blog", `/${p.slug}`)),
    lastModified: p.date,
  }));
  return [
    ...[...main, ...sections].map(u => ({ url: absoluteUrl(u) })),
    ...posts,
  ];
}
