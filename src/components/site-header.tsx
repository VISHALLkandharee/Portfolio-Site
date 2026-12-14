import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { site } from "@/content/site";

const nav = [
  { href: "/#projects", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/resume", label: "Résumé", hideOnSmall: true },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="wrap no-print flex items-center justify-between gap-4 py-5 sm:py-7">
      <Link href="/" className="text-[1.0625rem] font-[650] tracking-[-0.01em] no-underline [--casl:1]">
        {site.name}
      </Link>
      <nav aria-label="Main">
        <ul className="flex items-center gap-4 text-[0.9375rem] sm:gap-6">
          {nav.map((item) => (
            <li key={item.href} className={item.hideOnSmall ? "hidden sm:block" : undefined}>
              <Link href={item.href} className="quiet-link">
                {item.label}
              </Link>
            </li>
          ))}
          <li className="-mr-2">
            <ThemeToggle />
          </li>
        </ul>
      </nav>
    </header>
  );
}
