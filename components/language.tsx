"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent } from "react";
import { langOf, localize } from "@/lib/i18n";
import { ui } from "@/lib/ui";
import { skipReveals } from "./reveal";

export const useLang = () => langOf(usePathname());

/** Shows the current language. A click opens the same page in the other one, at the same scroll position. */
export function LanguageSwitch({ onSwitch }: { onSwitch: (event: MouseEvent, href: string) => void }) {
  const path = usePathname();
  const lang = langOf(path);
  const other = lang === "en" ? "it" : "en";
  const href = localize(path, other);
  return (
    <Link
      href={href}
      scroll={false}
      hrefLang={other}
      aria-label={`${lang.toUpperCase()}, ${ui[lang].switchLanguage}`}
      data-lit
      onClick={(e) => {
        skipReveals();
        onSwitch(e, href);
      }}
      className="glass glass-dark flex size-12 items-center justify-center rounded-full text-[15px] font-medium transition-colors duration-300 hover:text-accent-soft"
    >
      <span key={lang} className="transition duration-300 ease-out-soft starting:translate-y-2 starting:opacity-0">
        {lang.toUpperCase()}
      </span>
    </Link>
  );
}
