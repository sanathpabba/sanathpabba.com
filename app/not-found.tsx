import Link from "next/link";
import { mainUrl } from "@/lib/subdomains";

export default function NotFound() {
  return (
    <div className="container-page pt-28 text-center">
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-4 text-4xl font-semibold">Page not found</h1>
      <p className="mt-3 text-muted">
        The page may have moved, or the link might be wrong.
      </p>
      <Link
        href={mainUrl("/")}
        className="mt-8 inline-block rounded bg-accent px-5 py-3 text-sm font-semibold text-bg"
      >
        Back to home
      </Link>
    </div>
  );
}
