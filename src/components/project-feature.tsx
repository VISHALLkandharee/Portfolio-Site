import Image from "next/image";
import Link from "next/link";
import { hostOf, type Project } from "@/content/projects";

export function ProjectFeature({ project, preload = false }: { project: Project; preload?: boolean }) {
  const host = hostOf(project.live);

  return (
    <article aria-labelledby={`${project.slug}-name`} className="grid gap-x-10 gap-y-8 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <h3 id={`${project.slug}-name`} className="text-[2rem] leading-none">
          <Link href={`/work/${project.slug}`} className="no-underline hover:text-ink-2">
            {project.name}
          </Link>
        </h3>
        <p className="mt-3 text-ink-3">{project.kind}</p>
        <p className="mt-5 text-ink-2">{project.summary}</p>
        <p className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[0.9375rem]">
          <Link href={`/work/${project.slug}`} className="link font-[550]">
            Read the case study
          </Link>
          <a href={project.live} className="link">
            Open the app
          </a>
          <a href={project.repo} className="link">
            Source
          </a>
        </p>
      </div>

      <figure className="lg:col-span-8">
        <a href={project.live} className="shot" aria-label={`Open ${project.name} at ${host}`}>
          <Image
            src={project.shot}
            alt={project.shotAlt}
            sizes="(min-width: 1152px) 720px, (min-width: 1024px) 64vw, 100vw"
            placeholder="blur"
            preload={preload}
          />
        </a>
        <figcaption className="host mt-3">{host}</figcaption>
      </figure>

      <div className="lg:col-span-8 lg:col-start-5">
        <ul className="grid gap-x-8 gap-y-4 text-[0.9375rem] text-ink-2 sm:grid-cols-3">
          {project.highlights.map((point) => (
            <li key={point} className="border-t border-rule pt-3">
              {point}
            </li>
          ))}
        </ul>
        <p className="stack-list mt-5">
          <span className="sr-only">Built with: </span>
          {project.stack.join(", ")}
        </p>
      </div>
    </article>
  );
}
