import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="wrap pb-16 pt-12 sm:pt-20">
      <p className="host">404</p>
      <h1 className="headline mt-4 max-w-[16ch] text-[clamp(2.4rem,6vw,4rem)]">There&apos;s nothing at this address.</h1>
      <p className="mt-6 max-w-[52ch] text-ink-2">
        The link may be old, or mistyped. The projects, the case studies and the contact form are all one click away
        from the home page.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-solid">
          Go to the home page
        </Link>
        <Link href="/#projects" className="btn btn-line">
          See the work
        </Link>
      </div>
    </section>
  );
}
