"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import type { Preview, Shot } from "@/lib/projects";
import { ui } from "@/lib/ui";
import { useLang } from "./language";
import { ease } from "./reveal";

type Of<K extends Preview["kind"]> = Extract<Preview, { kind: K }>;

/**
 * An interface screenshot, about 1920px wide. On cards it is drawn at half that width (a third on phones),
 * so its pixels match the screen's instead of being stretched to fill the tall card.
 */
function Screenshot({ shot, sizes, large }: { shot: Shot; sizes: string; large: boolean }) {
  return (
    <Image
      src={shot.src}
      alt={shot.alt}
      quality={92}
      loading={large ? "eager" : "lazy"}
      {...(large
        ? { fill: true, sizes, className: "object-cover object-left-top" }
        : {
            width: shot.width,
            height: shot.height,
            sizes: "(min-width: 640px) 960px, 640px",
            className: "h-auto w-[640px] max-w-none sm:w-[max(100%,960px)]",
          })}
    />
  );
}

/** Each project shows itself in the way that suits its material. */
export function ProjectPreview({
  preview,
  sizes,
  large = false,
  full = false,
}: {
  preview: Preview;
  sizes: string;
  /** Full-width card: the info panel sits bottom left, so artwork can move right. */
  full?: boolean;
  /** Case study opener: nothing floats over it, so it can use the whole frame. */
  large?: boolean;
}) {
  const loading = large ? "eager" : "lazy";
  switch (preview.kind) {
    case "switch":
      return <Switch preview={preview} sizes={sizes} large={large} />;
    case "phones":
      return <Phones preview={preview} loading={loading} />;
    case "device":
      return (
        <div className={`absolute inset-0 flex items-center justify-center p-[6%] ${large ? "" : full ? "bottom-52 lg:bottom-0 lg:left-[34%] lg:p-[4%]" : "bottom-52"}`}>
          <Image
            src={preview.shot.src}
            alt={preview.shot.alt}
            width={preview.shot.width}
            height={preview.shot.height}
            sizes={sizes}
            loading={loading}
            className="max-h-full w-auto object-contain transition-transform duration-700 ease-out-soft group-hover/card:-translate-y-1.5 group-hover/card:scale-[1.03]"
          />
        </div>
      );
    case "screen":
      return (
        <div
          className={`absolute bottom-0 left-[8%] top-[8%] overflow-hidden border-line-2 bg-[#1a1a1a] transition-transform duration-700 ease-out-soft ${
            large
              ? "w-[130%] rounded-tl-xl border-l border-t sm:w-[84%] sm:rounded-t-xl sm:border-r"
              : "w-[130%] rounded-tl-xl border-l border-t group-hover/card:-translate-x-[4%]"
          }`}
        >
          <Screenshot shot={preview.shot} sizes={sizes} large={large} />
        </div>
      );
  }
}

function Switch({ preview, sizes, large }: { preview: Of<"switch">; sizes: string; large: boolean }) {
  const lang = useLang();
  const [index, setIndex] = useState(0);
  const shot = preview.shots[index];
  return (
    <>
      <div className={`absolute bottom-0 left-[4%] right-0 top-20 overflow-hidden rounded-tl-2xl border-l border-t border-line-2 bg-[#f7f7f7] ${
          large ? "sm:right-[4%] sm:rounded-tr-2xl sm:border-r" : ""
        }`}>
        <AnimatePresence initial={false}>
          <motion.div
            key={shot.src}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease }}
          >
            <Screenshot shot={shot} sizes={sizes} large={large} />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="absolute left-[4%] top-4 z-20 flex gap-0.5" role="group" aria-label={ui[lang].work.newmannShown}>
        {preview.shots.map((s, i) => (
          <button
            key={s.src}
            type="button"
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
            className={`relative min-h-12 rounded-xl px-3.5 text-[15px] transition-colors duration-300 ${
              i === index ? "text-ink" : "text-ink-2 hover:text-ink"
            }`}
          >
            {i === index && (
              <motion.span
                layoutId="switch-active"
                className="absolute inset-x-0 inset-y-1 rounded-xl bg-white/[0.12]"
                transition={{ type: "spring", stiffness: 380, damping: 34 }}
              />
            )}
            <span className="relative">{s.label}</span>
          </button>
        ))}
      </div>
    </>
  );
}

type Loading = "eager" | "lazy";

const fan = [
  "left-[4%] top-[17%] -rotate-6 group-hover/card:-translate-x-3 group-hover/card:-rotate-[9deg]",
  "left-1/2 top-[7%] z-10 -translate-x-1/2 group-hover/card:-translate-y-2",
  "right-[4%] top-[17%] rotate-6 group-hover/card:translate-x-3 group-hover/card:rotate-[9deg]",
];

function Phones({ preview, loading }: { preview: Of<"phones">; loading: Loading }) {
  return (
    <div className="absolute inset-y-0 left-1/2 w-[92%] max-w-[42rem] -translate-x-1/2">
      {preview.shots.map((s, i) => (
        <div
          key={s.src}
          className={`absolute w-[36%] overflow-hidden rounded-[clamp(16px,2vw,32px)] border border-line-2 bg-bg shadow-[0_2rem_4rem_-1rem_rgb(0_0_0/0.8)] transition-transform duration-700 ease-out-soft ${fan[i]}`}
        >
          <Image
            src={s.src}
            alt={s.alt}
            width={s.width}
            height={s.height}
            sizes="280px"
            loading={loading}
            className="h-auto w-full"
          />
        </div>
      ))}
    </div>
  );
}
