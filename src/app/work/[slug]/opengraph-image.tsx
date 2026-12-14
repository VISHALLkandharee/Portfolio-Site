import { getProject, hostOf, projects } from "@/content/projects";
import { ogSize, renderOgImage } from "@/lib/og";

export const alt = "A case study by Vishal Kumar";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) {
    return renderOgImage({ top: "vishallkumar.com", title: "Vishal Kumar", bottom: "Full stack developer" });
  }
  return renderOgImage({
    top: hostOf(project.live),
    title: project.name,
    subtitle: project.kind,
    bottom: "A case study by Vishal Kumar",
  });
}
