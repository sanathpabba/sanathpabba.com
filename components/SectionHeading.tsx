import Link from "next/link";

export default function SectionHeading({
  eyebrow,
  title,
  link,
  id,
}: {
  eyebrow?: string;
  title: string;
  link?: { href: string; label: string };
  id?: string;
}) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
      <div>
        {eyebrow && <p className="mb-2 eyebrow">{eyebrow}</p>}
        <h2 id={id} className="scroll-mt-24 text-3xl font-semibold sm:text-4xl">
          {title}
        </h2>
      </div>
      {link && (
        <Link
          href={link.href}
          className="group text-sm font-medium text-accent hover:underline"
        >
          {link.label} →
        </Link>
      )}
    </div>
  );
}
