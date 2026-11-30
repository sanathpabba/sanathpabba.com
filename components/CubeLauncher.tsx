"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import SubdomainIcon from "./SubdomainIcon";
import { SUBDOMAINS, domainOf, mainUrl, subUrl } from "@/lib/subdomains";

/** Isometric cube: gold top, two navy sides. */
function Cube({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={`size-8 transition-transform duration-300 ease-out ${open ? "scale-90" : "group-hover:-translate-y-0.5 group-hover:scale-105"}`}
      aria-hidden
    >
      <path d="M24 5 41 14.5 24 24 7 14.5Z" className="fill-gold" />
      <path d="M7 14.5 24 24v19L7 33.5Z" className="fill-accent" />
      <path
        d="M41 14.5 24 24v19l17-9.5Z"
        className="fill-accent"
        opacity="0.7"
      />
    </svg>
  );
}

export default function CubeLauncher() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const pathname = usePathname();

  // Close on Escape or a click outside; focus the first link when opening.
  useEffect(() => {
    if (!open) return;
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      const t = e.target as Node;
      if (!panelRef.current?.contains(t) && !buttonRef.current?.contains(t)) {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  // The panel only renders after a click, so reading the host here is safe.
  const host = open ? window.location.hostname : "";
  const isActive = (slug: string) =>
    pathname === `/${slug}` ||
    pathname.startsWith(`/${slug}/`) ||
    host.startsWith(`${slug}.`);

  return (
    <div className="fixed right-5 bottom-5 z-50 sm:right-8 sm:bottom-8">
      {open && (
        <div
          ref={panelRef}
          id={panelId}
          role="dialog"
          aria-label="Explore sanathpabba.com"
          className="absolute right-0 bottom-full mb-3 w-[min(19rem,calc(100vw-2.5rem))] origin-bottom-right overflow-hidden rounded-lg border border-line bg-card shadow-2xl"
        >
          <div className="border-b border-line px-5 py-4">
            <p className="eyebrow">Explore</p>
            <p className="mt-0.5 font-serif text-base font-semibold">
              Across sanathpabba.com
            </p>
          </div>
          <ul className="max-h-[70vh] overflow-y-auto p-1.5">
            {SUBDOMAINS.map(({ slug, title, description }) => {
              const active = isActive(slug);
              return (
                <li key={slug}>
                  <Link
                    href={subUrl(slug)}
                    onClick={() => setOpen(false)}
                    title={description}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center gap-3 rounded-md px-3 py-2 transition-colors hover:bg-subtle focus-visible:bg-subtle ${active ? "bg-subtle" : ""}`}
                  >
                    <span
                      className={`grid size-8 shrink-0 place-items-center rounded-md border ${active ? "border-gold text-gold" : "border-line text-accent"}`}
                    >
                      <SubdomainIcon name={slug} className="size-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm leading-tight font-semibold">
                        {title}
                      </span>
                      <span className="block truncate text-xs text-muted">
                        {domainOf(slug)}
                      </span>
                    </span>
                    <span aria-hidden className="text-sm text-muted">
                      →
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link
            href={mainUrl("/")}
            onClick={() => setOpen(false)}
            className="block border-t border-line px-5 py-3 text-sm font-medium text-muted hover:text-fg"
          >
            ← sanathpabba.com home
          </Link>
        </div>
      )}

      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        aria-label={open ? "Close site sections" : "Explore site sections"}
        title="Explore sanathpabba.com"
        className={`group grid size-14 place-items-center rounded-full border bg-card shadow-lg transition hover:border-gold/60 ${open ? "border-gold ring-4 ring-gold/25" : "border-line"}`}
      >
        <Cube open={open} />
      </button>
    </div>
  );
}
