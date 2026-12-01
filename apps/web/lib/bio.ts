/**
 * Page de liens « à la linktree », servie sur /bio (app/bio). Maquette validée le 01/12/2026 :
 * claude.ai/artifact/1mqJs83EjpG1kMErxLWcFz. Trois liens seulement (portfolio, nexcom, Salonify)
 * et les réseaux de lib/portfolio.ts : ni WhatsApp ni CV, à la demande de Mouhamed.
 */

import { portfolio } from "./portfolio";

export const bio = {
  chemin: "/bio",
  note: "oui, je me suis\nfait un linktree",
  /** Le titre sous le nom, à la LinkedIn (piste B validée le 01/12/2026), séparé par des « | » corail. */
  titre: ["Full Stack Engineer", "AI Automation · Agents, MCP & n8n", "Data Engineer"],
  lieu: "Dakar, Sénégal",
  reseaux: portfolio.reseaux,
  liens: {
    portfolio: {
      href: portfolio.chemin,
      etiquette: "01 · Portfolio",
      titre: "Mon portfolio",
      texte: "Mes projets, mon parcours et mon CV.",
      adresse: "@mouhamedlamotte",
    },
    nexcom: {
      href: "/",
      etiquette: "02 · Agence",
      texte: "Agence de développement à Dakar : sites, apps, logiciels, Wave et Orange Money.",
      image: "/img/bio/nexcom-site.webp",
    },
    salonify: {
      href: "https://salonify.sn",
      etiquette: "03 · Produit",
      titre: "Salonify",
      texte: "La gestion des salons de coiffure : rendez-vous, caisse, équipe.",
      logo: "/img/expertises/salonify-mark.png",
      image: "/img/dashboard.webp",
    },
  },
} as const;
