import Image from "next/image";
import type { Block, Shot } from "@/lib/projects";
import { Reveal } from "./reveal";

function Figure({ shot, sizes, frame }: { shot: Shot; sizes: string; frame: string }) {
  return (
    <figure>
      <div className={`glass overflow-hidden ${shot.inset ? "px-[12%] py-[5%]" : ""} ${frame}`}>
        <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes={sizes} quality={92} className="h-auto w-full" />
      </div>
      {shot.caption && <figcaption className="mt-4 px-1 text-ink-2">{shot.caption}</figcaption>}
    </figure>
  );
}

export function Gallery({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-16 lg:space-y-28">
      {blocks.map((b, i) => {
        if (b.kind === "phones")
          return (
            <ul key={i} className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-8 lg:grid-cols-4">
              {b.shots.map((s, j) => (
                <li key={s.src}>
                  <Reveal delay={j * 0.07}>
                    <Figure shot={s} sizes="(min-width: 1024px) 350px, 48vw" frame="rounded-[clamp(18px,2.8vw,44px)]" />
                  </Reveal>
                </li>
              ))}
            </ul>
          );
        return b.shots.map((s) => (
          <Reveal key={s.src}>
            <Figure shot={s} sizes="(min-width: 1280px) 1500px, 94vw" frame="rounded-[24px] lg:rounded-[36px]" />
          </Reveal>
        ));
      })}
    </div>
  );
}
