"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { scrollIfCurrent } from "@/lib/anchor";
import { localize } from "@/lib/i18n";
import { projects } from "@/lib/projects";
import { sections, site } from "@/lib/site";
import { ui } from "@/lib/ui";
import { Button } from "./button";
import { LanguageSwitch, useLang } from "./language";
import { ease } from "./reveal";

function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    if (!enabled) return;
    const seen = new Set<string>();
    const observer = new IntersectionObserver(
      (list) => {
        for (const e of list) {
          if (e.isIntersecting) seen.add(e.target.id);
          else seen.delete(e.target.id);
        }
        setActive(sections.findLast((id) => seen.has(id)) ?? null);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    for (const id of sections) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [enabled]);
  return enabled ? active : null;
}

/** While the menu covers the page, the page can't scroll or take focus. */
function lockPage(locked: boolean) {
  document.body.style.overflow = locked ? "hidden" : "";
  for (const el of document.querySelectorAll<HTMLElement>("#main, #contact, a[href='#main']")) el.inert = locked;
}

export function Nav() {
  const lang = useLang();
  const t = ui[lang];
  const path = localize(usePathname(), "en");
  const nav = sections.map((id) => ({ id, label: t.nav[id], href: localize(`/#${id}`, lang) }));
  const home = localize("/", lang);
  const active = useActiveSection(path === "/") ?? (path.startsWith("/work/") ? "work" : null);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    lockPage(true);
    window.addEventListener("keydown", onKey);
    return () => {
      lockPage(false);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // The page has to be scrollable again before the link scrolls it.
  const follow = (event: MouseEvent, href: string) => {
    lockPage(false);
    setOpen(false);
    scrollIfCurrent(event, href);
  };

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 before:absolute before:inset-x-0 before:top-0 before:h-28 before:bg-gradient-to-b before:from-bg before:via-bg/60 before:to-transparent"
    >
      <div className="enter-nav shell relative z-10 grid h-20 grid-cols-[1fr_auto_1fr] items-center gap-x-3 *:pointer-events-auto">
        <Link
          href={home}
          aria-label="VB, Vladyslav Bukator, home"
          onClick={(e) => follow(e, home)}
          className="-m-2 w-fit rounded-lg p-2 text-[1.75rem] font-extrabold leading-none tracking-[-0.06em]"
        >
          VB
        </Link>

        <nav
          aria-label={t.mainNav}
          data-lit
          inert={open}
          className={`glass glass-dark hidden rounded-full p-1 transition-opacity duration-300 md:flex ${open ? "opacity-0" : ""}`}
        >
          {nav.map((n) => (
            <Link
              key={n.id}
              href={n.href}
              onClick={(e) => scrollIfCurrent(e, n.href)}
              aria-current={active === n.id ? "true" : undefined}
              className={`relative flex min-h-10 items-center rounded-full px-3.5 text-[15px] transition-colors duration-300 lg:px-5 ${
                active === n.id ? "text-ink" : "text-ink-2 hover:text-ink"
              }`}
            >
              {active === n.id && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-0 rounded-full bg-white/[0.1]"
                  transition={{ type: "spring", stiffness: 380, damping: 34 }}
                />
              )}
              <span className="relative">{n.label}</span>
            </Link>
          ))}
        </nav>

        <div className="col-start-3 flex gap-2 justify-self-end">
          <LanguageSwitch onSwitch={follow} />
          <button
            ref={toggle}
            type="button"
            data-lit
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen((o) => !o)}
            className={`group/menu flex h-12 items-center gap-3 rounded-full pl-5 pr-1.5 text-[15px] font-medium transition-colors duration-300 ${
              open ? "bg-ink text-bg" : "glass glass-dark"
            }`}
          >
            {open ? t.close : t.menu}
            <span className="relative flex size-9 items-center justify-center rounded-full bg-accent" aria-hidden>
              {[open ? "rotate-45" : "-translate-y-[3px]", open ? "-rotate-45" : "translate-y-[3px]"].map((bar) => (
                <span
                  key={bar}
                  className={`absolute h-[1.5px] w-3.5 rounded-full bg-white transition-transform duration-400 ease-out-soft ${bar}`}
                />
              ))}
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu"
            data-menu
            className="pointer-events-auto fixed inset-0 overflow-y-auto overscroll-contain bg-bg bg-[radial-gradient(90%_110%_at_100%_0%,#1b2f7d,#0e1a48_38%,transparent_78%)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease }}
          >
            <div className="shell grid min-h-full content-center gap-x-[9vw] gap-y-10 pb-12 pt-28 lg:grid-cols-[auto_minmax(0,34rem)] lg:items-center lg:justify-center">
              <nav aria-label={t.menu}>
                <ul className="lg:space-y-2">
                  {nav.map((n, i) => (
                    <motion.li
                      key={n.id}
                      initial={{ opacity: 0, y: 28 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, ease, delay: 0.06 + i * 0.05 }}
                    >
                      <Link
                        href={n.href}
                        onClick={(e) => follow(e, n.href)}
                        className="block w-fit py-1.5 text-[clamp(3.25rem,17vw,6rem)] lg:text-[clamp(2.75rem,1.6rem+4.4vw,6rem)] font-medium leading-[1.05] tracking-[-0.05em] text-[#8f9dc4] transition-colors duration-300 hover:text-white focus-visible:text-white"
                      >
                        {n.label}
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease, delay: 0.2 }}
              >
                <h2 className="text-[15px] text-ink-2">{t.caseStudies}</h2>
                <ol className="mt-4 space-y-2.5">
                  {projects[lang].map((p, i) => (
                    <li key={p.slug}>
                      <Link
                        href={localize(`/work/${p.slug}`, lang)}
                        onClick={(e) => follow(e, localize(`/work/${p.slug}`, lang))}
                        className="group/case flex items-center gap-4 rounded-[20px] border border-line bg-white/[0.05] px-5 py-4 sm:gap-6 sm:px-6 transition-colors duration-300 hover:border-line-2 hover:bg-white/[0.1]"
                      >
                        <span
                          className="w-11 shrink-0 text-2xl font-light tabular-nums tracking-[-0.03em] text-[#8f9dc4] transition-colors duration-300 group-hover/case:text-ink"
                          aria-hidden
                        >
                          {String(i + 1).padStart(2, "0")}.
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-medium">{p.name}</span>
                          <span className="block text-sm text-ink-2">{p.format}</span>
                        </span>
                        <ArrowUpRight
                          className="size-5 shrink-0 text-ink-2 transition-[translate,color] duration-300 ease-out-soft group-hover/case:-translate-y-0.5 group-hover/case:translate-x-0.5 group-hover/case:text-ink"
                          aria-hidden
                        />
                      </Link>
                    </li>
                  ))}
                </ol>
                <div className="mt-7 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-t border-line-2 pt-6">
                  <ul className="flex gap-x-5 text-[15px] text-ink-2">
                    {[...site.links, { label: "Email", href: `mailto:${site.email}` }].map((l) => (
                      <li key={l.label}>
                        <a
                          href={l.href}
                          {...(l.href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
                          className="inline-flex min-h-11 items-center transition-colors duration-300 hover:text-ink"
                        >
                          {l.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                  <Button href={site.resume} download>
                    {t.resume}
                  </Button>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
