"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { ia } from "@/lib/content";

/*
 * L'assistant : la conversation à gauche (sans boîte), « ton logiciel » à droite, où l'on voit
 * l'effet de la demande. Maquette : claude.ai/artifact/LKxkrkC21V18GW93fMbt1U (piste A).
 * Données fictives.
 */
type Cas = { bouton: string; demande: string; bilan: string; actions: { outil?: string; texte: string }[] };

const CAS: Cas[] = [
  {
    bouton: "Relancer les retards",
    demande: "Relance les factures en retard de plus de 10 jours.",
    actions: [
      { outil: "list_invoices", texte: "3 factures en retard" },
      { outil: "send_invoice_reminder", texte: "Ets Ndiaye" },
      { outil: "send_invoice_reminder", texte: "Mme Sow" },
      { outil: "send_invoice_reminder", texte: "M. Diallo" },
    ],
    bilan: "3 relances envoyées.",
  },
  {
    bouton: "Le point de la caisse",
    demande: "Fais-moi le point de la caisse d'aujourd'hui.",
    actions: [{ texte: "7 ventes lues" }, { texte: "Totaux par mode de paiement" }],
    bilan: "45 000 F encaissés.",
  },
  {
    bouton: "Prendre un rendez-vous",
    demande: "Ajoute un rendez-vous demain à 10 h pour Awa.",
    actions: [{ texte: "Créneau libre" }, { texte: "Rendez-vous créé" }, { texte: "Confirmation envoyée à Awa" }],
    bilan: "C'est noté, Awa est prévenue.",
  },
];

/* `rang` : étape à laquelle la facture est relancée. */
const FACTURES = [
  { client: "Ets Ndiaye", echeance: "18 jours de retard", montant: "120 000 F", rang: 2 },
  { client: "Mme Sow", echeance: "14 jours de retard", montant: "55 000 F", rang: 3 },
  { client: "M. Diallo", echeance: "11 jours de retard", montant: "35 000 F", rang: 4 },
  { client: "Salon Awa", echeance: "dans 4 jours", montant: "25 000 F" },
  { client: "Mme Fall", echeance: "réglée", montant: "60 000 F", payee: true },
  { client: "M. Ba", echeance: "réglée", montant: "15 000 F", payee: true },
];

const PAIEMENTS = [
  { mode: "Espèces", montant: "23 000 F", part: 23, ton: "ton-corail" },
  { mode: "Mobile money", montant: "17 000 F", part: 17, ton: "ton-beurre" },
  { mode: "Carte", montant: "5 000 F", part: 5, ton: "ton-menthe" },
];

const CRENEAUX = [
  { heure: "09:00", qui: "Mariama · tresses" },
  { heure: "10:00", nouveau: true },
  { heure: "11:00", qui: "Fatou · coupe" },
  { heure: "12:00" },
  { heure: "14:00", qui: "Khady · soins" },
  { heure: "15:00" },
];

/* Étapes : 0 la demande, puis une action à la fois, puis le bilan. */
const fin = (c: Cas) => c.actions.length + 1;

export function Assistant() {
  const [{ cas, etape }, setEtat] = useState({ cas: 0, etape: fin(CAS[0]!) });
  const boite = useRef<HTMLDivElement>(null);
  const minuteur = useRef(0);
  const c = CAS[cas]!;

  const jouer = (i: number) => {
    window.clearInterval(minuteur.current);
    const dernier = fin(CAS[i]!);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setEtat({ cas: i, etape: dernier });
      return;
    }
    let n = 0;
    setEtat({ cas: i, etape: n });
    minuteur.current = window.setInterval(() => {
      setEtat({ cas: i, etape: ++n });
      if (n >= dernier) window.clearInterval(minuteur.current);
    }, 450);
  };

  useEffect(() => {
    const el = boite.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    /* La première demande se joue quand la conversation arrive à l'écran (le bloc entier est trop haut sur tablette). */
    if (el.getBoundingClientRect().top > window.innerHeight * 0.6) setEtat({ cas: 0, etape: 0 });
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          io.disconnect();
          jouer(0);
        }
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearInterval(minuteur.current);
    };
    // jouer ne lit que des refs et des setters stables
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="assist">
      <div className="assist-gauche">
        <h3>
          {ia.agents.titre}
          <br />
          <em className="s">{ia.agents.fort}</em>
        </h3>
        <p className="assist-texte">{ia.agents.texte}</p>

        <div ref={boite} className="assist-fil" aria-live="polite">
          <p className="assist-demande">{c.demande}</p>
          <ul>
            {c.actions.slice(0, etape).map((a) => (
              <li key={a.texte}>
                {a.outil && <code>{a.outil}</code>}
                <span>{a.texte}</span>
              </li>
            ))}
          </ul>
          {etape >= fin(c) && <p className="assist-bilan">{c.bilan}</p>}
        </div>

        <div className="assist-choix" role="group" aria-label="Essayer une demande">
          {CAS.map((x, i) => (
            <button key={x.bouton} type="button" aria-pressed={i === cas} onClick={() => jouer(i)}>
              {x.bouton}
            </button>
          ))}
        </div>
      </div>

      <div className="assist-logiciel">
        <div className="assist-barre">
          <i />
          <i />
          <i />
          <span>ton logiciel</span>
        </div>

        {cas === 0 && (
          <div className="assist-vue">
            <div className="assist-vue-tete">
              <h4>Factures</h4>
              <p>
                <small>En retard</small>
                <b>210 000 F</b>
              </p>
            </div>
            <ul className="assist-factures">
              {FACTURES.map((f) => {
                const relancee = f.rang !== undefined && etape >= f.rang;
                const [etat, ton] = f.payee
                  ? ["Payée", "ton-menthe"]
                  : f.rang === undefined
                    ? ["À venir", "ton-ardoise"]
                    : relancee
                      ? ["Relancée", "ton-beurre relancee"]
                      : ["En retard", "ton-retard"];
                return (
                  <li key={f.client} className={f.rang !== undefined && etape >= 1 ? "vise" : undefined}>
                    <b>{f.client}</b>
                    <span className="assist-echeance">{f.echeance}</span>
                    <span className="assist-montant">{f.montant}</span>
                    <span className={`assist-etat ${ton}`}>{etat}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {cas === 1 && (
          <div className="assist-vue">
            <div className="assist-vue-tete">
              <h4>Caisse du jour</h4>
            </div>
            <p className="assist-total">
              <b>45 000 F</b>
              <small>7 ventes</small>
            </p>
            <div className="assist-parts" aria-hidden>
              {PAIEMENTS.map((p) => (
                <i key={p.mode} className={p.ton} style={{ flexGrow: p.part }} />
              ))}
            </div>
            <dl className="assist-modes">
              {PAIEMENTS.map((p) => (
                <Fragment key={p.mode}>
                  <dt className={p.ton}>{p.mode}</dt>
                  <dd>{p.montant}</dd>
                </Fragment>
              ))}
            </dl>
          </div>
        )}

        {cas === 2 && (
          <div className="assist-vue">
            <div className="assist-vue-tete">
              <h4>Agenda de demain</h4>
            </div>
            <ul className="assist-agenda">
              {CRENEAUX.map((h) => {
                const pris = h.nouveau && etape >= 2;
                return (
                  <li key={h.heure}>
                    <span>{h.heure}</span>
                    <b className={h.nouveau ? (pris ? "nouveau pris" : "nouveau") : h.qui ? "occupe" : "libre"}>
                      {pris ? "Awa · rendez-vous confirmé" : h.qui}
                    </b>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
