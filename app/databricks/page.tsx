import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import SubdomainHero from "@/components/SubdomainHero";
import { certifications } from "@/lib/site";
import { subUrl } from "@/lib/subdomains";

export const metadata: Metadata = {
  title: "Databricks",
  description:
    "Practical Databricks and lakehouse guidance from building platforms at CIBC Capital Markets and CPP Investments.",
  alternates: { canonical: subUrl("databricks") },
};

const guides = [
  {
    title: "Medallion architecture beyond Bronze, Silver and Gold",
    summary:
      "Adding landing and semantic layers, and supporting historical, batch and CDC ingestion in one design.",
    topic: "Architecture",
  },
  {
    title: "Unity Catalog governance that holds up in production",
    summary:
      "RBAC, separation of duties, workload identities and environment guardrails for controlled production access.",
    topic: "Governance",
  },
  {
    title: "Orchestrating hundreds of Databricks workloads",
    summary:
      "A standalone scheduling framework on AWS Lambda, Step Functions, SNS, SQS and Terraform, and when it beats built-in jobs.",
    topic: "Operations",
  },
  {
    title: "Onboarding market data at enterprise scale",
    summary:
      "Schema mapping, ingestion standards and quality controls for Bloomberg, S&P, Barclays, Haver Analytics, Rimes and Murex feeds.",
    topic: "Ingestion",
  },
  {
    title: "Cutting lakehouse storage and compute costs",
    summary:
      "Storage analysis, deduplication, tiering and cluster tuning that balance performance, retention and cloud spend.",
    topic: "Cost",
  },
  {
    title: "Preparing for the Platform Architect accreditations",
    summary:
      "How I prepared for the AWS and Azure Databricks Platform Architect accreditations, and what they cover.",
    topic: "Career",
  },
];

export default function Databricks() {
  const credentials = certifications.filter(c => c.issuer === "Databricks");

  return (
    <div className="container-page pt-12 sm:pt-16">
      <SubdomainHero
        slug="databricks"
        title="Practical Databricks, from platforms in production."
        intro={
          <p>
            I&apos;ve designed and run Databricks platforms for capital markets
            and investment management: at CIBC Capital Markets today, and for
            nearly five years at CPP Investments. These guides share what works,
            what breaks, and how to govern it.
          </p>
        }
      />

      <section className="pt-16">
        <SectionHeading eyebrow="Guides" title="What I'm writing" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {guides.map(({ title, summary, topic }) => (
            <article key={title} className="flex flex-col card p-6">
              <p className="eyebrow">{topic}</p>
              <h3 className="mt-3 text-xl leading-snug font-semibold">
                {title}
              </h3>
              <p className="mt-3 leading-relaxed text-muted">{summary}</p>
              <p className="mt-auto pt-5 text-xs font-semibold tracking-wider text-muted uppercase">
                Coming soon
              </p>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted">
          Published guides appear on the{" "}
          <Link href={subUrl("blog")} className="text-accent hover:underline">
            blog
          </Link>{" "}
          as they&apos;re released.
        </p>
      </section>

      <section className="grid gap-16 pt-24 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <SectionHeading eyebrow="Credentials" title="Databricks" />
          <ul className="divide-y divide-line border-y border-line">
            {credentials.map(({ name, year }) => (
              <li
                key={name}
                className="flex items-baseline justify-between gap-4 py-3"
              >
                <span className="font-medium">{name}</span>
                <span className="text-sm text-muted tabular-nums">{year}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <SectionHeading eyebrow="In practice" title="Where I've used it" />
          <dl className="space-y-6">
            <div>
              <dt className="font-serif text-lg font-semibold">
                CIBC Capital Markets
              </dt>
              <dd className="mt-1 leading-relaxed text-muted">
                Target-state lakehouse with landing-to-semantic medallion
                layers, Unity Catalog governance and CDC ingestion from Oracle
                and PostgreSQL trading systems.
              </dd>
            </div>
            <div>
              <dt className="font-serif text-lg font-semibold">
                CPP Investments
              </dt>
              <dd className="mt-1 leading-relaxed text-muted">
                Migration of market data and investment applications to AWS and
                Databricks, with production data-quality controls and
                orchestration for hundreds of workloads.
              </dd>
            </div>
            <div>
              <dt className="font-serif text-lg font-semibold">
                REDspace (ViacomCBS / Pluto TV)
              </dt>
              <dd className="mt-1 leading-relaxed text-muted">
                Multi-terabyte Bronze/Silver/Gold pipelines consolidating
                advertising and transaction data into one platform.
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </div>
  );
}
