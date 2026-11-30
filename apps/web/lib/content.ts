/**
 * Textes de la landing (revue le 30/11/2026). Tutoiement, phrases courtes, aucun prix sur le site.
 * Pas de FAQ ni de conditions commerciales : elles se décident au devis, projet par projet.
 * Aucun vocabulaire de couture.
 */

export type Expertise = {
  id: "mobile" | "logiciel" | "web" | "paiement" | "design" | "suivi";
  /** Nom court, repris dans le pied de page. */
  nom: string;
  etiquette: string;
  titre: string;
  texte: string;
  mots: string;
};

export const expertises: Expertise[] = [
  {
    id: "mobile",
    nom: "Applications mobiles",
    etiquette: "Applications mobiles · AlpiGo",
    titre: "Des apps qu'on garde sur son téléphone",
    texte: "Android et iOS depuis le même code. Commande, paiement et suivi sur la carte, côté client comme côté livreur.",
    mots: "Flutter · Notifications · Géolocalisation",
  },
  {
    id: "logiciel",
    nom: "Logiciels de gestion",
    etiquette: "Logiciels de gestion · Salonify",
    titre: "Le cahier et l'Excel, dans un seul outil",
    texte:
      "La caisse, l'équipe et la part de chacun, calculée toute seule. Sur ordinateur pour le gérant, sur téléphone pour l'équipe.",
    mots: "Caisse · Stock · Loyers · Factures · Équipe",
  },
  {
    id: "web",
    nom: "Sites web",
    etiquette: "Sites et applications web · salonify.sn",
    titre: "Un site qui donne envie d'écrire",
    texte: "Rapide, bien référencé, clair sur ce que tu vends. Et des espaces en ligne pour tes clients.",
    mots: "Landing pages · Réservations · Référencement local",
  },
  {
    id: "paiement",
    nom: "Paiement et automatisations",
    etiquette: "Paiement et automatisations · Nexpay",
    titre: "L'argent arrive, le message part",
    texte:
      "Wave, Orange Money et carte. Le paiement confirmé déclenche le reçu, et les rappels partent seuls sur WhatsApp.",
    mots: "Lien de paiement · QR code · Webhooks · Rappels",
  },
  {
    id: "design",
    nom: "Design",
    etiquette: "Design d'interface · Salonify",
    titre: "Tu vois ton produit avant le code",
    texte:
      "Maquettes et parcours cliquables, puis des couleurs, une typo et des composants qui tiennent sur tous les écrans.",
    mots: "Prototypes · Identité · Design system",
  },
  {
    id: "suivi",
    nom: "Hébergement et suivi",
    etiquette: "Hébergement et suivi",
    titre: "On l'héberge, on le répare",
    texte: "On met ton site ou ton application sur Internet, on sauvegarde tes données et on corrige les bugs. On forme ton équipe, et si quelque chose bloque, tu nous écris sur WhatsApp.",
    mots: "Hébergement · Sauvegardes · Assistance · Audit",
  },
];

export type Projet = {
  id: "salonify" | "alpigo" | "neximmo" | "nexpay";
  nom: string;
  meta: string;
  texte: string;
  liens: { href: string; texte: string }[];
};

/** Les adresses publiques des applications : les images y mènent. */
export const adresses = {
  salonify: { href: "https://salonify.sn", nom: "salonify.sn" },
  alpigo: { href: "https://alpigo.fr", nom: "alpigo.fr" },
  neximmo: { href: "https://neximmo.thenexcom.com", nom: "neximmo.thenexcom.com" },
  nexpay: { href: "https://nexpay.thenexcom.com", nom: "nexpay.thenexcom.com" },
};

/** Le bento des réalisations. AlpiGo est une application faite pour un client. */
export const projets: Record<Projet["id"], Projet> = {
  salonify: {
    id: "salonify",
    nom: "Salonify",
    meta: "SaaS · salons de coiffure · en ligne",
    texte: "La caisse, l'équipe et la part de chaque coiffeur, sans cahier.",
    liens: [{ href: "https://salonify.sn", texte: "salonify.sn" }],
  },
  alpigo: {
    id: "alpigo",
    nom: "AlpiGo",
    meta: "Livraison · app pour un client",
    texte: "Commander, payer, suivre sa livraison sur la carte.",
    liens: [{ href: "https://alpigo.fr", texte: "alpigo.fr" }],
  },
  neximmo: {
    id: "neximmo",
    nom: "NexImmo",
    meta: "Gestion locative · sur mesure",
    texte: "Qui a payé, qui est en retard, les contrats et les reçus.",
    liens: [{ href: "https://neximmo.thenexcom.com", texte: "Ouvrir NexImmo" }],
  },
  nexpay: {
    id: "nexpay",
    nom: "Nexpay",
    meta: "API de paiement · open source",
    texte: "Une seule API pour Wave et Orange Money.",
    liens: [
      { href: "https://nexpay.thenexcom.com", texte: "nexpay.thenexcom.com" },
      { href: "https://github.com/mouhamedlamotte/nexpay", texte: "GitHub" },
    ],
  },
};

/** Section IA, juste après le héros : un titre et une phrase concrète par démonstration (données d'exemple dans ia.tsx). */
export const ia = {
  accroche: "Elle relance tes impayés, répond à tes clients et remplit tes tableaux, dans les outils que tu as déjà.",
  /** Le schéma sur téléphone : les cinq usages branchés sur « ton produit ». */
  resume: [
    { id: "agents", nom: "Agents IA", texte: "Relancent tes impayés" },
    { id: "automatisations", nom: "Automatisations", texte: "Le reçu part au paiement" },
    { id: "mcp", nom: "MCP", texte: "Claude crée tes factures" },
    { id: "clients", nom: "Assistant client", texte: "Répond même à 22 h" },
    { id: "documents", nom: "Documents", texte: "Lit tes contrats" },
  ],
  agents: {
    titre: "Tu écris, c'est fait",
    texte: "« Relance les impayés » : elle retrouve les factures en retard, envoie les messages et te dit combien il reste à encaisser.",
  },
  automatisations: {
    titre: "Ce qui se répète se fait seul",
    texte: "Un client paie : le reçu part, la caisse se met à jour et tu reçois le point le soir. Personne n'a rien tapé.",
  },
  mcp: {
    titre: "MCP : demande‑le à Claude",
    texte: "Tu demandes à Claude de créer une facture, et elle apparaît dans ton logiciel. MCP, c'est la prise qui relie les deux.",
  },
  clients: {
    titre: "Un assistant qui répond à tes clients",
    texte: "À 22 h, un client demande tes horaires et veut réserver : il a sa réponse tout de suite, et toi la réservation.",
  },
  documents: {
    titre: "Des documents lus pour toi",
    texte: "Tu déposes un contrat : le loyer, les dates et la caution se remplissent tout seuls.",
  },
};
