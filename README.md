# Vladyslav Bukator, portfolio

Next.js (App Router), React, TypeScript, Tailwind CSS, Motion, Lucide. Every page is static.

```bash
npm install
npm run dev
```

The site address, `https://vladyslavbukator.vercel.app`, is set in `lib/site.ts`. Canonical links, the sitemap and share images use it. Set `NEXT_PUBLIC_SITE_URL` to use another domain.

## Where things live

| To change | Edit |
| --- | --- |
| Buttons, headings, menu, hero and contact text | `lib/ui.ts` |
| Name, email, links, languages, certificates | `lib/site.ts` |
| Projects and case studies | `projects` in `lib/projects.ts` |
| Which projects the home page shows, and in which group | `workGroups` in `lib/projects.ts` |
| Jobs and education (also draws the timeline) | `lib/experience.ts` |
| Skills | `lib/skills.ts` |
| Colours, type, transitions | `app/globals.css` |
| Resume | `public/Resume_Vladyslav_Bukator.pdf` |

## Languages

English is at `/` and Italian at `/it`. Both versions of a text sit side by side as `t("English", "Italiano")`, so change them together. The helpers are in `lib/i18n.ts`.

## Images

Files in `public/work` come from the two earlier portfolios and from frames in the `.fig` files in `public/figma`.

## Publishing

Every push to `main` updates https://vladyslavbukator.vercel.app. Pushes to other branches get their own preview link on Vercel.
