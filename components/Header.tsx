import Link from "next/link";
import NavLinks from "./NavLinks";
import ThemeToggle from "./ThemeToggle";
import { site } from "@/lib/site";
import { mainUrl } from "@/lib/subdomains";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur">
      <div className="container-page flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4">
        <Link href={mainUrl("/")} className="flex items-center gap-3">
          <span className="grid size-8 place-items-center rounded bg-accent font-serif text-sm font-semibold text-bg">
            SP
          </span>
          <span className="font-serif text-xl font-semibold tracking-tight">
            {site.name}
          </span>
        </Link>
        <div className="flex items-center gap-2 sm:gap-4">
          <NavLinks />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
