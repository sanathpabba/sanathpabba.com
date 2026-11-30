import { experience } from "@/lib/experience";

/** Years covered by a job, e.g. "2021 – 2026" or "2026 – Present". */
function span(roles: { start: string; end: string }[]) {
  const year = (d: string) => (d === "Present" ? d : d.split(" ").pop());
  const start = roles
    .map(r => r.start)
    .sort((a, b) => yearOf(a) - yearOf(b))[0];
  const end = roles.some(r => r.end === "Present")
    ? "Present"
    : roles.map(r => r.end).sort((a, b) => yearOf(b) - yearOf(a))[0];
  const [from, to] = [year(start), year(end)];
  return from === to ? `${from}` : `${from} – ${to}`;
}
const yearOf = (d: string) => Number(d.split(" ").pop()) || 9999;

export default function Timeline() {
  const jobs = experience.filter(j => !j.hidden);

  return (
    <ol className="border-t border-line">
      {jobs.map(({ company, location, current, roles, highlights }) => (
        <li
          key={company}
          className="grid gap-x-10 gap-y-3 border-b border-line py-8 md:grid-cols-[11rem_1fr]"
        >
          <div className="text-sm text-muted">
            <p
              className={`font-medium tabular-nums ${current ? "text-gold" : ""}`}
            >
              {span(roles)}
            </p>
            <p className="mt-1">{location}</p>
          </div>

          <div>
            <h3 className="flex flex-wrap items-baseline gap-x-3 text-2xl font-semibold">
              {company}
              {current && (
                <span className="rounded border border-gold/50 px-1.5 py-0.5 font-sans text-[0.65rem] font-semibold tracking-wider text-gold uppercase">
                  Current
                </span>
              )}
            </h3>

            <ul className="mt-2 space-y-1">
              {roles.map(({ title, start, end, note }) => (
                <li key={title} className="text-fg">
                  <span className="font-medium">{title}</span>
                  <span className="text-sm text-muted">
                    {" "}
                    · {start} – {end}
                    {note && ` · ${note}`}
                  </span>
                </li>
              ))}
            </ul>

            <ul className="mt-4 space-y-2 leading-relaxed text-muted">
              {highlights.map(h => (
                <li key={h} className="relative pl-5">
                  <span
                    aria-hidden
                    className="absolute top-[0.7em] left-0 h-px w-2.5 bg-gold"
                  />
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}
