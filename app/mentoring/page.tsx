import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import SubdomainHero from "@/components/SubdomainHero";
import { socials } from "@/lib/site";
import { subUrl } from "@/lib/subdomains";

export const metadata: Metadata = {
  title: "Mentoring",
  description:
    "Mentoring for people moving into data engineering: learning roadmaps, certifications, interviews and career planning.",
  alternates: { canonical: subUrl("mentoring") },
};

const linkedin = socials.find(s => s.name === "LinkedIn")!.href;

const roadmap = [
  {
    stage: "Foundations",
    items: "SQL, Python, data modelling, Git",
  },
  {
    stage: "Distributed processing",
    items: "Apache Spark and PySpark, file formats, partitioning, performance",
  },
  {
    stage: "Platforms",
    items: "Databricks, Delta Lake, AWS or Azure, orchestration, CI/CD",
  },
  {
    stage: "Architecture",
    items: "Medallion design, governance, data quality, system design",
  },
  {
    stage: "Landing the role",
    items: "Resume and LinkedIn positioning, interview practice, offers",
  },
];

const help = [
  {
    title: "Learning plans",
    body: "A structured roadmap based on where you are today, with the skill gaps that matter most for the roles you want.",
  },
  {
    title: "Certification paths",
    body: "Which Databricks and cloud certifications are worth it for your goals, and how to prepare efficiently.",
  },
  {
    title: "Interview preparation",
    body: "SQL, Spark and system-design practice, plus how to talk about your projects and impact.",
  },
  {
    title: "Career moves",
    body: "Resume and LinkedIn positioning, and planning the move into data engineering, architecture or leadership.",
  },
];

export default function Mentoring() {
  return (
    <div className="container-page pt-12 sm:pt-16">
      <SubdomainHero
        slug="mentoring"
        title="Helping people build careers in data."
        intro={
          <p>
            I rebuilt my data career after moving to Canada, studying and
            working while I found my way back into data engineering, so I know
            how hard the transition can be. I now mentor professionals moving
            into data roles, and help connect people in the Toronto data
            engineering community with hiring opportunities.
          </p>
        }
      >
        <a
          href={linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-block rounded bg-accent px-5 py-3 text-sm font-semibold text-bg transition-opacity hover:opacity-90"
        >
          Reach out on LinkedIn
        </a>
      </SubdomainHero>

      <section className="pt-20">
        <SectionHeading eyebrow="Support" title="What I help with" />
        <div className="grid gap-5 md:grid-cols-2">
          {help.map(({ title, body }) => (
            <article key={title} className="card p-6">
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="pt-24">
        <SectionHeading
          eyebrow="Roadmap"
          title="A path into data engineering"
        />
        <ol className="border-t border-line">
          {roadmap.map(({ stage, items }, i) => (
            <li
              key={stage}
              className="grid gap-2 border-b border-line py-6 md:grid-cols-[4rem_14rem_1fr] md:items-baseline"
            >
              <span className="font-serif text-2xl font-semibold text-gold tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-serif text-xl font-semibold">{stage}</span>
              <span className="leading-relaxed text-muted">{items}</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
