import type { Metadata } from "next";
import { hostOf, kindInSentence, projects, smallerProjects } from "@/content/projects";
import { education, experience, languages, site, skills } from "@/content/site";
import "./resume.css";

export const metadata: Metadata = {
  title: "Résumé",
  description: `Résumé of ${site.name}, full stack developer working in Next.js, TypeScript, Node.js and PostgreSQL.`,
  alternates: { canonical: "/resume" },
};

/*
  This page is the source of the PDF at /assets/Vishal-Kumar-Resume.pdf.
  After changing it (or the content files it reads), regenerate the PDF:
    npm run build && npm run start   (in one terminal)
    npm run resume:pdf               (in another)
*/
export default function ResumePage() {
  const strip = (url: string) => url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "");

  return (
    <div className="wrap pt-4 sm:pt-8">
      <div className="no-print mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-6">
        <p className="text-ink-2">The same résumé as the PDF, in a form that&apos;s easier to read on screen.</p>
        <a href={site.resumePdf} className="btn btn-solid" download>
          Download PDF
        </a>
      </div>

      <article className="resume">
        <header>
          <h1>{site.name}</h1>
          <p className="resume-role">Full stack developer. Next.js, TypeScript, Node.js, PostgreSQL.</p>
          <p className="resume-contact">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <span>{site.phone}</span>
            <a href={site.url}>{strip(site.url)}</a>
            <a href={site.github}>{strip(site.github)}</a>
            <a href={site.linkedin}>{strip(site.linkedin)}</a>
          </p>
          <p className="resume-contact">
            <span>{site.location} ({site.timezoneLabel}), open to remote roles, contract and freelance work</span>
          </p>
        </header>

        <section>
          <h2>Summary</h2>
          <p>
            Full stack developer who builds and ships complete web products: multi-tenant SaaS with Stripe billing,
            live features over Socket.io, background jobs on BullMQ and Redis, and PostgreSQL-backed APIs. Three of my
            own products are live, alongside more than ten client projects delivered since 2023.
          </p>
        </section>

        <section>
          <h2>Skills</h2>
          <dl className="resume-skills">
            {skills.map((group) => (
              <div key={group.label}>
                <dt>{group.label}</dt>
                <dd>{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <h2>Products</h2>
          {projects.map((project) => (
            <div key={project.slug} className="resume-entry">
              <div className="resume-entry-head">
                <h3>
                  {project.name}
                  <span>, {kindInSentence(project)}</span>
                </h3>
                <p>
                  <a href={project.live}>{hostOf(project.live)}</a>
                  <a href={project.repo}>source</a>
                </p>
              </div>
              <ul>
                {project.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <p className="resume-stack">{project.stack.join(", ")}</p>
            </div>
          ))}
          <div className="resume-entry">
            <h3>Smaller builds</h3>
            <ul>
              {smallerProjects.map((project) => (
                <li key={project.name}>
                  <strong>{project.name}</strong>: {project.summary} {project.stack}.
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section>
          <h2>Experience</h2>
          {experience.map((job) => (
            <div key={job.title} className="resume-entry">
              <div className="resume-entry-head">
                <h3>{job.title}</h3>
                <p>{job.when}</p>
              </div>
              <p className="resume-muted">{job.where}</p>
              <ul>
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section>
          <h2>Education</h2>
          <div className="resume-entry">
            <div className="resume-entry-head">
              <h3>
                {education.title}
                <span>, {education.where}</span>
              </h3>
              <p>{education.when}</p>
            </div>
            <p>{education.detail}</p>
          </div>
        </section>

        <section>
          <h2>Languages</h2>
          <p>{languages}</p>
        </section>
      </article>
    </div>
  );
}
