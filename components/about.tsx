import { Award, Languages } from "lucide-react";
import Image from "next/image";
import { facts } from "@/lib/site";
import { Reveal } from "./reveal";

const icons = { Languages, Certificates: Award };

export function About() {
  return (
    <section id="about" className="shell section-gap">
      <div className="grid gap-6 md:grid-cols-12 lg:gap-8">
        <Reveal className="w-48 md:col-span-4 md:w-auto xl:col-span-3">
          {/* The image fills the row, so the text panel alone sets the height. */}
          <div data-lit className="glass aspect-[4/5] h-full w-full overflow-hidden rounded-[28px] md:aspect-auto lg:rounded-[36px]">
            <Image
              src="/work/vladyslav-bukator.webp"
              alt="Portrait of Vladyslav Bukator"
              fill
              sizes="(min-width: 768px) 520px, 240px"
              className="object-cover object-[48%_50%]"
            />
          </div>
        </Reveal>
        <Reveal delay={0.08} className="md:col-span-8 xl:col-span-9">
          <div data-lit className="glass h-full rounded-[28px] p-7 sm:p-10 lg:rounded-[36px] lg:p-16">
            <h2 className="section-title max-w-[16ch]">UX/UI designer with a frontend developer&rsquo;s toolkit</h2>
            <p className="mt-8 max-w-[58ch] text-lg leading-relaxed text-ink-2">
              I take products from first wireframe to production: the interface in Figma, the frontend in React and
              Next.js. I did both as Founding Frontend &amp; UX Engineer at Newmann.
            </p>
          </div>
        </Reveal>
        {facts.map((f, i) => {
          const Icon = icons[f.label];
          return (
            <Reveal key={f.label} delay={i * 0.08} className="md:col-span-6">
              <div data-lit className="glass h-full rounded-[28px] p-7 sm:p-10 lg:rounded-[36px]">
                <Icon className="size-6 text-accent-soft" strokeWidth={1.4} aria-hidden />
                <h3 className="mt-8 text-2xl font-light tracking-[-0.035em]">{f.label}</h3>
                <ul className="mt-4 space-y-2 text-ink-2">
                  {f.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
