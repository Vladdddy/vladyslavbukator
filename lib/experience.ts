/** Months are inclusive, written as [year, month]. `to: null` means ongoing. */
type Month = readonly [number, number];
export type Period = { from: Month; to: Month | null };

export type Entry = {
  id: string;
  kind: "work" | "education";
  org: string;
  title: string;
  dates: string[];
  periods: Period[];
  points: string[];
  project?: string;
};

export const entries: Entry[] = [
  {
    id: "newmann",
    kind: "work",
    org: "Newmann",
    title: "Founding Frontend & UX Engineer",
    dates: ["Oct 2025 – Nov 2026"],
    periods: [{ from: [2025, 10], to: [2026, 11] }],
    points: [
      "Designed and coded the frontend of the AI-powered dashboard using Next.js and Tailwind CSS.",
      "Designed and created the main website of Newmann.",
    ],
    project: "newmann",
  },
  {
    id: "cae",
    kind: "work",
    org: "CAE",
    title: "Web Development Intern",
    dates: ["Dec 2025 – May 2026", "Jun 2025 – Aug 2025"],
    periods: [
      { from: [2025, 6], to: [2025, 8] },
      { from: [2025, 12], to: [2026, 5] },
    ],
    points: [
      "Engineered a web application for managing and tracking tasks of flight simulators using React, Tailwind CSS, Express and SQL.",
      "Technicians create, update and delete tasks, assign them to specific simulators and track their shifts.",
      "Used internally by all technicians to maintain and manage the flight simulators.",
    ],
    project: "cae-management-app",
  },
  {
    id: "itsincom",
    kind: "education",
    org: "ITSINCOM",
    title: "Web Development",
    dates: ["Jan 2024 – Jun 2026"],
    periods: [{ from: [2024, 1], to: [2026, 6] }],
    points: ["Web development, backend, frontend, soft skills and digital security."],
  },
  {
    id: "itis",
    kind: "education",
    org: "ITIS Ponti",
    title: "IT High School",
    dates: ["Sep 2019 – Jun 2024"],
    periods: [{ from: [2019, 9], to: [2024, 6] }],
    points: [
      "Programming basics in Python, Java, C and HTML, plus algorithms, data structures and software development principles.",
    ],
  },
];

export const work = entries.filter((e) => e.kind === "work");
export const education = entries.filter((e) => e.kind === "education");

const START_YEAR = 2019;
const END_YEAR = 2027; // exclusive
const MONTHS = (END_YEAR - START_YEAR) * 12;

export const years = Array.from({ length: END_YEAR - START_YEAR }, (_, i) => START_YEAR + i);

/** Position of a period on the timeline, in percent. */
export function span({ from, to }: Period) {
  const start = (from[0] - START_YEAR) * 12 + from[1] - 1;
  const end = to ? (to[0] - START_YEAR) * 12 + to[1] : MONTHS;
  return { left: (start / MONTHS) * 100, width: ((end - start) / MONTHS) * 100 };
}
