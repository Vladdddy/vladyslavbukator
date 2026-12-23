"use client";

import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { entriesOf, span, years, type Entry } from "@/lib/experience";
import type { Lang } from "@/lib/i18n";
import { ui } from "@/lib/ui";
import { kinds } from "./entries";
import { ease } from "./reveal";

const order = ["work", "education"] as const;

const bar: Record<Entry["kind"], string> = {
  work: "bg-gradient-to-r from-accent to-[#7da0ff] shadow-[0_0_2.5rem_-0.25rem_rgb(86_133_255/0.7)]",
  education: "bg-gradient-to-r from-[#c3cad9] to-ink",
};

// Names and bars are two columns; these shared sizes keep their rows level.
const groupGap = "mt-7 pt-7 md:mt-9 md:pt-9 lg:mt-12 lg:pt-12";
const rows = "mt-5 space-y-3 pb-2 md:mt-6 md:space-y-6";
const row = "flex h-[4.5rem] items-center md:h-11";

/**
 * Work and study on one scale, in two labelled groups, so the overlaps are visible.
 * On phones the bars scroll sideways, starting from the latest year, while the names stay put.
 */
export function Timeline({ lang }: { lang: Lang }) {
  const t = ui[lang].experience;
  const groups = order.map((kind) => ({ kind, label: kind === "work" ? t.work : t.education, entries: entriesOf(kind, lang) }));
  const scroller = useRef<HTMLDivElement>(null);
  const [scrolls, setScrolls] = useState(false);
  const shown = useInView(scroller, { once: true, margin: "0px 0px -25% 0px" });

  useEffect(() => {
    const el = scroller.current!;
    const observer = new ResizeObserver(() => {
      setScrolls(el.scrollWidth > el.clientWidth + 1);
      el.scrollLeft = el.scrollWidth;
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section aria-labelledby="timeline-title" className="shell section-gap">
      <h2 id="timeline-title" className="section-title">
        {t.timeline}
      </h2>
      <div data-lit className="glass mt-10 rounded-[28px] p-5 pb-4 sm:p-10 sm:pb-7 lg:mt-14 lg:rounded-[36px] lg:p-14 lg:pb-9">
        <div className="@container grid grid-cols-[8.25rem_minmax(0,1fr)] md:grid-cols-[18rem_minmax(0,1fr)]">
          <div>
            {groups.map(({ kind, label, entries }, g) => {
              const { Icon, tone } = kinds[kind];
              return (
                <div
                  key={kind}
                  className={g ? `relative before:absolute before:left-0 before:top-0 before:h-px before:w-[100cqw] before:bg-line-2 ${groupGap}` : ""}
                >
                  <h3 className="flex h-8 items-center gap-3 text-xl font-light tracking-[-0.03em] lg:text-2xl">
                    <Icon className={`size-6 ${tone}`} strokeWidth={1.4} aria-hidden />
                    {label}
                  </h3>
                  <ul className={rows}>
                    {entries.map((e) => (
                      <li key={e.id} className={row}>
                        <p className="leading-snug md:pr-6">
                          {e.org}
                          <span className="block text-[13px] text-ink-2 md:text-sm">{e.title}</span>
                          <span className="sr-only">, {e.dates.join(` ${t.and} `)}</span>
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div
            ref={scroller}
            role="group"
            aria-label={`${t.years} ${years[0]}–${years.at(-1)}`}
            tabIndex={scrolls ? 0 : undefined}
            className="no-scrollbar rounded-lg max-md:-mr-5 max-md:overflow-x-auto max-md:overscroll-x-contain max-md:[mask-image:linear-gradient(to_right,transparent,black_1.75rem,black_calc(100%-1.25rem),transparent)] sm:max-md:-mr-10"
          >
            <div className="relative max-md:mr-5 max-md:w-[38rem]" aria-hidden>
              <div className="absolute inset-x-0 bottom-9 top-0 grid grid-cols-8">
                {years.map((y) => (
                  <span key={y} className="border-l border-line" />
                ))}
              </div>
              {groups.map(({ kind, entries }, g) => (
                <div key={kind} className={`relative ${g ? groupGap : ""}`}>
                  <div className="h-8" />
                  <div className={rows}>
                    {entries.map((e, i) => (
                      <div key={e.id} className={row}>
                        <span className="relative block h-10 w-full">
                          {e.periods.map((p, j) => {
                            const { left, width } = span(p);
                            return (
                              <motion.span
                                key={j}
                                className={`absolute inset-y-0 origin-left ${p.to ? "rounded-xl" : "rounded-l-xl"} ${bar[kind]}`}
                                style={{ left: `${left}%`, width: `${width}%` }}
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: shown ? 1 : 0 }}
                                transition={{ duration: 0.8, ease, delay: 0.1 + g * 0.2 + i * 0.1 + j * 0.12 }}
                              />
                            );
                          })}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              <div className="mt-4 grid h-5 grid-cols-8 text-[13px] text-ink-2">
                {years.map((y) => (
                  <span key={y} className="pl-1.5">
                    {y}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
