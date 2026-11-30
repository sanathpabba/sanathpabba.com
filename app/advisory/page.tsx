import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import SubdomainHero from "@/components/SubdomainHero";
import { socials } from "@/lib/site";
import { subUrl } from "@/lib/subdomains";

export const metadata: Metadata = {
  title: "Advisory",
  description:
    "Enterprise data architecture advisory for financial services through Pabba Group Ltd.",
  alternates: { canonical: subUrl("advisory") },
};

const linkedin = socials.find(s => s.name === "LinkedIn")!.href;

const services = [
  {
    title: "Data platform strategy",
    body: "Target-state architecture and roadmap that tie platform decisions to business and technology priorities.",
  },
  {
    title: "Lakehouse architecture review",
    body: "An independent review of a Databricks or lakehouse design: medallion layers, integration patterns, performance and cost.",
  },
  {
    title: "Data governance operating model",
    body: "Ownership, quality, lineage, metadata and access controls designed into the platform, with a model teams can run.",
  },
  {
    title: "AI readiness assessment",
    body: "Where the data foundation stands for GenAI, RAG and agentic AI, and what to put in place first: semantics, metadata and secure access.",
  },
];

const approach = [
  {
    step: "Assess",
    body: "Understand the current platform, data estate, teams and the decisions that are blocked.",
  },
  {
    step: "Design",
    body: "Agree the target state, the principles behind it, and a sequenced roadmap.",
  },
  {
    step: "Enable",
    body: "Standards, reference patterns and reviews that help teams deliver it.",
  },
];

export default function Advisory() {
  return (
    <div className="container-page pt-12 sm:pt-16">
      <SubdomainHero
        slug="advisory"
        title="Enterprise data architecture advisory."
        intro={
          <p>
            Through <strong className="text-fg">Pabba Group Ltd.</strong> I
            advise financial-services organisations on modern data platforms,
            governance and AI readiness, drawing on work across capital markets,
            investment management and insurance.
          </p>
        }
      >
        <a
          href={linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-block rounded bg-accent px-5 py-3 text-sm font-semibold text-bg transition-opacity hover:opacity-90"
        >
          Start a conversation
        </a>
      </SubdomainHero>

      <section className="pt-20">
        <SectionHeading eyebrow="Services" title="How I can help" />
        <div className="grid gap-5 md:grid-cols-2">
          {services.map(({ title, body }) => (
            <article key={title} className="card p-7">
              <h3 className="text-2xl font-semibold">{title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="pt-24">
        <SectionHeading eyebrow="Approach" title="How an engagement works" />
        <ol className="grid gap-5 md:grid-cols-3">
          {approach.map(({ step, body }, i) => (
            <li key={step} className="border-t-2 border-gold pt-5">
              <span className="font-serif text-sm font-semibold text-gold tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-1 text-2xl font-semibold">{step}</h3>
              <p className="mt-2 leading-relaxed text-muted">{body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="pt-24">
        <div className="grid gap-6 card p-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="eyebrow">Sectors</p>
            <p className="mt-2 font-serif text-2xl font-semibold">
              Capital markets · Investment management · Banking · Insurance
            </p>
          </div>
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded border border-line px-5 py-3 text-center text-sm font-semibold transition-colors hover:border-accent/50"
          >
            Message on LinkedIn
          </a>
        </div>
      </section>
    </div>
  );
}
