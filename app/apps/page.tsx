import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import SubdomainHero from "@/components/SubdomainHero";
import { subUrl } from "@/lib/subdomains";

export const metadata: Metadata = {
  title: "Apps",
  description:
    "Tools for data and investment analytics, built by Sanath Pabba on Databricks, Python and AI.",
  alternates: { canonical: subUrl("apps") },
};

type Status = "Code available" | "Demo coming soon" | "In development";

const apps: {
  name: string;
  summary: string;
  features: string[];
  stack: string;
  status: Status;
  href?: string;
}[] = [
  {
    name: "Investment Research Assistant",
    summary:
      "An agentic AI assistant that answers investment research questions by planning steps, calling tools and checking its own work.",
    features: [
      "Market data, SQL, portfolio analytics and document retrieval tools",
      "Guardrails and human approval for higher-risk actions",
      "Traces of every tool call, with latency and token usage",
    ],
    stack: "Python · LLM APIs · RAG · Vector search · MLflow",
    status: "Code available",
    href: "https://github.com/sanathpabba/agentic-ai-investment-research-assistant",
  },
  {
    name: "Portfolio Performance Dashboard",
    summary:
      "Returns, allocation, drawdown and benchmark comparison for a personal portfolio, built on a governed lakehouse.",
    features: [
      "Daily and cumulative returns, volatility and drawdowns",
      "Sector allocation and concentration",
      "Benchmark comparison",
    ],
    stack: "Databricks · Delta Lake · SQL · Power BI",
    status: "Demo coming soon",
  },
  {
    name: "Equity Screening Engine",
    summary:
      "Configurable screens over market and fundamentals data, fed by an API ingestion pipeline with data-quality checks.",
    features: [
      "API ingestion with validation and reconciliation",
      "Rule-based screens on price, fundamentals and momentum",
      "Curated datasets for further analysis",
    ],
    stack: "Python · SQL · Azure Data Factory · ADLS",
    status: "In development",
  },
  {
    name: "Strategy Backtester",
    summary:
      "Factor-based strategy backtesting with the risk measures that matter when comparing strategies.",
    features: [
      "Sharpe ratio, maximum drawdown and beta",
      "Benchmark-relative performance",
      "Repeatable runs over historical data",
    ],
    stack: "Python · PySpark · Delta Lake",
    status: "In development",
  },
];

const statusStyle: Record<Status, string> = {
  "Code available": "border-gold/60 text-gold",
  "Demo coming soon": "border-line text-accent",
  "In development": "border-line text-muted",
};

export default function Apps() {
  return (
    <div className="container-page pt-12 sm:pt-16">
      <SubdomainHero
        slug="apps"
        title="Small tools for data and investment analytics."
        intro={
          <p>
            Working software from my independent projects. Each one is a place
            to try out the patterns I recommend at work: governed data, reusable
            models and AI that shows its reasoning.
          </p>
        }
      />

      <section className="pt-16">
        <SectionHeading eyebrow="Catalogue" title="Apps" />
        <div className="grid gap-5 md:grid-cols-2">
          {apps.map(({ name, summary, features, stack, status, href }) => (
            <article key={name} className="flex flex-col card p-7">
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-2xl font-semibold">{name}</h3>
                <span
                  className={`shrink-0 rounded border px-2 py-0.5 text-[0.65rem] font-semibold tracking-wider uppercase ${statusStyle[status]}`}
                >
                  {status}
                </span>
              </div>
              <p className="mt-3 leading-relaxed text-muted">{summary}</p>
              <ul className="mt-5 space-y-2 text-sm">
                {features.map(f => (
                  <li key={f} className="relative pl-5">
                    <span
                      aria-hidden
                      className="absolute top-[0.65em] left-0 h-px w-2.5 bg-gold"
                    />
                    {f}
                  </li>
                ))}
              </ul>
              <p className="mt-auto pt-6 text-sm text-muted">{stack}</p>
              {href && (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 text-sm font-semibold text-accent hover:underline"
                >
                  View the code on GitHub ↗
                </a>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
