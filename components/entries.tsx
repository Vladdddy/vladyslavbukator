import { ArrowRight, BriefcaseBusiness, GraduationCap } from "lucide-react";
import Link from "next/link";
import { entriesOf, type Entry } from "@/lib/experience";
import { localize, type Lang } from "@/lib/i18n";
import { ui } from "@/lib/ui";
import { Reveal } from "./reveal";

/** Work is blue, education is silver: the same pair runs through the panels and the timeline. */
export const kinds = {
  work: { Icon: BriefcaseBusiness, tone: "text-accent" },
  education: { Icon: GraduationCap, tone: "text-ink" },
};

export function Experience({ lang }: { lang: Lang }) {
  return <Entries kind="work" title={ui[lang].experience.title} lang={lang} />;
}

export function Education({ lang }: { lang: Lang }) {
  return <Entries kind="education" title={ui[lang].experience.education} lang={lang} />;
}

function Entries({ kind, title, lang }: { kind: Entry["kind"]; title: string; lang: Lang }) {
  return (
    <section aria-labelledby={`${kind}-title`} className="shell section-gap">
      <h2 id={`${kind}-title`} className="section-title">
        {title}
      </h2>
      <div className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-2 lg:gap-8">
        {entriesOf(kind, lang).map((e, i) => (
          <Reveal key={e.id} delay={i * 0.08}>
            <Panel entry={e} lang={lang} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Panel({ entry: e, lang }: { entry: Entry; lang: Lang }) {
  const { Icon, tone } = kinds[e.kind];
  return (
    <article data-lit className="glass flex h-full flex-col rounded-[28px] p-7 sm:p-10 lg:rounded-[36px] lg:p-14">
      <div className="flex items-start justify-between gap-6">
        <p className="text-ink-2 lg:min-h-12">
          {e.dates.map((d) => (
            <span key={d} className="block">
              {d}
            </span>
          ))}
        </p>
        <Icon className={`size-7 shrink-0 ${tone}`} strokeWidth={1.4} aria-hidden />
      </div>
      <h3 className="mt-10 text-4xl font-light tracking-[-0.045em] lg:mt-14 lg:text-5xl">{e.org}</h3>
      <p className="mt-3 text-lg">{e.title}</p>
      <ul className="mt-6 space-y-3">
        {e.points.map((p) => (
          <li key={p} className="max-w-[56ch] leading-relaxed text-ink-2">
            {p}
          </li>
        ))}
      </ul>
      {e.project && (
        <Link
          href={localize(`/work/${e.project}`, lang)}
          className="group/link mt-auto inline-flex min-h-11 w-fit items-center gap-1.5 pt-8 text-accent-soft transition-colors duration-300 hover:text-ink"
        >
          {ui[lang].experience.seeProject}
          <ArrowRight className="size-4 transition-transform duration-300 ease-out-soft group-hover/link:translate-x-1" aria-hidden />
        </Link>
      )}
    </article>
  );
}
