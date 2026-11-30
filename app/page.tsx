import Link from "next/link";
import PostCard from "@/components/PostCard";
import ProjectCard from "@/components/ProjectCard";
import SectionHeading from "@/components/SectionHeading";
import { getPosts } from "@/lib/posts";
import { projects } from "@/lib/projects";
import SubdomainIcon from "@/components/SubdomainIcon";
import { leadership, organisations, stats } from "@/lib/site";
import { SUBDOMAINS, domainOf, mainUrl, subUrl } from "@/lib/subdomains";

const LINKEDIN = "https://www.linkedin.com/in/sanathpabba/";

export default function Home() {
  const featured = projects.filter(p => p.featured).slice(0, 3);
  const posts = getPosts().slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="container-page pt-20 pb-16 sm:pt-28">
        <p className="eyebrow">
          Enterprise Data Architect · CIBC Capital Markets
        </p>
        <h1 className="mt-6 max-w-4xl text-5xl leading-[1.08] font-semibold sm:text-6xl">
          Building data platforms that institutions can trust, and that AI can
          use.
        </h1>
        <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted">
          I&apos;m Sanath Pabba. I lead data architecture for capital markets:
          the strategy, governance and lakehouse platforms that make enterprise
          data reliable for analytics and AI. I bring 9+ years across investment
          management, banking and insurance.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Link
            href={mainUrl("/about")}
            className="rounded bg-accent px-5 py-3 text-sm font-semibold text-bg transition-opacity hover:opacity-90"
          >
            Experience & background
          </Link>
          <a
            href={LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded border border-line px-5 py-3 text-sm font-semibold transition-colors hover:border-accent/50"
          >
            Connect on LinkedIn
          </a>
        </div>
      </section>

      {/* Organisations */}
      <section className="border-y border-line">
        <div className="container-page flex flex-wrap items-center gap-x-10 gap-y-3 py-6">
          <p className="text-xs font-semibold tracking-[0.18em] text-muted uppercase">
            Experience with
          </p>
          {organisations.map(o => (
            <span
              key={o}
              className="font-serif text-lg font-semibold text-fg/75"
            >
              {o}
            </span>
          ))}
        </div>
      </section>

      {/* Outcomes */}
      <section className="container-page pt-16">
        <dl className="grid gap-px overflow-hidden rounded-lg border border-line bg-(--line) sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(({ value, label }) => (
            <div key={label} className="flex flex-col bg-card p-6">
              <dt className="mt-2 text-sm leading-snug text-muted">{label}</dt>
              <dd className="order-first font-serif text-4xl font-semibold text-accent">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Leadership */}
      <section className="container-page pt-24">
        <SectionHeading
          eyebrow="What I bring"
          title="Data leadership"
          link={{ href: mainUrl("/about"), label: "Full background" }}
        />
        <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
          {leadership.map(({ title, body }, i) => (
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

      {/* Selected work */}
      <section className="container-page pt-24">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects"
          link={{ href: mainUrl("/projects"), label: "All projects" }}
        />
        <div className="grid gap-5 md:grid-cols-3">
          {featured.map(project => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </section>

      {/* Writing */}
      {posts.length > 0 && (
        <section className="container-page pt-24">
          <SectionHeading
            eyebrow="Writing"
            title="Latest articles"
            link={{ href: subUrl("blog"), label: "All articles" }}
          />
          <div className="-mt-10">
            {posts.map(post => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      )}

      {/* Sections */}
      <section className="container-page pt-24">
        <SectionHeading eyebrow="Explore" title="Across sanathpabba.com" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SUBDOMAINS.map(({ slug, title, description }) => (
            <Link
              key={slug}
              href={subUrl(slug)}
              className="group flex flex-col card card-hover p-5"
            >
              <span className="grid size-10 place-items-center rounded-md border border-line text-accent transition-colors group-hover:border-gold/60 group-hover:text-gold">
                <SubdomainIcon name={slug} />
              </span>
              <h3 className="mt-4 text-xl font-semibold">{title}</h3>
              <p className="text-xs text-muted">{domainOf(slug)}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="container-page pt-24">
        <div className="rounded-lg bg-accent px-8 py-12 text-bg sm:px-12">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase opacity-70">
            Get in touch
          </p>
          <h2 className="mt-3 max-w-2xl text-3xl font-semibold sm:text-4xl">
            Open to conversations about data leadership, platform strategy and
            AI readiness.
          </h2>
          <a
            href={LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block rounded bg-bg px-5 py-3 text-sm font-semibold text-accent transition-opacity hover:opacity-90"
          >
            Message me on LinkedIn
          </a>
        </div>
      </section>
    </>
  );
}
