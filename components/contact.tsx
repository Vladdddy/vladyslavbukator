"use client";

import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { ui } from "@/lib/ui";
import { Button, buttonBase, buttonStyles } from "./button";
import { useLang } from "./language";
import { Reveal } from "./reveal";

export function Contact() {
  const t = ui[useLang()].contact;
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  return (
    <footer id="contact" className="shell pb-6 pt-[clamp(3.25rem,5vw,5.5rem)]">
      <div
        data-lit
        className="glass group/cta overflow-hidden rounded-[28px] px-5 py-16 text-center sm:px-12 lg:rounded-[44px] lg:py-20"
      >
        {/* Light coming up from below, stronger while the pointer is on the panel. */}
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(75%_70%_at_50%_118%,rgb(169_193_255/0.75),rgb(86_133_255/0.42)_38%,transparent)] opacity-70 transition-opacity duration-700 group-hover/cta:opacity-100"
        />
        <Reveal className="relative flex flex-col items-center">
          <h2 className="silver max-w-[13ch] pb-[0.14em] text-[clamp(2.75rem,1rem+7vw,8rem)] font-light leading-[1] tracking-[-0.055em]">
            {t.title}
          </h2>
          <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-ink/85 lg:text-xl lg:leading-relaxed">
            {t.text}
          </p>
          <div className="mt-10 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row lg:mt-12">
            <Button href={`mailto:${site.email}`} variant="primary" className="min-h-14 sm:px-9 sm:text-base">
              {t.email}
              <ArrowUpRight
                className="size-4.5 transition-transform duration-300 ease-out-soft group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
                aria-hidden
              />
            </Button>
            <button
              type="button"
              data-lit
              onClick={() => navigator.clipboard.writeText(site.email).then(() => setCopied(true), () => {})}
              className={`${buttonBase} ${buttonStyles.secondary} glass-dark min-h-14 sm:text-base`}
            >
              {site.email}
              {copied ? <Check className="size-4.5 text-accent-soft" aria-hidden /> : <Copy className="size-4.5" aria-hidden />}
              <span className="sr-only" aria-live="polite">
                {copied ? t.copied : t.copy}
              </span>
            </button>
          </div>
        </Reveal>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 pt-6 text-[15px] text-ink-2">
        <p className="pl-2">© 2026 {site.name}</p>
        <ul data-lit className="glass glass-dark flex flex-wrap gap-x-6 rounded-[28px] px-5">
          {site.links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="group/link inline-flex min-h-11 items-center gap-1 text-white transition-opacity duration-300 hover:opacity-80"
              >
                {l.label}
                <ArrowUpRight
                  className="size-4 transition-transform duration-300 ease-out-soft group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                  aria-hidden
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
