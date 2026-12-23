export const langs = ["en", "it"] as const;
export type Lang = (typeof langs)[number];

type Pick = (en: string, it: string) => string;

/** Builds content once per language, so both versions of a text sit side by side: t("English", "Italiano"). */
export function both<T>(build: (t: Pick) => T): Record<Lang, T> {
  return { en: build((en) => en), it: build((_, it) => it) };
}

/** English lives at the root, Italian under /it. */
export const langOf = (path: string): Lang => (/^\/it(?=\/|$)/.test(path) ? "it" : "en");

/** The same page or section in another language. Takes a path in either one. */
export function localize(path: string, lang: Lang) {
  const base = path.replace(/^\/it(?=[/#]|$)/, "") || "/";
  if (lang === "en") return base.startsWith("#") ? `/${base}` : base;
  return `/it${base.replace(/^\/(?=#|$)/, "")}`;
}

/** Tells search engines about both versions of a page. */
export const alternates = (path: string, lang: Lang) => ({
  canonical: localize(path, lang),
  languages: { en: localize(path, "en"), it: localize(path, "it"), "x-default": localize(path, "en") },
});
