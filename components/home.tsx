import { ViewTransition } from "react";
import { About } from "./about";
import { Education, Experience } from "./entries";
import { Hero } from "./hero";
import { Skills } from "./skills";
import { Timeline } from "./timeline";
import { Work } from "./work";
import type { Lang } from "@/lib/i18n";
import { site, siteUrl } from "@/lib/site";

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  url: siteUrl,
  image: `${siteUrl}/work/vladyslav-bukator.webp`,
  email: `mailto:${site.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Milan", addressCountry: "IT" },
  sameAs: site.links.map((l) => l.href),
};

export function Home({ lang }: { lang: Lang }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        <Hero lang={lang} />
        <Work lang={lang} />
        <About lang={lang} />
        <div id="experience">
          <Experience lang={lang} />
          <Education lang={lang} />
          <Timeline lang={lang} />
        </div>
        <Skills lang={lang} />
      </div>
    </ViewTransition>
  );
}
