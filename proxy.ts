import { NextResponse, type NextRequest } from "next/server";
import { ROOT_DOMAIN, SUBDOMAIN_SLUGS } from "@/lib/subdomains";

// Top-level routes that belong to the main site, not to a subdomain section.
const MAIN_ROUTES = new Set(["about", "projects"]);

/**
 * Serves each subdomain from this one app:
 *   ai.sanathpabba.com/          → /ai
 *   blog.sanathpabba.com/my-post → /blog/my-post
 * Main-site pages requested on a subdomain (e.g. ai.…/about) redirect to the
 * main domain. Locally, ai.localhost:<port> works the same way.
 */
export function proxy(request: NextRequest) {
  const url = request.nextUrl;
  const host = (request.headers.get("host") ?? "").split(":")[0];

  const sub = host.endsWith(`.${ROOT_DOMAIN}`)
    ? host.slice(0, -(ROOT_DOMAIN.length + 1))
    : host.endsWith(".localhost")
      ? host.slice(0, -".localhost".length)
      : null;

  if (!sub || !SUBDOMAIN_SLUGS.has(sub)) return NextResponse.next();

  const first = url.pathname.split("/")[1] ?? "";

  // Already pointing at this section's own route.
  if (first === sub) return NextResponse.next();

  // Main-site page or another section: send to the main domain.
  if (MAIN_ROUTES.has(first) || SUBDOMAIN_SLUGS.has(first)) {
    const main = host.endsWith(".localhost")
      ? `${url.protocol}//localhost${url.port ? `:${url.port}` : ""}`
      : `https://${ROOT_DOMAIN}`;
    return NextResponse.redirect(new URL(url.pathname + url.search, main));
  }

  const rewritten = url.clone();
  rewritten.pathname = `/${sub}${url.pathname === "/" ? "" : url.pathname}`;
  return NextResponse.rewrite(rewritten);
}

export const config = {
  // Skip Next.js internals and generated files.
  matcher: [
    "/((?!_next/|icon.svg|opengraph-image|robots.txt|sitemap.xml|rss.xml|.*\\.[a-z0-9]+$).*)",
  ],
};
