"use client";

import { MotionConfig } from "motion/react";
import { useEffect, type ReactNode } from "react";
import { ui } from "@/lib/ui";
import { useLang } from "./language";

/** Everything on the page. The header and backdrop stay in place when the language changes. */
export function Providers({ children }: { children: ReactNode }) {
  const lang = useLang();

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <div lang={lang}>
      <a
        href="#main"
        className="fixed left-4 top-3 z-[60] -translate-y-20 rounded-lg bg-accent px-4 py-2 font-medium text-bg focus:translate-y-0"
      >
        {ui[lang].skip}
      </a>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </div>
  );
}
