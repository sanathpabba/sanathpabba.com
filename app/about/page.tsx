import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import Socials from "@/components/Socials";
import Timeline from "@/components/Timeline";
import {
  awards,
  certifications,
  education,
  focusAreas,
  leadership,
  volunteering,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Sanath Pabba: Enterprise Data Architect at CIBC Capital Markets. 9+ years leading data architecture, governance and AI readiness across capital markets, investment management and insurance.",
  alternates: { canonical: "/about" },
};

const facts = [
  ["Current role", "Enterprise Data Architect, CIBC Capital Markets"],
  ["Also", "Founder, Pabba Group Ltd."],
  ["Sectors", "Capital markets, investment management, insurance"],
  ["Location", "Greater Toronto Area, Canada"],
];

export default function About() {
  return (
    <div className="container-page pt-20 sm:pt-24">
      {/* Intro */}
      <section className="grid gap-12 lg:grid-cols-[1fr_18rem]">
        <div>
          <p className="eyebrow">About</p>
          <h1 className="mt-5 text-5xl leading-[1.1] font-semibold sm:text-6xl">
            Sanath Pabba
          </h1>
          <p className="mt-3 font-serif text-2xl text-muted">
            Data architecture, governance and AI readiness for financial
            services
          </p>
          <div className="mt-8 max-w-2xl space-y-5 text-lg leading-relaxed text-fg/90">
            <p>
              I&apos;m an Enterprise Data Architect at CIBC Capital Markets,
              where I&apos;m architecting the target-state data platform on
              Databricks. My work spans the full stack of a modern data
              organisation: platform strategy, medallion architecture, Unity
              Catalog governance, enterprise data models, and the semantic
              foundations that GenAI and agentic AI will depend on.
            </p>
            <p>
              Before CIBC I spent nearly five years at CPP Investments as a
              Databricks SME and senior data engineer. There I led engineering
              for the migration of market data and investment applications to
              AWS and Databricks, and built the orchestration framework behind
              hundreds of production workloads. Earlier, I delivered data
              architecture for MetLife and MassMutual, including the migration
              of more than one million insurance policies.
            </p>
            <p>
              I also run Pabba Group Ltd., an advisory practice for enterprise
              data architecture, and mentor engineers moving into data careers.
            </p>
          </div>
          <div className="mt-8">
            <Socials size="lg" />
          </div>
        </div>

        <aside className="h-fit card p-6">
          <dl className="space-y-5">
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt className="eyebrow">{k}</dt>
                <dd className="mt-1 leading-snug">{v}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </section>

      {/* Experience */}
      <section className="pt-24">
        <SectionHeading eyebrow="Career" title="Experience" id="experience" />
        <div className="-mt-10">
          <Timeline />
        </div>
      </section>

      {/* Leadership */}
      <section className="pt-24">
        <SectionHeading eyebrow="Approach" title="How I lead data" />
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

      {/* Expertise */}
      <section className="pt-24">
        <SectionHeading eyebrow="Expertise" title="Areas of depth" />
        <dl className="grid gap-x-12 gap-y-8 md:grid-cols-2">
          {focusAreas.map(({ title, items }) => (
            <div key={title} className="border-l-2 border-line pl-5">
              <dt className="font-serif text-xl font-semibold">{title}</dt>
              <dd className="mt-2 leading-relaxed text-muted">
                {items.join(" · ")}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Education + certifications */}
      <section className="grid gap-16 pt-24 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Education" title="Education" />
          <ul className="space-y-6">
            {education.map(({ degree, detail, school }) => (
              <li key={degree}>
                <p className="font-serif text-lg font-semibold">{degree}</p>
                <p className="text-muted">{school}</p>
                {detail && <p className="mt-0.5 text-sm text-gold">{detail}</p>}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <SectionHeading eyebrow="Credentials" title="Certifications" />
          <ul className="divide-y divide-line border-y border-line">
            {certifications.map(({ name, issuer, year }) => (
              <li
                key={name}
                className="flex items-baseline justify-between gap-4 py-3"
              >
                <span>
                  <span className="font-medium">{name}</span>
                  <span className="block text-sm text-muted">{issuer}</span>
                </span>
                <span className="text-sm text-muted tabular-nums">{year}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Recognition + community */}
      <section className="grid gap-16 pt-24 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Recognition" title="Awards" />
          <ul className="space-y-5">
            {awards.map(({ name, issuer, year, detail }) => (
              <li key={name}>
                <p className="font-serif text-lg font-semibold">{name}</p>
                <p className="text-muted">
                  {issuer}, {year}
                  {detail && `. ${detail}`}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <SectionHeading eyebrow="Community" title="Mentoring & service" />
          <ul className="space-y-5">
            {volunteering.map(({ role, org, detail }) => (
              <li key={org}>
                <p className="font-serif text-lg font-semibold">{role}</p>
                <p className="text-muted">{org}</p>
                <p className="text-sm text-muted">{detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
