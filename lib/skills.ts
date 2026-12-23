/**
 * Skills come from the existing portfolios and resume. Each group is one row of the grid.
 * A new skill also needs an icon in `components/skill-icon.tsx`.
 */
export const skillGroups = [
  { area: "Frontend", skills: ["React", "Next.js", "Tailwind CSS"] },
  { area: "Backend", skills: ["Express", "SQL"] },
  { area: "UX/UI Design", skills: ["Figma", "UX/UI design", "Wireframing"] },
] as const;

export type Skill = (typeof skillGroups)[number]["skills"][number];
