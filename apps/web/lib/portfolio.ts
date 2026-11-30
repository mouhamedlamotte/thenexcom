/**
 * Contenu du portfolio de Mouhamed Lamotte, servi sur /@mouhamedlamotte (page : app/mouhamed-lamotte).
 * Données reprises de l'ancien portfolio (github.com/mouhamedlamotte/portfolio), réécrites au tutoiement court.
 */

const IMG = "/img/portfolio";

export const portfolio = {
  /** Adresse publique du portfolio (réécrite vers app/mouhamed-lamotte dans next.config.ts). */
  chemin: "/@mouhamedlamotte",
  nom: "Mouhamed Lamotte",
  pseudo: "undefined.dev",
  email: "mouhamedlamotte.dev@gmail.com",
  /** Le CV en PDF (public/cv) : remplacer le fichier pour le mettre à jour. */
  cv: "/cv/CV-Mouhameth-Lamotte.pdf",
  reseaux: [
    { nom: "E-mail", label: "mouhamedlamotte.dev@gmail.com", href: "mailto:mouhamedlamotte.dev@gmail.com" },
    { nom: "GitHub", label: "mouhamedlamotte", href: "https://github.com/mouhamedlamotte" },
    { nom: "LinkedIn", label: "Mouhamed Lamotte", href: "https://www.linkedin.com/in/mouhamed-baba-lamotte-876291252/" },
    { nom: "X", label: "@undefinedxdev", href: "https://x.com/undefinedxdev" },
    { nom: "Instagram", label: "undefined.dev_", href: "https://instagram.com/undefined.dev_" },
  ],
} as const;

/** Les sections, dans l'ordre : le menu et l'île s'en servent. */
export const sectionsPortfolio = [
  { id: "accueil", titre: "Accueil", court: "Accueil" },
  { id: "ia", titre: "IA et data", court: "IA" },
  { id: "projets", titre: "Projets", court: "Projets" },
  { id: "autres", titre: "Autres projets", court: "Le reste" },
  { id: "stack", titre: "Stack", court: "Stack" },
  { id: "parcours", titre: "Parcours", court: "Parcours" },
  { id: "contact", titre: "Contact", court: "Contact" },
] as const;

export type Lien = { texte: string; href: string };
/** « Et tout le reste » : les cases du bento, dans l'ordre. `largeur` = colonnes sur 12, `encre` pour les fonds clairs. */
export type AutreProjet = {
  nom: string;
  meta: string;
  quoi: string;
  image: string;
  largeur: number;
  fond: string;
  accent: string;
  encre?: string;
  liens: Lien[];
};

export const autresProjets: AutreProjet[] = [
  {
    nom: "ODC Inside",
    meta: "Annuaire",
    quoi: "Les alumni de Sonatel Academy et le tirage au sort des apprenants.",
    image: `${IMG}/projets/odc-inside.webp`,
    largeur: 7,
    fond: "#fff3e0",
    accent: "#8a4b00",
    encre: "#2a1c08",
    liens: [{ texte: "Code", href: "https://github.com/mouhamedlamotte/odc-dev-data" }],
  },
  {
    nom: "MySubito",
    meta: "Mobile",
    quoi: "Réserver une voiture, en React Native.",
    image: `${IMG}/projets/subitoapp.webp`,
    largeur: 5,
    fond: "#f8dbe2",
    accent: "#9c1f45",
    encre: "#2a1218",
    liens: [{ texte: "Code", href: "https://github.com/mouhamedlamotte/mysubito/" }],
  },
  {
    nom: "Subito business",
    meta: "Tableau de bord",
    quoi: "Les réservations des entreprises.",
    image: `${IMG}/projets/mysubitob.webp`,
    largeur: 4,
    fond: "#1c1c1f",
    accent: "#34d399",
    liens: [],
  },
  {
    nom: "Biblioloan",
    meta: "Bibliothèque",
    quoi: "Suivre les prêts. Flask, Next.js.",
    image: `${IMG}/projets/biblio.webp`,
    largeur: 4,
    fond: "#0f2f28",
    accent: "#5ee6a8",
    liens: [{ texte: "Code", href: "https://github.com/mouhamedlamotte/biblio" }],
  },
  {
    nom: "Aora",
    meta: "Vidéo",
    quoi: "Partager des vidéos sur mobile. React Native, Appwrite.",
    image: `${IMG}/projets/aora.webp`,
    largeur: 4,
    fond: "#efeeea",
    accent: "#8a5a00",
    encre: "#16161c",
    liens: [{ texte: "Code", href: "https://github.com/mouhamedlamotte/aora" }],
  },
];

/** Les projets sans case : une ligne sous le bento. */
export const encoreProjets = [
  { nom: "Moteur d'indexation", quoi: "Elasticsearch, Kibana", href: "https://github.com/mouhamedlamotte/search_engine" },
  { nom: "Gestion de fichiers", quoi: "JSON, YAML, XLSX, CSV", href: "https://github.com/mouhamedlamotte/gestion_fichier" },
];

export const stack = [
  { titre: "IA", outils: ["MCP", "n8n", "Ollama", "Claude Code"] },
  { titre: "Front", outils: ["Next.js", "React", "React Native", "Tailwind CSS"] },
  { titre: "Back", outils: ["NestJS", "Django REST", "Flask", "RabbitMQ"] },
  { titre: "Données", outils: ["PostgreSQL", "MongoDB · Redis", "Elasticsearch", "Kibana"] },
  { titre: "Outils", outils: ["Docker", "Firebase", "Git", "Python · VBA"] },
] as const;

