import type { Metadata } from "next";
import ProjectCard from "@/components/ProjectCard";
import SectionHeading from "@/components/SectionHeading";
import SubdomainHero from "@/components/SubdomainHero";
import { projects } from "@/lib/projects";
import { subUrl } from "@/lib/subdomains";

export const metadata: Metadata = {
  title: "AI Lab",
  description:
    "Agentic AI, RAG, MCP and AI governance: how to make enterprise data usable by AI, safely.",
  alternates: { canonical: subUrl("ai") },
};

const themes = [
  {
    title: "Agentic AI",
    body: "Agents that plan, call tools, validate intermediate results and hand higher-risk actions to a human, instead of answering from a single prompt.",
  },
  {
    title: "RAG & grounding",
    body: "Retrieval over governed data and documents, with grounding evaluation so answers can be traced back to trusted sources.",
  },
  {
    title: "MCP & tool access",
    body: "Using the Model Context Protocol to connect assistants to enterprise systems, with authorization enforced separately from discovery.",
  },
  {
    title: "AI governance & evaluation",
    body: "Evaluation, lineage and access controls for AI systems, integrated with the same catalog that governs the data they use.",
  },
];

const principles = [
  "AI is only as trustworthy as the data foundation beneath it: semantics, metadata, lineage and quality come first.",
  "Separate informational analysis from actions that change systems or data, and require approval for the latter.",
  "Every agent run should be observable: tool calls, execution paths, latency, failures and output quality.",
];

export default function AiLab() {
  const aiProjects = projects.filter(p => p.category === "AI");

  return (
    <div className="container-page pt-12 sm:pt-16">
      <SubdomainHero
        slug="ai"
        title="Making enterprise data usable by AI, safely."
        intro={
          <p>
            My AI work starts from the data platform: governed metadata,
            semantic layers and secure consumption patterns that let GenAI, RAG
            and agents use enterprise data without creating new risk.
          </p>
        }
      />

      {/* Pull quote */}
      <section className="pt-12">
        <figure className="max-w-3xl border-l-2 border-gold pl-6">
          <blockquote className="font-serif text-2xl leading-snug sm:text-3xl">
            &ldquo;If an agent can discover a tool, does that mean it should be
            allowed to use it? Absolutely not.&rdquo;
          </blockquote>
          <figcaption className="mt-3 text-sm text-muted">
            From my note on why MCP is an integration standard, not an
            authorization policy
          </figcaption>
        </figure>
      </section>

      <section className="pt-20">
        <SectionHeading eyebrow="Focus" title="Themes" />
        <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
          {themes.map(({ title, body }, i) => (
            <div key={title} className="flex gap-5">
              <span className="font-serif text-2xl font-semibold text-gold tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="pt-24">
        <SectionHeading eyebrow="Experiments" title="AI projects" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {aiProjects.map(project => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </section>

      <section className="pt-24">
        <SectionHeading eyebrow="Principles" title="How I approach AI" />
        <ol className="max-w-3xl space-y-5">
          {principles.map((p, i) => (
            <li key={p} className="flex gap-4 text-lg leading-relaxed">
              <span className="font-serif font-semibold text-gold">
                {i + 1}.
              </span>
              <span>{p}</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
