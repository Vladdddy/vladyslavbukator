import { both } from "./i18n";

/** Interface text. Projects, jobs and skills have their own files. */
export const ui = both((t) => ({
  skip: t("Skip to content", "Vai al contenuto"),
  viewProjects: t("View Projects", "Vedi i progetti"),
  resume: t("Download Resume", "Scarica il CV"),
  nav: {
    work: t("Work", "Progetti"),
    about: t("About", "Chi sono"),
    experience: t("Experience", "Esperienza"),
    contact: t("Contact", "Contatti"),
  },
  mainNav: t("Main", "Principale"),
  menu: t("Menu", "Menu"),
  close: t("Close", "Chiudi"),
  switchLanguage: t("switch to Italian", "passa all’inglese"),
  caseStudies: t("Case studies", "Case study"),
  hero: {
    status: t("Open to work in Milan, Italy", "Disponibile per lavoro a Milano"),
    intro: t(
      "I design digital products in Figma and build them in React and Next.js, from the first wireframe to production.",
      "Progetto prodotti digitali in Figma e li sviluppo in React e Next.js, dal primo wireframe alla produzione.",
    ),
  },
  work: {
    title: t("Selected work", "Progetti scelti"),
    notPublic: t("Not public", "Non pubblico"),
    newmannShown: t("Newmann product shown", "Prodotto Newmann mostrato"),
  },
  about: {
    title: t("UX/UI designer with a frontend developer’s toolkit", "UX/UI designer con gli strumenti di un frontend developer"),
    text: t(
      "I take products from first wireframe to production: the interface in Figma, the frontend in React and Next.js. I did both as Founding Frontend & UX Engineer at Newmann.",
      "Porto i prodotti dal primo wireframe alla produzione: l’interfaccia in Figma, il frontend in React e Next.js. In Newmann ho fatto entrambe le cose come Founding Frontend & UX Engineer.",
    ),
    portrait: t("Portrait of Vladyslav Bukator", "Ritratto di Vladyslav Bukator"),
  },
  experience: {
    title: t("Experience", "Esperienza"),
    education: t("Education", "Formazione"),
    timeline: t("Timeline", "Cronologia"),
    work: t("Work", "Lavoro"),
    years: t("Years", "Anni"),
    seeProject: t("See the project", "Vedi il progetto"),
    and: t("and", "e"),
  },
  skills: t("Skills & tools", "Competenze e strumenti"),
  contact: {
    title: t("Hiring for frontend or UX/UI?", "Cerchi un profilo frontend o UX/UI?"),
    text: t("Let’s talk about your next project.", "Parliamo del tuo prossimo progetto."),
    email: t("Email me", "Scrivimi"),
    copy: t("Copy", "Copia"),
    copied: t("Copied", "Copiato"),
  },
  project: {
    back: t("All work", "Tutti i progetti"),
    type: t("Type", "Tipo"),
    company: t("Company", "Azienda"),
    duration: t("Timeline", "Durata"),
    tools: t("Tools", "Strumenti"),
    figma: t("Figma file", "File Figma"),
    style: t("Colour and type", "Colori e caratteri"),
    fonts: t("Set in", "Caratteri:"),
    next: t("Next project", "Prossimo progetto"),
  },
  notFound: {
    title: t("This page doesn’t exist", "Questa pagina non esiste"),
    text: t(
      "The link may be old, or the address may have a typo.",
      "Il link potrebbe essere vecchio, oppure c’è un errore nell’indirizzo.",
    ),
  },
}));
