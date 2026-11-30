import type { Metadata } from "next";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Personal projects exploring lakehouse architecture, data engineering and AI: agentic AI, RAG, MCP and Databricks.",
  alternates: { canonical: "/projects" },
};

export default function Projects() {
  return (
    <div className="container-page pt-20 sm:pt-24">
      <p className="eyebrow">Projects</p>
      <h1 className="mt-5 text-5xl font-semibold sm:text-6xl">
        Things I&apos;ve built
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
        Independent projects where I test data platform and AI patterns before
        recommending them: lakehouses, pipelines, agents, retrieval and
        governance.
      </p>
      <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map(project => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </div>
  );
}
