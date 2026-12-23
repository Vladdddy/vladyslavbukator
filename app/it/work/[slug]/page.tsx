import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectPage, projectMetadata } from "@/components/project-page";
import { getProject, projects } from "@/lib/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.it.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/it/work/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug, "it");
  return project ? projectMetadata(project, "it") : {};
}

export default async function Page({ params }: PageProps<"/it/work/[slug]">) {
  const project = getProject((await params).slug, "it");
  if (!project) notFound();
  return <ProjectPage project={project} lang="it" />;
}
