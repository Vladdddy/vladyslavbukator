export type Discipline = "design" | "code" | "both";

export type Shot = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
  /** Cut-out mockups need air around them. */
  inset?: boolean;
};

export type Preview =
  | { kind: "switch"; shots: (Shot & { label: string })[] }
  | { kind: "phones"; shots: [Shot, Shot, Shot] }
  | { kind: "device"; shot: Shot }
  | { kind: "screen"; shot: Shot };

export type Block =
  | { kind: "wide"; shots: Shot[] }
  | { kind: "phones"; shots: Shot[] };

export type Project = {
  slug: string;
  name: string;
  discipline: Discipline;
  /** One or two sentences, shown on the card. */
  summary: string;
  /** Case study text. */
  story: string[];
  format: string;
  timeline?: string;
  company?: string;
  tools: string[];
  links: { label: string; href: string }[];
  figma?: { href: string; size: string };
  /** Shown when there is nothing public to link to. */
  note?: string;
  preview: Preview;
  gallery: Block[];
  /** Colour variables and type families read from the design file. */
  palette?: { name: string; hex: string }[];
  fonts?: string[];
};

const phone = (src: string, alt: string, caption?: string, size: [number, number] = [750, 1624]): Shot => ({
  src: `/work/${src}.webp`,
  width: size[0],
  height: size[1],
  alt,
  caption,
});

const MAL: [number, number] = [390, 847];

export const projects: Project[] = [
  {
    slug: "newmann",
    name: "Newmann",
    discipline: "both",
    summary:
      "Gmail-oriented dashboard that helps users manage email labels with AI, plus the main website around it. Designed from scratch and built in Next.js.",
    story: [
      "I designed the full UX/UI of Newmann from scratch, from the first wireframes to production: the main website and the dashboard, which is the core product.",
      "I also built the frontend of both with Next.js and Tailwind CSS, so I owned each one from the first sketch to the code running in production.",
      "Newmann helps users manage their email labels with AI, which creates labels based on rules each user chooses. A confidentiality agreement keeps the project's internals out of this page.",
    ],
    format: "Web app and website",
    timeline: "2+ months",
    company: "Newmann",
    tools: ["Next.js", "Tailwind CSS", "Figma"],
    links: [
      { label: "newmann.ai", href: "https://newmann.ai/" },
    ],
    preview: {
      kind: "switch",
      shots: [
        {
          label: "Dashboard",
          src: "/work/newmann-dashboard.webp",
          width: 1918,
          height: 981,
          alt: "Newmann dashboard with labels, automated drafts and active rules",
        },
        {
          label: "Website",
          src: "/work/newmann-website.webp",
          width: 1896,
          height: 925,
          alt: "Newmann main website, with the Italian headline Rispondi alle email nella metà del tempo",
        },
      ],
    },
    gallery: [
      {
        kind: "wide",
        shots: [
          {
            src: "/work/newmann-mobile-mockup.webp",
            width: 2000,
            height: 1380,
            alt: "Newmann sign-in and home screens on two phones",
            caption: "Sign-in and website on mobile",
            inset: true,
          },
        ],
      },
      {
        kind: "wide",
        shots: [
          {
            src: "/work/newmann-website.webp",
            width: 1896,
            height: 925,
            alt: "Newmann main website above the fold",
            caption: "Main website",
          },
        ],
      },
    ],
  },
  {
    slug: "cae-management-app",
    name: "CAE Management App",
    discipline: "code",
    summary:
      "Internal web app for flight simulator technicians to manage tasks, shifts and people, built during an internship at CAE.",
    story: [
      "A web application for managing and tracking flight simulator tasks, assigned to me during my internship at CAE.",
      "Technicians create, update and delete tasks, assign them to specific simulators and track their shifts. All technicians use it internally to maintain and manage the simulators.",
    ],
    format: "Internal web app",
    company: "CAE",
    tools: ["React", "Express", "Tailwind CSS", "SQL"],
    links: [],
    note: "Internal tool, not publicly available",
    preview: {
      kind: "screen",
      shot: {
        src: "/work/cae-tasks.webp",
        width: 1917,
        height: 986,
        alt: "CAE task dashboard with today's tasks, a task overview and an entry overview in three columns",
      },
    },
    gallery: [],
  },
  {
    slug: "my-anime-list",
    name: "My Anime List",
    discipline: "design",
    summary:
      "Mobile redesign that makes seasonal discovery, personal lists, statistics and preferences easier to navigate.",
    story: [
      "I redesigned My Anime List because the current app felt hard to use: finding what's airing this season, managing your lists and simply getting around took more effort than it should.",
      "The goal was to bring more value to seasonal anime and give a clearer overview of the whole app. The interface is cleaner and the navigation simpler, so the most important content is always a tap away.",
      "This is a concept, not a page-by-page redesign. It covers the key screens and the visual system the rest of the app could be built on.",
    ],
    format: "Mobile app redesign",
    timeline: "6 days",
    tools: ["Figma"],
    links: [],
    figma: { href: "/figma/MyAnimeList.fig", size: "3.3 MB" },
    preview: {
      kind: "device",
      shot: {
        src: "/work/mal-mockup.webp",
        width: 2000,
        height: 1380,
        alt: "My Anime List redesign: account and seasonal screens on two phones",
      },
    },
    gallery: [
      {
        kind: "wide",
        shots: [
          {
            src: "/work/mal-before-after.webp",
            width: 1351,
            height: 1164,
            alt: "Seasonal screen before and after: the blue original beside the dark redesign",
            caption: "Seasonal screen, before and after",
          },
        ],
      },
      {
        kind: "phones",
        shots: [
          phone("mal-list", "My List screen with watching progress for each anime", "My List", MAL),
          phone("mal-detail", "Anime detail sheet for Sousou no Frieren", "Anime details", MAL),
          phone("mal-edit", "Edit screen for episode progress, status and score", "Edit progress", MAL),
          phone("mal-account", "Account screen with statistics and preferences", "Account", MAL),
        ],
      },
    ],
    palette: [
      { name: "bg", hex: "#1a1a1a" },
      { name: "cont-bg", hex: "#242424" },
      { name: "text", hex: "#e5e5e5" },
      { name: "primary", hex: "#1044b2" },
      { name: "green", hex: "#28cd12" },
      { name: "yellow", hex: "#ffd562" },
    ],
    fonts: ["Inter"],
  },
  {
    slug: "memendar",
    name: "Memendar",
    discipline: "design",
    summary: "Mobile app to rank monthly niche memes and share them with friends.",
    story: [
      "A mobile app to rank monthly niche memes and share them with friends.",
      "Friends meet in rooms. Each room has its own members and a calendar, so every month keeps its own set of memes.",
    ],
    format: "Mobile app",
    tools: ["Figma"],
    links: [],
    figma: { href: "/figma/Memendar.fig", size: "5.7 MB" },
    preview: {
      kind: "phones",
      shots: [
        phone("mem-profile", "Memendar profile screen", undefined, [750, 1628]),
        phone("mem-room", "Memendar room with a monthly calendar", undefined, [750, 1628]),
        phone("mem-members", "Memendar room members", undefined, [750, 1628]),
      ],
    },
    gallery: [
      {
        kind: "phones",
        shots: [
          phone("mem-profile", "Profile with streak, votes and favourite rooms", "Profile", [750, 1628]),
          phone("mem-room", "Room with stats and a monthly calendar", "Room", [750, 1628]),
          phone("mem-members", "Member management for a room", "Members", [750, 1628]),
          phone("mem-search", "Search results for rooms", "Search", [750, 1628]),
        ],
      },
    ],
    palette: [
      { name: "background", hex: "#1c1c1c" },
      { name: "bento-bg", hex: "#2e2e2e" },
      { name: "text", hex: "#f8f9fb" },
      { name: "blue", hex: "#0faeed" },
      { name: "purple", hex: "#c49cff" },
      { name: "red", hex: "#ff6b6b" },
    ],
    fonts: ["Poppins", "Inter"],
  },
];

