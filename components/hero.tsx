"use client";

import { ArrowDown, Download } from "lucide-react";
import { useEffect, type CSSProperties } from "react";
import { scrollIfCurrent } from "@/lib/anchor";
import { localize, type Lang } from "@/lib/i18n";
import { site } from "@/lib/site";
import { ui } from "@/lib/ui";
import { Button } from "./button";

const after = (seconds: number) => ({ "--delay": `${seconds}s` }) as CSSProperties;

export function Hero({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const work = localize("/#work", lang);
  // The intro belongs to the first visit; coming back from a case study shows the hero at rest.
  useEffect(() => {
    const t = setTimeout(() => document.documentElement.removeAttribute("data-intro"), 2600);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="shell flex min-h-[calc(100svh-max(1.75rem,var(--work-title)*0.33))] flex-col items-center justify-center pb-6 pt-24 text-center">
      <p style={after(0.1)} className="enter glass inline-flex min-h-9 items-center gap-2.5 rounded-full px-4 text-sm">
        <span className="size-1.5 rounded-full bg-accent-soft shadow-[0_0_10px_2px_var(--color-accent)]" aria-hidden />
        {t.hero.status}
      </p>
      <h1 className="mt-[clamp(1rem,4svh,2.25rem)]">
        <span className="block text-[clamp(2.75rem,min(0.7rem+8vw,17svh),9.5rem)] font-light leading-[1] tracking-[-0.055em]">
          {site.name.split(" ").map((word, i) => (
            <span key={word}>
              {i > 0 && " "}
              <span style={after(0.2 + i * 0.12)} className="enter silver inline-block pb-[0.12em] pr-[0.06em] -mr-[0.06em]">
                {word}
              </span>
            </span>
          ))}
        </span>
        <span style={after(0.45)} className="enter mt-3 block text-[clamp(1.2rem,0.9rem+1.6vw,2.6rem)] font-light leading-tight tracking-[-0.03em] text-accent-soft">
          Frontend Developer &amp;&nbsp;UI/UX&nbsp;Designer
        </span>
      </h1>
      <p style={after(0.57)} className="enter mt-[clamp(1rem,3.5svh,2rem)] max-w-[46ch] text-[17px] leading-relaxed text-ink-2 lg:text-lg lg:leading-relaxed">
        {t.hero.intro}
      </p>
      <div style={after(0.7)} className="enter mt-[clamp(1.25rem,4.5svh,2.5rem)] flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:justify-center">
        <Button href={work} variant="primary" onClick={(e) => scrollIfCurrent(e, work)}>
          {t.viewProjects}
          <ArrowDown className="size-4 transition-transform duration-300 group-hover/btn:translate-y-0.5" aria-hidden />
        </Button>
        <Button href={site.resume} download>
          {t.resume}
          <Download className="size-4 transition-transform duration-300 group-hover/btn:translate-y-0.5" aria-hidden />
        </Button>
      </div>
    </section>
  );
}
