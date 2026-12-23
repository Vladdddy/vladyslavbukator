import { ArrowUpRight, Lock } from "lucide-react";
import Link from "next/link";
import { ViewTransition, type CSSProperties } from "react";
import { localize, type Lang } from "@/lib/i18n";
import { getProject, workGroups, type WorkCard } from "@/lib/projects";
import { ui } from "@/lib/ui";
import { ProjectPreview } from "./previews";
import { Rail } from "./rail";
import { Reveal } from "./reveal";

const span: Record<WorkCard["size"], string> = {
  full: "lg:col-span-12",
  wide: "lg:col-span-7",
  narrow: "lg:col-span-5",
};

export function Work({ lang }: { lang: Lang }) {
  return (
    <section id="work" className="shell section-gap scroll-mt-16 pt-0">
      <h2 style={{ "--delay": "0.95s" } as CSSProperties} className="enter pointer-events-none select-none bg-gradient-to-b from-white/80 via-accent-soft/35 to-accent/0 bg-clip-text text-center text-(length:--work-title) font-light leading-[0.95] tracking-[-0.065em] text-transparent">
        {ui[lang].work.title}
      </h2>
      {workGroups[lang].map((g) => (
        <section key={g.id} aria-labelledby={`work-${g.id}`} className="mt-14 not-first-of-type:mt-24 lg:mt-16 lg:not-first-of-type:mt-36">
          <h3 id={`work-${g.id}`} className="section-title border-b border-line-2 pb-7 lg:pb-10">
            {g.name}
          </h3>
          <Rail id={g.id} className="mt-8 lg:mt-12 lg:grid-cols-12 lg:gap-8">
            {g.cards.map((c, i) => (
              <li
                key={c.slug}
                // Cards that start off screen are already in place when they are swiped in.
                className={`w-[88%] shrink-0 snap-start sm:w-[32rem] lg:w-auto ${span[c.size]} ${i > 1 ? "max-lg:*:data-reveal:transform-none! max-lg:*:data-reveal:opacity-100!" : ""}`}
              >
                <Reveal delay={c.size === "full" ? 0 : (i % 2) * 0.08}>
                  <Card card={c} group={g.id} lang={lang} />
                </Reveal>
              </li>
            ))}
          </Rail>
        </section>
      ))}
    </section>
  );
}

function Card({ card, group, lang }: { card: WorkCard; group: string; lang: Lang }) {
  const href = localize(`/work/${card.slug}`, lang);
  const project = getProject(card.slug, lang)!;
  // Newmann sits in both groups; each card can show its own side of the project.
  const { name, summary, tools, preview, links, note } = { ...project, ...card };
  const full = card.size === "full";
  const morph = workGroups[lang].find((g) => g.cards.some((c) => c.slug === card.slug))?.id === group;
  return (
    <ViewTransition name={morph ? `project-${card.slug}` : `project-${card.slug}-${group}`} share="morph" default="none">
      <article
        data-lit
        className={`glass group/card h-[35rem] overflow-hidden rounded-[28px] sm:h-[42rem] lg:rounded-[36px] ${full ? "lg:h-[46rem]" : "lg:h-[42rem]"}`}
      >
        <ProjectPreview
          preview={preview}
          full={full}
          sizes={full ? "(min-width: 1024px) 1100px, (min-width: 640px) 512px, 88vw" : "(min-width: 1024px) 900px, (min-width: 640px) 512px, 88vw"}
        />

        {/* Makes the artwork clickable too. Keyboard and screen readers use the title link. */}
        <Link href={href} aria-hidden tabIndex={-1} className="absolute inset-0 z-10" />

        <div
          className={`glass glass-dark absolute inset-x-3 bottom-3 z-10 rounded-[20px] p-4.5 sm:inset-x-4 sm:bottom-4 sm:p-6 lg:rounded-[24px] ${
            full ? "lg:inset-x-auto lg:bottom-6 lg:left-6 lg:w-[30rem] lg:p-8" : ""
          }`}
        >
          <div className="flex items-start justify-between gap-4">
            <h4 className={`font-light leading-tight tracking-[-0.045em] text-[1.625rem] sm:text-[2rem] ${full ? "lg:text-[3.25rem]" : "lg:text-4xl"}`}>
              {/* The link stretches over the panel; the live link sits above it. */}
              <Link
                href={href}
                className="outline-none after:absolute after:inset-0 after:z-10 after:rounded-[inherit] focus-visible:after:outline-2 focus-visible:after:outline-accent"
              >
                {name}
              </Link>
            </h4>
            <span
              className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/10 transition-[background-color,color] duration-500 group-hover/card:bg-ink group-hover/card:text-bg"
              aria-hidden
            >
              <ArrowUpRight className="size-4.5 transition-transform duration-500 ease-out-soft group-hover/card:rotate-45" />
            </span>
          </div>
          <p className="mt-2 max-w-[56ch] text-[15px] leading-normal text-ink/80 sm:leading-relaxed">{summary}</p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-x-5 gap-y-1 text-sm">
            <p>{tools.join(", ")}</p>
            {links[0] && (
              <a
                href={links[0].href}
                target="_blank"
                rel="noreferrer"
                className="relative z-20 inline-flex min-h-8 items-center gap-1 text-accent-soft transition-colors duration-300 hover:text-ink"
              >
                {links[0].label}
                <ArrowUpRight className="size-4" aria-hidden />
              </a>
            )}
            {note && (
              <span className="inline-flex min-h-8 items-center gap-1.5 text-ink/80">
                <Lock className="size-3.5" aria-hidden />
                {ui[lang].work.notPublic}
              </span>
            )}
          </div>
        </div>
      </article>
    </ViewTransition>
  );
}
