import type { MetadataRoute } from "next";
import { langs, localize } from "@/lib/i18n";
import { projects } from "@/lib/projects";
import { siteUrl } from "@/lib/site";

const absolute = (path: string) => siteUrl + (path === "/" ? "" : path);

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...projects.en.map((p) => `/work/${p.slug}`)].flatMap((path) =>
    langs.map((lang) => ({
      url: absolute(localize(path, lang)),
      priority: path === "/" ? 1 : 0.7,
      alternates: { languages: Object.fromEntries(langs.map((l) => [l, absolute(localize(path, l))])) },
    })),
  );
}
