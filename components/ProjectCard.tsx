import type { Project } from "@/lib/projects";

export default function ProjectCard({ project }: { project: Project }) {
  const { title, description, tags, repo, category } = project;

  return (
    <article className="relative flex h-full flex-col card card-hover p-6">
      <p className="eyebrow">{category}</p>
      <h3 className="mt-3 text-xl leading-snug font-semibold">
        {repo ? (
          <a
            href={repo}
            target="_blank"
            rel="noopener noreferrer"
            className="after:absolute after:inset-0 hover:text-accent"
          >
            {title}
          </a>
        ) : (
          title
        )}
      </h3>
      <p className="mt-3 leading-relaxed text-muted">{description}</p>
      <p className="mt-auto pt-5 text-sm text-muted">
        {tags.join(" · ")}
        {repo && (
          <span className="ml-2 font-medium text-accent">
            · Code on GitHub ↗
          </span>
        )}
      </p>
    </article>
  );
}
