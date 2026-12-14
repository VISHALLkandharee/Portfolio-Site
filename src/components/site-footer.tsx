import Link from "next/link";
import { site } from "@/content/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="wrap no-print mt-24 text-[0.9375rem] text-ink-2 sm:mt-32">
      <div className="border-t border-rule py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <a href={`mailto:${site.email}`} className="quiet-link">
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.github} className="quiet-link" rel="me">
                GitHub
              </a>
            </li>
            <li>
              <a href={site.linkedin} className="quiet-link" rel="me">
                LinkedIn
              </a>
            </li>
            <li>
              <Link href="/resume" className="quiet-link">
                Résumé
              </Link>
            </li>
          </ul>
          <p className="max-w-[34ch] text-ink-3 sm:text-right">
            Built with Next.js and hosted on Vercel.{" "}
            <a href={site.repo} className="link">
              The source is on GitHub
            </a>
            .
          </p>
        </div>
        <p className="mt-8 text-ink-3">
          &copy; {year} {site.name}
        </p>
      </div>
    </footer>
  );
}
