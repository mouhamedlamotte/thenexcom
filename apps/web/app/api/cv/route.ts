import { NextResponse } from "next/server";
import { portfolio } from "@/lib/portfolio";

/**
 * Demande de CV depuis le portfolio. Le CV n'est pas envoyé : la demande (nom facultatif, e-mail) part
 * sur l'e-mail dev de Mouhamed via Resend, et il répond lui-même s'il veut le partager (réponse directe
 * grâce au reply_to).
 *
 * Variables d'environnement :
 * - RESEND_API_KEY : clé Resend du domaine mail.thenexcom.com (obligatoire) ;
 * - CV_FROM : expéditeur (facultatif, par défaut « Portfolio <cv@mail.thenexcom.com> ») ;
 * - CV_TO : destinataire (facultatif, par défaut l'e-mail du portfolio).
 */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Limite simple par adresse IP : 5 demandes par heure (en mémoire, suffit pour un seul serveur). */
const FENETRE = 60 * 60 * 1000;
const MAX = 5;
const vues = new Map<string, number[]>();

function tropDeDemandes(ip: string) {
  const maintenant = Date.now();
  const recentes = (vues.get(ip) ?? []).filter((t) => maintenant - t < FENETRE);
  recentes.push(maintenant);
  vues.set(ip, recentes);
  return recentes.length > MAX;
}

export async function POST(req: Request) {
  let corps: unknown;
  try {
    corps = await req.json();
  } catch {
    return NextResponse.json({ ok: false, erreur: "Requête invalide." }, { status: 400 });
  }
  const { nom, email, site } = (corps ?? {}) as Record<string, unknown>;

  // champ piège invisible : un robot le remplit, on fait comme si tout allait bien
  if (typeof site === "string" && site.trim() !== "") return NextResponse.json({ ok: true });

  const mail = typeof email === "string" ? email.trim().slice(0, 200) : "";
  const qui = typeof nom === "string" ? nom.trim().slice(0, 120) : "";
  if (!EMAIL.test(mail)) {
    return NextResponse.json({ ok: false, erreur: "Cet e-mail n'a pas l'air valide." }, { status: 400 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "inconnue";
  if (tropDeDemandes(ip)) {
    return NextResponse.json({ ok: false, erreur: "Trop de demandes, réessaie plus tard." }, { status: 429 });
  }

  const cle = process.env.RESEND_API_KEY;
  if (!cle) {
    console.error("[cv] RESEND_API_KEY manquante");
    return NextResponse.json({ ok: false, erreur: "L'envoi n'est pas disponible pour l'instant." }, { status: 503 });
  }

  const quand = new Date().toLocaleString("fr-FR", { timeZone: "Africa/Dakar" });
  const texte = [
    "Nouvelle demande de CV depuis le portfolio.",
    "",
    `Nom : ${qui || "(non renseigné)"}`,
    `E-mail : ${mail}`,
    `Date : ${quand} (heure de Dakar)`,
    `Page : ${req.headers.get("referer") ?? "inconnue"}`,
    "",
    "Réponds directement à ce mail pour lui envoyer le CV.",
  ].join("\n");

  const rep = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${cle}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CV_FROM ?? "Portfolio <cv@mail.thenexcom.com>",
      to: [process.env.CV_TO ?? portfolio.email],
      reply_to: mail,
      subject: `Demande de CV : ${qui || mail}`,
      text: texte,
    }),
  });

  if (!rep.ok) {
    console.error("[cv] Resend a refusé l'envoi", rep.status, await rep.text().catch(() => ""));
    return NextResponse.json({ ok: false, erreur: "L'envoi a échoué, réessaie dans un moment." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
