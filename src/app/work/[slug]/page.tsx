import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { caseStudies } from "@/content/case-studies";
import { getProject, hostOf, kindInSentence, projects } from "@/content/projects";
import { site } from "@/content/site";

// Only the three case studies exist. Any other slug is a 404 at build time.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  const study = caseStudies[slug];
  if (!project || !study) return {};

  const title = `${project.name}: ${kindInSentence(project)}`;
  return {
    title,
    description: study.lead,
    alternates: { canonical: `/work/${slug}` },
    openGraph: { type: "article", url: `/work/${slug}`, title, description: study.lead },
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  const study = caseStudies[slug];
  if (!project || !study) notFound();

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length]!;
  const host = hostOf(project.live);

  return (
    <article className="wrap pt-6 sm:pt-10">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TechArticle",
          headline: `${project.name}: ${project.kind}`,
          description: study.lead,
          url: `${site.url}/work/${slug}`,
          image: `${site.url}/work/${slug}/opengraph-image`,
          author: { "@type": "Person", name: site.name, url: site.url },
          about: {
            "@type": "SoftwareApplication",
            name: project.name,
            url: project.live,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
          },
        }}
      />

      <Link href="/#projects" className="quiet-link text-[0.9375rem]">
        Back to all work
      </Link>

      <header className="mt-10">
        <p className="text-ink-3">{project.kind}</p>
        <h1 className="headline mt-3 text-[clamp(2.6rem,6.5vw,4.25rem)]">{project.name}</h1>
        <p className="mt-7 max-w-[60ch] text-[1.1875rem] leading-[1.55] text-ink-2">{study.lead}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={project.live} className="btn btn-solid">
            Open {project.name}
          </a>
          <a href={project.repo} className="btn btn-line">
            Read the code
          </a>
        </div>
      </header>

      <figure className="mt-14">
        <a href={project.live} className="shot" aria-label={`Open ${project.name} at ${host}`}>
          <Image src={project.shot} alt={project.shotAlt} sizes="(min-width: 1152px) 1072px, 100vw" placeholder="blur" preload />
        </a>
        <figcaption className="host mt-3">{host}</figcaption>
      </figure>

      <div className="mt-16 grid gap-x-10 gap-y-14 lg:grid-cols-12">
        <aside className="lg:col-span-4">
          <dl className="space-y-5 text-[0.9375rem] lg:sticky lg:top-10">
            {study.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-ink-3">{fact.label}</dt>
                <dd className="mt-0.5 text-ink">{fact.value}</dd>
              </div>
            ))}
            <div>
              <dt className="text-ink-3">Built with</dt>
              <dd className="stack-list mt-1">{project.stack.join(", ")}</dd>
            </div>
          </dl>
        </aside>
        <div className="prose lg:col-span-8 [&>h2:first-child]:mt-0">{study.body}</div>
      </div>

      <nav aria-label="More work" className="mt-24 border-t border-rule pt-8">
        <p className="text-ink-3">Next case study</p>
        <p className="mt-2 text-2xl font-[650]">
          <Link href={`/work/${next.slug}`} className="link">
            {next.name}
          </Link>
          <span className="text-ink-3">, {kindInSentence(next)}</span>
        </p>
      </nav>
    </article>
  );
}
