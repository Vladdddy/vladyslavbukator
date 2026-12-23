"use client";

import { Button } from "@/components/button";
import { useLang } from "@/components/language";
import { localize } from "@/lib/i18n";
import { ui } from "@/lib/ui";

export default function NotFound() {
  const lang = useLang();
  const t = ui[lang];
  return (
    <section className="shell flex min-h-[70vh] flex-col items-start justify-center pt-16">
      <h1 className="section-title">{t.notFound.title}</h1>
      <p className="mb-7 mt-3 text-ink-2">{t.notFound.text}</p>
      <Button href={localize("/#work", lang)} variant="primary">
        {t.viewProjects}
      </Button>
    </section>
  );
}