export type WorkCard = {
  slug: string;
  size: "full" | "wide" | "narrow";
} & Partial<Pick<Project, "summary" | "tools" | "preview" | "links">>;

/** What the home page shows, and in which group. Fields on a card replace the project's own. */
export const workGroups: { id: string; name: string; cards: WorkCard[] }[] = [
  {
    id: "coding",
    name: "Coding",
    cards: [
      {
        slug: "newmann",
        size: "wide",
        summary:
          "Frontend of a Gmail-oriented dashboard that manages email labels with AI, plus its main website.",
        tools: ["Next.js", "Tailwind CSS"],
      },
      { slug: "cae-management-app", size: "narrow" },
    ],
  },
  {
    id: "design",
    name: "UX/UI Design",
    cards: [
      { slug: "my-anime-list", size: "full" },
      {
        slug: "newmann",
        size: "narrow",
        summary:
          "Full UX/UI of the dashboard and the main website, from the first wireframes to production.",
        tools: ["Figma"],
        links: [],
        preview: {
          kind: "device",
          shot: {
            src: "/work/newmann-mobile-mockup.webp",
            width: 2000,
            height: 1380,
            alt: "Newmann sign-in and home screens on two phones",
          },
        },
      },
      { slug: "memendar", size: "wide" },
    ],
  },
];

export const disciplineLabel: Record<Discipline, string> = {
  design: "UI/UX Design",
  code: "Frontend Development",
  both: "Design + Development",
};

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
