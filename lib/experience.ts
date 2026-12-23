import { both, type Lang } from "./i18n";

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

const entries = both((t): Entry[] => [
  {
    id: "newmann",
    kind: "work",
    org: "Newmann",
    title: "Founding Frontend & UX Engineer",
    dates: [t("Oct 2025 – Nov 2026", "Ott 2025 – Nov 2026")],
    periods: [{ from: [2025, 10], to: [2026, 11] }],
    points: [
      t("Designed and coded the frontend of the AI-powered dashboard using Next.js and Tailwind CSS.", "Design e sviluppo del frontend della dashboard basata su AI con Next.js e Tailwind CSS."),
      t("Designed and created the main website of Newmann.", "Design e realizzazione del sito principale di Newmann."),
    ],
    project: "newmann",
  },
  {
    id: "cae",
    kind: "work",
    org: "CAE",
    title: t("Web Development Intern", "Stage in Web Development"),
    dates: [t("Dec 2025 – May 2026", "Dic 2025 – Mag 2026"), t("Jun 2025 – Aug 2025", "Giu 2025 – Ago 2025")],
    periods: [
      { from: [2025, 6], to: [2025, 8] },
      { from: [2025, 12], to: [2026, 5] },
    ],
    points: [
      t("Engineered a web application for managing and tracking tasks of flight simulators using React, Tailwind CSS, Express and SQL.", "Sviluppo di una web app per gestire e monitorare i task dei simulatori di volo con React, Tailwind CSS, Express e SQL."),
      t("Technicians create, update and delete tasks, assign them to specific simulators and track their shifts.", "I tecnici creano, aggiornano ed eliminano i task, li assegnano a simulatori specifici e tengono traccia dei turni."),
      t("Used internally by all technicians to maintain and manage the flight simulators.", "Usata internamente da tutti i tecnici per la manutenzione e la gestione dei simulatori di volo."),
    ],
    project: "cae-management-app",
  },
  {
    id: "itsincom",
    kind: "education",
    org: "ITSINCOM",
    title: t("Web Development", "Sviluppo web"),
    dates: [t("Jan 2024 – Jun 2026", "Gen 2024 – Giu 2026")],
    periods: [{ from: [2024, 1], to: [2026, 6] }],
    points: [t("Web development, backend, frontend, soft skills and digital security.", "Sviluppo web, backend, frontend, soft skill e sicurezza digitale.")],
  },
  {
    id: "itis",
    kind: "education",
    org: "ITIS Ponti",
    title: t("IT High School", "Istituto tecnico, informatica"),
    dates: [t("Sep 2019 – Jun 2024", "Set 2019 – Giu 2024")],
    periods: [{ from: [2019, 9], to: [2024, 6] }],
    points: [
      t("Programming basics in Python, Java, C and HTML, plus algorithms, data structures and software development principles.", "Basi di programmazione in Python, Java, C e HTML, più algoritmi, strutture dati e principi di sviluppo software."),
    ],
  },
]);

export const entriesOf = (kind: Entry["kind"], lang: Lang) => entries[lang].filter((e) => e.kind === kind);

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
