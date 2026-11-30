import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import SubdomainHero from "@/components/SubdomainHero";
import { subUrl } from "@/lib/subdomains";

export const metadata: Metadata = {
  title: "Architecture",
  description:
    "Reference architectures and patterns for governed, AI-ready enterprise data platforms.",
  alternates: { canonical: subUrl("architecture") },
};

const layers = [
  {
    name: "Sources",
    detail: "Trading, risk and reference systems; vendor market data",
  },
  { name: "Landing", detail: "Raw files and CDC as delivered, immutable" },
  { name: "Bronze", detail: "Source-aligned, with ingestion metadata" },
  { name: "Silver", detail: "Validated, deduplicated, conformed identifiers" },
  { name: "Gold", detail: "Curated business entities and data products" },
  { name: "Semantic", detail: "Governed definitions and metrics" },
  { name: "Consumers", detail: "BI, analytics, data products and AI" },
];

const patterns = [
  {
    title: "Governance by design",
    body: "Ownership, quality rules, lineage, retention and access policies defined with the data, enforced in Unity Catalog, and visible to consumers.",
  },
  {
    title: "Data products & contracts",
    body: "Domain-owned datasets with explicit schema, quality and delivery expectations between producers and consumers, so change is managed, not discovered.",
  },
  {
    title: "Unified batch, historical and CDC ingestion",
    body: "One ingestion design that handles backfills, scheduled batches and change data capture from operational databases without separate pipelines.",
  },
  {
    title: "AI-ready semantic layer",
    body: "Business definitions, metadata and lineage exposed through a governed semantic layer that BI tools and AI assistants both consume.",
  },
  {
    title: "Canonical models & reference data",
    body: "Enterprise entities and reference data standardised once, so reports and products stop re-implementing the same logic.",
  },
  {
    title: "Controlled production access",
    body: "Workload identities, separation of duties and environment-specific guardrails, so production data is changed only by automated, reviewed paths.",
  },
];

export default function Architecture() {
  return (
    <div className="container-page pt-12 sm:pt-16">
      <SubdomainHero
        slug="architecture"
        title="Reference architectures for governed, AI-ready data."
        intro={
          <p>
            The patterns I use to design enterprise data platforms in financial
            services, from source systems through to the semantic layer that
            analytics and AI depend on.
          </p>
        }
      />

      {/* Layer diagram */}
      <section className="pt-16">
        <SectionHeading eyebrow="Reference" title="The layered lakehouse" />
        <ol className="grid gap-2 lg:grid-cols-7">
          {layers.map(({ name, detail }, i) => {
            const edge = i === 0 || i === layers.length - 1;
            return (
              <li
                key={name}
                className={`relative flex flex-col rounded-md border p-4 ${edge ? "border-line bg-subtle" : "border-accent/30 bg-card"}`}
              >
                <span className="text-[0.65rem] font-semibold text-muted tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={`mt-1 font-serif text-lg font-semibold ${edge ? "" : "text-accent"}`}
                >
                  {name}
                </span>
                <span className="mt-1 text-sm leading-snug text-muted">
                  {detail}
                </span>
                {i < layers.length - 1 && (
                  <span
                    aria-hidden
                    className="absolute -bottom-3.5 left-1/2 z-10 -translate-x-1/2 text-lg text-gold lg:top-1/2 lg:-right-3 lg:bottom-auto lg:left-auto lg:translate-x-0 lg:-translate-y-1/2"
                  >
                    <span className="lg:hidden">↓</span>
                    <span className="hidden lg:inline">→</span>
                  </span>
                )}
              </li>
            );
          })}
        </ol>
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted">
          Governance (ownership, quality, lineage and access) spans every layer
          rather than sitting at the end. Unity Catalog is the control plane.
        </p>
      </section>

      <section className="pt-24">
        <SectionHeading eyebrow="Patterns" title="Building blocks" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {patterns.map(({ title, body }) => (
            <article key={title} className="card p-6">
              <h3 className="text-xl leading-snug font-semibold">{title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{body}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
