import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectPage, projectMetadata } from "@/components/project-page";
import { getProject, projects } from "@/lib/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.en.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug, "en");
  return project ? projectMetadata(project, "en") : {};
}

export default async function Page({ params }: PageProps<"/work/[slug]">) {
  const project = getProject((await params).slug, "en");
  if (!project) notFound();
  return <ProjectPage project={project} lang="en" />;
}
