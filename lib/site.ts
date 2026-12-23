export const site = {
  name: "Vladyslav Bukator",
  role: "Frontend Developer & UI/UX Designer",
  description:
    "Vladyslav Bukator designs interfaces in Figma and builds them in React and Next.js. Based in Milan and open to work.",
  email: "bukatorvladyslav@gmail.com",
  location: "Milan, Italy",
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

/** Used for canonical links, the sitemap and share images. Set NEXT_PUBLIC_SITE_URL to use another domain. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://vladyslavbukator.vercel.app";

export const nav = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;

export const facts = [
  { label: "Languages", items: ["Italian, native", "English, B2", "Ukrainian, advanced", "Russian, advanced"] },
  { label: "Certificates", items: ["Cambridge Linguaskill, English B2", "Boolean, basic web development"] },
] as const;
