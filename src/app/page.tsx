import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { JsonLd } from "@/components/json-ld";
import { LocalTime } from "@/components/local-time";
import { ProjectFeature } from "@/components/project-feature";
import { projects, smallerProjects } from "@/content/projects";
import { education, experience, languages, mailto, site, skills, whatsappLink } from "@/content/site";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.name,
      jobTitle: "Full Stack Developer",
      url: site.url,
      email: `mailto:${site.email}`,
      address: { "@type": "PostalAddress", addressLocality: "Sukkur", addressCountry: "PK" },
      sameAs: [site.github, site.linkedin],
      alumniOf: { "@type": "CollegeOrUniversity", name: "SZABIST University" },
      knowsAbout: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Prisma", "Stripe", "Socket.io", "Redis"],
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      author: { "@id": `${site.url}/#person` },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={structuredData} />

      <section aria-labelledby="intro" className="wrap pb-24 pt-8 sm:pb-32 sm:pt-16">
        <h1 id="intro" className="headline headline-settle max-w-[15ch] text-[clamp(2.6rem,7.4vw,5.25rem)]">
          I build web apps end to end, from the schema to the deploy.
        </h1>
        <p className="mt-8 max-w-[58ch] text-[1.1875rem] leading-[1.55] text-ink-2">
          I&apos;m Vishal, a full stack developer in Sukkur, Pakistan. I work in TypeScript across the whole
          stack: Next.js and React in the browser, Node.js and PostgreSQL behind them, and Stripe, queues and
          websockets where a product needs them. Three of my own products are running on this domain, and
          I&apos;m available for remote roles and freelance work.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/#contact" className="btn btn-solid">
            Get in touch
          </Link>
          <a href={site.resumePdf} className="btn btn-line" download>
            Download résumé (PDF)
          </a>
        </div>
        <p className="mt-12 max-w-[60ch] text-[0.9375rem] text-ink-3">
          Right now I&apos;m working on{" "}
          <Link href="/work/route-master" className="link text-ink-2">
            Routemaster
          </Link>
          , scheduling and route planning for pet groomers who drive to their clients.
        </p>
      </section>

      <section id="projects" aria-labelledby="work-title" className="wrap scroll-mt-6">
        <div className="grid gap-x-10 gap-y-3 border-t border-rule pt-8 lg:grid-cols-12">
          <h2 id="work-title" className="text-2xl lg:col-span-4">
            Selected work
          </h2>
          <p className="max-w-[56ch] text-ink-2 lg:col-span-8">
            Three products I designed, built and deployed on my own. All of them are live, and the code is public,
            so you can check anything I say about them.
          </p>
        </div>

        <div className="mt-16 grid gap-28">
          {projects.map((project, index) => (
            <ProjectFeature key={project.slug} project={project} preload={index === 0} />
          ))}
        </div>

        <div className="mt-28 grid gap-x-10 gap-y-6 lg:grid-cols-12">
          <h3 className="text-xl lg:col-span-4">Smaller builds</h3>
          <div className="lg:col-span-8">
            <ul className="border-t border-rule">
              {smallerProjects.map((project) => (
                <li
                  key={project.name}
                  className="grid gap-x-6 gap-y-1 border-b border-rule py-5 sm:grid-cols-[9.5rem_1fr_auto]"
                >
                  <span className="font-[600]">{project.name}</span>
                  <div>
                    <p className="text-ink-2">{project.summary}</p>
                    <p className="stack-list mt-1">{project.stack}</p>
                  </div>
                  <p className="flex gap-4 text-[0.9375rem] sm:justify-end">
                    {project.live && (
                      <a href={project.live} className="link" aria-label={`${project.name}, live app`}>
                        Live
                      </a>
                    )}
                    <a href={project.repo} className="link" aria-label={`${project.name}, source code`}>
                      Code
                    </a>
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[0.9375rem] text-ink-3">
              Also a weather app, a blog and an expense tracker, from when I was learning.{" "}
              <a href={site.github} className="link text-ink-2">
                Everything is on GitHub
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <section id="about" aria-labelledby="about-title" className="wrap mt-32 scroll-mt-6">
        <div className="grid gap-x-10 gap-y-8 border-t border-rule pt-8 lg:grid-cols-12">
          <h2 id="about-title" className="text-2xl lg:col-span-4">
            About
          </h2>
          <div className="max-w-[62ch] space-y-5 text-ink-2 lg:col-span-8">
            <p>
              I started freelancing in 2023, building web apps for clients I met on Fiverr, in developer groups and
              through WhatsApp referrals. I&apos;ve delivered more than ten projects since, and most of my work now
              comes from clients who came back or sent someone they know.
            </p>
            <p>
              Between client projects I build products of my own, because that&apos;s where I learn the parts a
              tutorial skips: keeping one customer&apos;s data away from another&apos;s, billing that copes with a
              failed card, background jobs that retry, and looking after an app once real people use it. TaskFlow,
              Routemaster and SaaS Pulse came out of that.
            </p>
            <p>
              I work from Sukkur on Pakistan time, UTC+5. That covers the working day in the Gulf, most of it in
              Europe, and the morning in the Americas.
            </p>
          </div>
        </div>

        <dl className="mt-16 grid gap-x-10 gap-y-3 lg:grid-cols-12 lg:gap-y-12 [&>dt:not(:first-child)]:mt-9 lg:[&>dt:not(:first-child)]:mt-0">
          <dt id="experience" className="scroll-mt-6 text-lg font-[600] lg:col-span-4">
            Experience
          </dt>
          <dd className="lg:col-span-8">
            {experience.map((job) => (
              <div key={job.title}>
                <p className="font-[600]">{job.title}</p>
                <p className="mt-1 text-[0.9375rem] text-ink-3">
                  {job.when}. {job.where}.
                </p>
                <ul className="mt-4 max-w-[62ch] list-disc space-y-2 pl-5 text-ink-2 marker:text-ink-3">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </dd>

          <dt className="text-lg font-[600] lg:col-span-4">Education</dt>
          <dd className="lg:col-span-8">
            <p className="font-[600]">{education.title}</p>
            <p className="mt-1 text-[0.9375rem] text-ink-3">
              {education.where}. {education.when}.
            </p>
            <p className="mt-3 max-w-[62ch] text-ink-2">{education.detail}</p>
          </dd>

          <dt id="stack" className="scroll-mt-6 text-lg font-[600] lg:col-span-4">
            Tools I use
          </dt>
          <dd className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:col-span-8">
            {skills.map((group) => (
              <div key={group.label}>
                <p className="text-[0.9375rem] text-ink-3">{group.label}</p>
                <ul className="mt-2 space-y-1 text-ink-2">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </dd>

          <dt className="text-lg font-[600] lg:col-span-4">Languages</dt>
          <dd className="text-ink-2 lg:col-span-8">{languages}</dd>
        </dl>
      </section>

      <section id="contact" aria-labelledby="contact-title" className="wrap mt-32 scroll-mt-6">
        <div className="grid gap-x-10 gap-y-10 border-t border-rule pt-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="contact-title" className="text-2xl">
              Contact
            </h2>
            <p className="mt-4 max-w-[40ch] text-ink-2">
              Hiring for a remote role, or need something built? Tell me about it. I reply to every message,
              usually within a day.
            </p>
            <dl className="mt-8 space-y-5 text-[0.9375rem]">
              <div>
                <dt className="text-ink-3">Email</dt>
                <dd className="mt-0.5">
                  <a href={mailto()} className="link">
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-ink-3">WhatsApp</dt>
                <dd className="mt-0.5">
                  <a href={whatsappLink()} className="link">
                    {site.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-ink-3">Local time</dt>
                <dd className="mt-0.5 text-ink-2">
                  <LocalTime />
                </dd>
              </div>
            </dl>
          </div>
          <div className="lg:col-span-8">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
