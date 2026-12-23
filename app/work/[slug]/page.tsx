import { ArrowLeft, ArrowRight, ArrowUpRight, Download, Lock } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { Button } from "@/components/button";
import { Gallery } from "@/components/gallery";
import { ProjectPreview } from "@/components/previews";
import { disciplineLabel, getProject, projects } from "@/lib/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  const { name, summary, slug } = project;
  return {
    title: name,
    description: summary,
    openGraph: { type: "article", title: name, description: summary, url: `/work/${slug}` },
  };
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  const details = [
    { label: "Type", value: project.format },
    project.company && { label: "Company", value: project.company },
    project.timeline && { label: "Timeline", value: project.timeline },
    { label: "Tools", value: project.tools.join(", ") },
  ].filter((d) => !!d);

  return (
    <ViewTransition enter="page" exit="page" default="none">
      <article className="pt-28 sm:pt-36">
        <header className="shell">
          <Link
            href="/#work"
            className="group/back -ml-1 inline-flex min-h-11 items-center gap-1.5 text-[15px] text-ink transition-colors duration-300 hover:text-accent-soft"
          >
            <ArrowLeft className="size-4 transition-transform duration-300 ease-out-soft group-hover/back:-translate-x-1" aria-hidden />
            All work
          </Link>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
            <h1 className="silver pb-[0.1em] text-[clamp(2.75rem,1rem+7vw,7.5rem)] font-light leading-[1] tracking-[-0.055em]">
              {project.name}
            </h1>
            <p className="text-ink-2 sm:pb-3">{disciplineLabel[project.discipline]}</p>
          </div>
        </header>

        <div className="shell mt-10 lg:mt-16">
          <ViewTransition name={`project-${project.slug}`} share="morph" default="none">
            <div className="glass group/card h-80 overflow-hidden rounded-[28px] sm:h-[32rem] lg:h-[46rem] lg:rounded-[36px]">
              <ProjectPreview preview={project.preview} sizes="(min-width: 1280px) 1500px, (min-width: 640px) 1000px, 600px" large />
            </div>
          </ViewTransition>
        </div>

        <div className="shell grid items-start gap-x-[7vw] gap-y-14 py-20 lg:grid-cols-[1.6fr_1fr] lg:py-28">
          <div className="max-w-[60ch] space-y-5 text-[17px] leading-relaxed text-ink-2 [&>p:first-child]:mb-9 [&>p:first-child]:text-[clamp(1.4rem,1.1rem+1.1vw,2.1rem)] [&>p:first-child]:font-light [&>p:first-child]:leading-[1.35] [&>p:first-child]:tracking-[-0.025em] [&>p:first-child]:text-ink">
            {project.story.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div data-lit className="glass rounded-[28px] p-6 sm:p-9">
            <dl className="-mt-3.5">
              {details.map((d) => (
                <div key={d.label} className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-line py-3.5">
                  <dt className="text-ink-2">{d.label}</dt>
                  <dd>{d.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              {project.links.map((l, i) => (
                <Button key={l.href} href={l.href} variant={i === 0 ? "primary" : "secondary"}>
                  {l.label}
                  <ArrowUpRight className="size-4" aria-hidden />
                </Button>
              ))}
              {project.figma && (
                <Button href={project.figma.href} download variant={project.links.length ? "secondary" : "primary"}>
                  Figma file, {project.figma.size}
                  <Download className="size-4" aria-hidden />
                </Button>
              )}
              {project.note && (
                <p className="inline-flex items-center gap-2 text-ink-2">
                  <Lock className="size-4" aria-hidden />
                  {project.note}
                </p>
              )}
            </div>
          </div>
        </div>

        {project.gallery.length > 0 && (
          <div className="shell pb-20 lg:pb-28">
            <Gallery blocks={project.gallery} />
          </div>
        )}

        {project.palette && (
          <section className="shell pb-20 lg:pb-28" aria-labelledby="style-title">
            <h2 id="style-title" className="text-3xl font-light tracking-[-0.04em] lg:text-5xl">
              Colour and type
            </h2>
            <ul className="mt-10 grid grid-cols-2 gap-4 lg:gap-6 sm:grid-cols-3 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none">
              {project.palette.map((c) => (
                <li key={c.name}>
                  <div className="h-24 rounded-[20px] border border-line-2 lg:h-44" style={{ background: c.hex }} />
                  <p className="mt-2.5 text-[15px] leading-tight">{c.name}</p>
                  <p className="mt-1 font-mono text-[13px] text-ink-2">{c.hex}</p>
                </li>
              ))}
            </ul>
            {project.fonts && <p className="mt-7 text-[17px] text-ink-2">Set in {project.fonts.join(" and ")}.</p>}
          </section>
        )}

        <nav aria-label="Next project" className="shell">
          <Link data-lit href={`/work/${next.slug}`} className="glass group/next flex items-center justify-between gap-6 rounded-[28px] px-7 py-10 lg:rounded-[36px] lg:px-14 lg:py-16">
            <span>
              <span className="text-[15px] text-ink-2">Next project</span>
              <span className="mt-1 block text-[clamp(2rem,1.3rem+3vw,4.25rem)] font-light leading-tight tracking-[-0.05em] transition-colors duration-300 group-hover/next:text-accent-soft">
                {next.name}
              </span>
            </span>
            <ArrowRight className="size-8 shrink-0 text-accent-soft lg:size-12 transition-transform duration-500 ease-out-soft group-hover/next:translate-x-2" aria-hidden />
          </Link>
        </nav>
      </article>
    </ViewTransition>
  );
}
