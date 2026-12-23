import { both } from "./i18n";

export const site = {
  name: "Vladyslav Bukator",
  role: "Frontend Developer & UI/UX Designer",
  email: "bukatorvladyslav@gmail.com",
  resume: "/Resume_Vladyslav_Bukator.pdf",
  links: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/vladyslav-bukator-992354337/",
    },
    { label: "GitHub", href: "https://github.com/Vladdddy" },
    { label: "Instagram", href: "https://www.instagram.com/vladyslav_bukator/" },
  ],
} as const;

export const description = both((t) =>
  t(
    "Vladyslav Bukator designs interfaces in Figma and builds them in React and Next.js. Based in Milan and open to work.",
    "Vladyslav Bukator progetta interfacce in Figma e le sviluppa in React e Next.js. Con base a Milano, disponibile per lavoro.",
  ),
);

/** Used for canonical links, the sitemap and share images. Set NEXT_PUBLIC_SITE_URL to use another domain. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://vladyslavbukator.vercel.app";

export const sections = ["work", "about", "experience", "contact"] as const;

export const facts = both(
  (t) =>
    [
      {
        id: "languages",
        label: t("Languages", "Lingue"),
        items: [
          t("Italian, native", "Italiano, madrelingua"),
          t("English, B2", "Inglese, B2"),
          t("Ukrainian, advanced", "Ucraino, avanzato"),
          t("Russian, advanced", "Russo, avanzato"),
        ],
      },
      {
        id: "certificates",
        label: t("Certificates", "Certificati"),
        items: [
          t("Cambridge Linguaskill, English B2", "Cambridge Linguaskill, inglese B2"),
          t("Boolean, basic web development", "Boolean, sviluppo web di base"),
        ],
      },
    ] as const,
);
