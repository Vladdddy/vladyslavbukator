import type { Lang } from "@/lib/i18n";
import { skillGroups } from "@/lib/skills";
import { ui } from "@/lib/ui";
import { Reveal } from "./reveal";
import { SkillIcon } from "./skill-icon";

const span: Record<number, string> = { 2: "md:col-span-3", 3: "md:col-span-2" };

export function Skills({ lang }: { lang: Lang }) {
  return (
    <section id="skills" className="shell section-gap">
      <h2 className="section-title">{ui[lang].skills}</h2>
      {/* With the heading, the grid fills one screen. */}
      <ul className="mt-10 grid auto-rows-fr gap-4 md:grid-cols-6 md:gap-6 lg:mt-14 lg:min-h-[calc(100svh-20rem)] lg:gap-8">
        {skillGroups.flatMap(({ area, skills }) =>
          skills.map((name, i) => (
            <li key={name} className={span[skills.length]}>
              <Reveal delay={i * 0.07} className="h-full">
                <div
                  data-lit
                  className="glass group/skill flex h-full min-h-32 flex-col justify-between gap-8 rounded-[28px] p-6 md:min-h-44 lg:rounded-[36px] lg:p-7 xl:p-9"
                >
                  <div className="flex items-center gap-4 xl:gap-5">
                    <SkillIcon
                      name={name}
                      className="size-8 shrink-0 text-accent-soft transition-colors duration-500 group-hover/skill:text-white xl:size-11"
                    />
                    <h3 className="text-[1.75rem] font-light leading-tight tracking-[-0.045em] md:text-2xl lg:text-[clamp(1.75rem,2.9vw,3.25rem)]">
                      {name}
                    </h3>
                  </div>
                  <p className="text-ink-2">{area}</p>
                </div>
              </Reveal>
            </li>
          )),
        )}
      </ul>
    </section>
  );
}
