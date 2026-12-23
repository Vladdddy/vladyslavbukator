import { ViewTransition } from "react";
import { About } from "@/components/about";
import { Education, Experience } from "@/components/entries";
import { Hero } from "@/components/hero";
import { Skills } from "@/components/skills";
import { Timeline } from "@/components/timeline";
import { Work } from "@/components/work";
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

export default function Home() {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        <Hero />
        <Work />
        <About />
        <div id="experience">
          <Experience />
          <Education />
          <Timeline />
        </div>
        <Skills />
      </div>
    </ViewTransition>
  );
}