export type Etape = {
  /** Date affichée dans la liste. */
  date: string;
  /** Date courte, en grand dans la fiche collée. */
  quand: string;
  titre: string;
  texte: string;
  qui: string;
  role: string;
  type: "Expérience" | "Formation";
  tech: string;
  /** L'année en grand sur le badge, la couleur du badge et celle de son cordon. */
  an: string;
  fond: string;
  cordon: string;
  /** Sans logo : les initiales. */
  logo?: string;
};

/** Le parcours, du plus récent au plus ancien. */
export const parcours: Etape[] = [
  {
    date: "Déc. 2025 → aujourd'hui",
    quand: "Aujourd'hui",
    titre: "Agile Way International · développeur full stack",
    texte: "Des applications métiers avec Angular et Spring Boot, pour des clients entreprises.",
    qui: "Agile Way International",
    an: "Actuel",
    fond: "#dfe4ff",
    cordon: "#5a6be0",
    role: "Développeur full stack",
    type: "Expérience",
    tech: "Angular · Spring Boot",
  },
  {
    date: "Nov. 2024 → Août 2025",
    quand: "2024 → 2025",
    titre: "Jolof Mobility · data engineer et full stack",
    texte: "La gouvernance de données, une plateforme de crowdfunding avec Next.js et Prisma, des microservices NestJS.",
    qui: "Jolof Mobility",
    an: "2025",
    fond: "#d7f5e6",
    cordon: "#12885c",
    role: "Data engineer et full stack",
    type: "Expérience",
    tech: "Next.js · Prisma · NestJS",
  },
  {
    date: "Nov. 2024 → Juin 2025",
    quand: "2024 → 2025",
    titre: "Groupe Sonatel · stage data engineering",
    texte:
      "L'optimisation des systèmes qualité : collecte et analyse en temps réel avec StreamSets et ELK, pipelines en Python et VBA, rapports pour la décision.",
    qui: "Groupe Sonatel",
    an: "2025",
    fond: "#ffe6d2",
    cordon: "#e8761f",
    role: "Stagiaire en data engineering",
    type: "Expérience",
    tech: "Kibana · Elasticsearch · StreamSets · Python · VBA",
    logo: `${IMG}/logos/sonatel.webp`,
  },
  {
    date: "Août 2024",
    quand: "Août 2024",
    titre: "Jolof Taxi · intégrateur web",
    texte: "La landing page : simple, réactive, optimisée pour une navigation fluide.",
    qui: "Jolof Taxi",
    an: "2024",
    fond: "#fff1b8",
    cordon: "#b98b00",
    role: "Intégrateur web, freelance",
    type: "Expérience",
    tech: "Next.js · Firebase · Tailwind CSS · Vercel",
    logo: `${IMG}/logos/jolof.svg`,
  },
  {
    date: "Avril 2024",
    quand: "Avril 2024",
    titre: "Subito International · front-end",
    texte:
      "La plateforme entreprises de réservation de voitures : authentification, réservations, tableaux de bord et graphiques de suivi.",
    qui: "Subito International",
    an: "2024",
    fond: "#f8dbe2",
    cordon: "#d93a68",
    role: "Développeur front-end, freelance",
    type: "Expérience",
    tech: "Next.js · Tailwind CSS · Shadcn UI",
    logo: `${IMG}/logos/subito.webp`,
  },
  {
    date: "2024",
    quand: "2024",
    titre: "Sonatel Academy · développeur data",
    texte: "Une formation intensive, au plus près du terrain : développement et analyse de données.",
    qui: "Sonatel Academy",
    an: "2024",
    fond: "#d6f1fb",
    cordon: "#0a8fc6",
    role: "Certification développeur data",
    type: "Formation",
    tech: "Django · Elasticsearch · Kibana · Next.js · MongoDB · Redis",
    logo: `${IMG}/logos/sa.webp`,
  },
  {
    date: "2023",
    quand: "2023",
    titre: "UCAD · licence",
    texte: "Interrompue par les manifestations de la présidentielle. C'est ce qui m'a poussé vers Sonatel Academy.",
    qui: "Université Cheikh Anta Diop",
    an: "2023",
    fond: "#e4e0f7",
    cordon: "#6b55c9",
    role: "Licence, non terminée",
    type: "Formation",
    tech: "",
    logo: `${IMG}/logos/ucad.webp`,
  },
  {
    date: "Juillet 2022",
    quand: "Juillet 2022",
    titre: "Santé de Cœur · le déclic",
    texte: "Paiement en ligne avec PayTech, une plateforme de dons et la gestion des campagnes de santé, en Django.",
    qui: "Santé de Cœur",
    an: "2022",
    fond: "#ffdcdc",
    cordon: "#c8323a",
    role: "Développeur web et backend",
    type: "Expérience",
    tech: "Django · PayTech · PostgreSQL · Firestore",
    logo: `${IMG}/logos/sdc.webp`,
  },
  {
    date: "2022",
    quand: "2022",
    titre: "Lycée de Pété · bac S2",
    texte: "Sciences expérimentales. Le début de tout.",
    qui: "Lycée de Pété",
    an: "2022",
    fond: "#eef1f8",
    cordon: "#6f77a8",
    role: "Baccalauréat S2",
    type: "Formation",
    tech: "",
    logo: `${IMG}/logos/default.webp`,
  },
];
