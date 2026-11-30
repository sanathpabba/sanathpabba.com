import Link from "next/link";
import SubdomainIcon from "./SubdomainIcon";
import {
  domainOf,
  mainUrl,
  type SubdomainIcon as Slug,
} from "@/lib/subdomains";

export default function SubdomainHero({
  slug,
  title,
  intro,
  children,
}: {
  slug: Slug;
  title: React.ReactNode;
  intro: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="pb-6">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href={mainUrl("/")} className="hover:text-fg">
          sanathpabba.com
        </Link>
        <span className="mx-2" aria-hidden>
          /
        </span>
        <span className="text-fg">{slug}</span>
      </nav>
      <div className="mt-8 flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-md border border-gold/60 text-gold">
          <SubdomainIcon name={slug} />
        </span>
        <p className="eyebrow">{domainOf(slug)}</p>
      </div>
      <h1 className="mt-5 max-w-4xl text-5xl leading-[1.08] font-semibold sm:text-6xl">
        {title}
      </h1>
      <div className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
        {intro}
      </div>
      {children}
    </section>
  );
}
