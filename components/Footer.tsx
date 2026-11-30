import Link from "next/link";
import Socials from "./Socials";
import { site } from "@/lib/site";
import { mainUrl } from "@/lib/subdomains";

export default function Footer() {
  return (
    <footer className="mt-28 border-t border-line">
      <div className="container-page flex flex-col items-center justify-between gap-4 py-10 text-sm text-muted sm:flex-row">
        <p>
          © {new Date().getFullYear()} {site.name}. {site.location}.
        </p>
        <div className="flex items-center gap-5">
          <Link href={mainUrl("/about")} className="hover:text-fg">
            About
          </Link>
          <a href={mainUrl("/rss.xml")} className="hover:text-fg">
            RSS
          </a>
          <Socials />
        </div>
      </div>
    </footer>
  );
}
