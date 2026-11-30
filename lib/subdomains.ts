// Every section of the site that can live on its own subdomain.
// Each slug has a page at app/<slug>/ and is served at <slug>.sanathpabba.com
// by proxy.ts when subdomains are enabled.

export const ROOT_DOMAIN = "sanathpabba.com";

/**
 * Set NEXT_PUBLIC_USE_SUBDOMAINS=true (in Vercel) once the subdomains' DNS
 * records exist. Until then links use paths (/ai, /apps…) on the main domain,
 * which work everywhere, including local development.
 */
export const USE_SUBDOMAINS = process.env.NEXT_PUBLIC_USE_SUBDOMAINS === "true";

export type SubdomainIcon =
  | "blog"
  | "apps"
  | "databricks"
  | "ai"
  | "architecture"
  | "mentoring"
  | "advisory";

export type Subdomain = {
  slug: SubdomainIcon;
  title: string;
  description: string;
};

export const SUBDOMAINS: Subdomain[] = [
  {
    slug: "blog",
    title: "Blog",
    description: "Articles on data architecture, governance and AI.",
  },
  {
    slug: "apps",
    title: "Apps",
    description: "Tools for data and investment analytics.",
  },
  {
    slug: "databricks",
    title: "Databricks",
    description: "Practical lakehouse guides and credentials.",
  },
  {
    slug: "ai",
    title: "AI Lab",
    description: "Agentic AI, RAG, MCP and AI governance.",
  },
  {
    slug: "architecture",
    title: "Architecture",
    description: "Reference architectures and platform patterns.",
  },
  {
    slug: "mentoring",
    title: "Mentoring",
    description: "Guidance for careers in data engineering.",
  },
  {
    slug: "advisory",
    title: "Advisory",
    description: "Data architecture advisory via Pabba Group.",
  },
];

export const SUBDOMAIN_SLUGS = new Set<string>(SUBDOMAINS.map(s => s.slug));

/** Display name, e.g. "ai.sanathpabba.com". */
export const domainOf = (slug: string) => `${slug}.${ROOT_DOMAIN}`;

/** Link to a page in a subdomain section, e.g. subUrl("blog", "/hello-world"). */
export function subUrl(slug: string, path = ""): string {
  return USE_SUBDOMAINS
    ? `https://${domainOf(slug)}${path || "/"}`
    : `/${slug}${path}`;
}

/** Link to a page on the main site, e.g. mainUrl("/about"). */
export function mainUrl(path = "/"): string {
  return USE_SUBDOMAINS ? `https://${ROOT_DOMAIN}${path}` : path;
}

/** Absolute URL for sitemaps and canonical links. */
export function absoluteUrl(href: string): string {
  return href.startsWith("http") ? href : `https://${ROOT_DOMAIN}${href}`;
}
