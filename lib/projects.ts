import { both, type Lang } from "./i18n";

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

export const projects = both((t): Project[] => [
  {
    slug: "newmann",
    name: "Newmann",
    discipline: "both",
    summary:
      t("Gmail-oriented dashboard that helps users manage email labels with AI, plus the main website around it. Designed from scratch and built in Next.js.", "Dashboard per Gmail che aiuta a gestire le etichette delle email con l’AI, più il sito principale. Progettata da zero e sviluppata in Next.js."),
    story: [
      t("I designed the full UX/UI of Newmann from scratch, from the first wireframes to production: the main website and the dashboard, which is the core product.", "Ho progettato da zero tutta la UX/UI di Newmann, dai primi wireframe alla produzione: il sito principale e la dashboard, che è il prodotto centrale."),
      t("I also built the frontend of both with Next.js and Tailwind CSS, so I owned each one from the first sketch to the code running in production.", "Ho sviluppato anche il frontend di entrambi con Next.js e Tailwind CSS, seguendoli dal primo schizzo fino al codice in produzione."),
      t("Newmann helps users manage their email labels with AI, which creates labels based on rules each user chooses. A confidentiality agreement keeps the project's internals out of this page.", "Newmann aiuta a gestire le etichette delle email con l’AI, che le crea in base alle regole scelte da ogni utente. Un accordo di riservatezza non mi permette di mostrare qui i dettagli interni del progetto."),
    ],
    format: t("Web app and website", "Web app e sito web"),
    timeline: t("2+ months", "Più di 2 mesi"),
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
          alt: t("Newmann dashboard with labels, automated drafts and active rules", "Dashboard di Newmann con etichette, bozze automatiche e regole attive"),
        },
        {
          label: t("Website", "Sito web"),
          src: "/work/newmann-website.webp",
          width: 1896,
          height: 925,
          alt: t("Newmann main website, with the Italian headline Rispondi alle email nella metà del tempo", "Sito principale di Newmann, con il titolo Rispondi alle email nella metà del tempo"),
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
            alt: t("Newmann sign-in and home screens on two phones", "Schermate di accesso e home di Newmann su due telefoni"),
            caption: t("Sign-in and website on mobile", "Accesso e sito su mobile"),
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
            alt: t("Newmann main website above the fold", "Prima schermata del sito principale di Newmann"),
            caption: t("Main website", "Sito principale"),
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
      t("Internal web app for flight simulator technicians to manage tasks, shifts and people, built during an internship at CAE.", "Web app interna con cui i tecnici dei simulatori di volo gestiscono task, turni e persone, sviluppata durante uno stage in CAE."),
    story: [
      t("A web application for managing and tracking flight simulator tasks, assigned to me during my internship at CAE.", "Una web app per gestire e monitorare i task dei simulatori di volo, assegnatami durante lo stage in CAE."),
      t("Technicians create, update and delete tasks, assign them to specific simulators and track their shifts. All technicians use it internally to maintain and manage the simulators.", "I tecnici creano, aggiornano ed eliminano i task, li assegnano a simulatori specifici e tengono traccia dei turni. Tutti i tecnici la usano internamente per la manutenzione e la gestione dei simulatori."),
    ],
    format: t("Internal web app", "Web app interna"),
    company: "CAE",
    tools: ["React", "Express", "Tailwind CSS", "SQL"],
    links: [],
    note: t("Internal tool, not publicly available", "Strumento interno, non accessibile al pubblico"),
    preview: {
      kind: "screen",
      shot: {
        src: "/work/cae-tasks.webp",
        width: 1917,
        height: 986,
        alt: t("CAE task dashboard with today's tasks, a task overview and an entry overview in three columns", "Dashboard dei task di CAE con i task di oggi, la panoramica dei task e la panoramica delle entry su tre colonne"),
      },
    },
    gallery: [],
  },
  {
    slug: "my-anime-list",
    name: "My Anime List",
    discipline: "design",
    summary:
      t("Mobile redesign that makes seasonal discovery, personal lists, statistics and preferences easier to navigate.", "Redesign mobile che rende più semplice esplorare gli anime di stagione, le liste personali, le statistiche e le preferenze."),
    story: [
      t("I redesigned My Anime List because the current app felt hard to use: finding what's airing this season, managing your lists and simply getting around took more effort than it should.", "Ho riprogettato My Anime List perché l’app attuale mi sembrava difficile da usare: trovare gli anime in onda in questa stagione, gestire le liste e anche solo orientarsi richiedeva più fatica del dovuto."),
      t("The goal was to bring more value to seasonal anime and give a clearer overview of the whole app. The interface is cleaner and the navigation simpler, so the most important content is always a tap away.", "L’obiettivo era valorizzare gli anime di stagione e dare una visione più chiara di tutta l’app. L’interfaccia è più pulita e la navigazione più semplice, così i contenuti più importanti sono sempre a un tocco di distanza."),
      t("This is a concept, not a page-by-page redesign. It covers the key screens and the visual system the rest of the app could be built on.", "È un concept, non un redesign pagina per pagina. Copre le schermate principali e il sistema visivo su cui si potrebbe costruire il resto dell’app."),
    ],
    format: t("Mobile app redesign", "Redesign di un’app mobile"),
    timeline: t("6 days", "6 giorni"),
    tools: ["Figma"],
    links: [],
    figma: { href: "/figma/MyAnimeList.fig", size: t("3.3 MB", "3,3 MB") },
    preview: {
      kind: "device",
      shot: {
        src: "/work/mal-mockup.webp",
        width: 2000,
        height: 1380,
        alt: t("My Anime List redesign: account and seasonal screens on two phones", "Redesign di My Anime List: schermate account e stagione su due telefoni"),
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
            alt: t("Seasonal screen before and after: the blue original beside the dark redesign", "Schermata della stagione prima e dopo: l’originale blu accanto al redesign scuro"),
            caption: t("Seasonal screen, before and after", "Schermata della stagione, prima e dopo"),
          },
        ],
      },
      {
        kind: "phones",
        shots: [
          phone("mal-list", t("My List screen with watching progress for each anime", "Schermata My List con l’avanzamento di ogni anime"), "My List", MAL),
          phone("mal-detail", t("Anime detail sheet for Sousou no Frieren", "Scheda di dettaglio dell’anime Sousou no Frieren"), t("Anime details", "Dettagli dell’anime"), MAL),
          phone("mal-edit", t("Edit screen for episode progress, status and score", "Schermata di modifica di episodi visti, stato e voto"), t("Edit progress", "Modifica avanzamento"), MAL),
          phone("mal-account", t("Account screen with statistics and preferences", "Schermata account con statistiche e preferenze"), "Account", MAL),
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
    summary: t("Mobile app to rank monthly niche memes and share them with friends.", "App mobile per classificare i meme di nicchia del mese e condividerli con gli amici."),
    story: [
      t("A mobile app to rank monthly niche memes and share them with friends.", "Un’app mobile per classificare i meme di nicchia del mese e condividerli con gli amici."),
      t("Friends meet in rooms. Each room has its own members and a calendar, so every month keeps its own set of memes.", "Gli amici si ritrovano nelle stanze. Ogni stanza ha i propri membri e un calendario, così ogni mese conserva i suoi meme."),
    ],
    format: t("Mobile app", "App mobile"),
    tools: ["Figma"],
    links: [],
    figma: { href: "/figma/Memendar.fig", size: t("5.7 MB", "5,7 MB") },
    preview: {
      kind: "phones",
      shots: [
        phone("mem-profile", t("Memendar profile screen", "Schermata profilo di Memendar"), undefined, [750, 1628]),
        phone("mem-room", t("Memendar room with a monthly calendar", "Stanza di Memendar con il calendario mensile"), undefined, [750, 1628]),
        phone("mem-members", t("Memendar room members", "Membri di una stanza di Memendar"), undefined, [750, 1628]),
      ],
    },
    gallery: [
      {
        kind: "phones",
        shots: [
          phone("mem-profile", t("Profile with streak, votes and favourite rooms", "Profilo con streak, voti e stanze preferite"), t("Profile", "Profilo"), [750, 1628]),
          phone("mem-room", t("Room with stats and a monthly calendar", "Stanza con statistiche e calendario mensile"), t("Room", "Stanza"), [750, 1628]),
          phone("mem-members", t("Member management for a room", "Gestione dei membri di una stanza"), t("Members", "Membri"), [750, 1628]),
          phone("mem-search", t("Search results for rooms", "Risultati di ricerca delle stanze"), t("Search", "Ricerca"), [750, 1628]),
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
]);

export type WorkCard = {
  slug: string;
  size: "full" | "wide" | "narrow";
} & Partial<Pick<Project, "summary" | "tools" | "preview" | "links">>;

/** What the home page shows, and in which group. Fields on a card replace the project's own. */
export const workGroups = both((t): { id: string; name: string; cards: WorkCard[] }[] => [
  {
    id: "coding",
    name: t("Coding", "Sviluppo"),
    cards: [
      {
        slug: "newmann",
        size: "wide",
        summary:
          t("Frontend of a Gmail-oriented dashboard that manages email labels with AI, plus its main website.", "Frontend di una dashboard per Gmail che gestisce le etichette delle email con l’AI, più il sito principale."),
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
          t("Full UX/UI of the dashboard and the main website, from the first wireframes to production.", "Tutta la UX/UI della dashboard e del sito principale, dai primi wireframe alla produzione."),
        tools: ["Figma"],
        links: [],
        preview: {
          kind: "device",
          shot: {
            src: "/work/newmann-mobile-mockup.webp",
            width: 2000,
            height: 1380,
            alt: t("Newmann sign-in and home screens on two phones", "Schermate di accesso e home di Newmann su due telefoni"),
          },
        },
      },
      { slug: "memendar", size: "wide" },
    ],
  },
]);

export const disciplineLabel = both((t): Record<Discipline, string> => ({
  design: "UI/UX Design",
  code: t("Frontend Development", "Sviluppo frontend"),
  both: t("Design + Development", "Design + Sviluppo"),
}));

export const getProject = (slug: string, lang: Lang) => projects[lang].find((p) => p.slug === slug);
