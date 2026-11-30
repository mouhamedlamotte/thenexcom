"use client";

import { useEffect, useRef, useState } from "react";

/* Conversations d'exemple (données fictives). */
type Cas = { bouton: string; demande: string; annonce: string; actions: { outil?: string; texte: string }[]; bilan: string };

const CAS: Cas[] = [
  {
    bouton: "Relancer les retards",
    demande: "Relance les factures en retard de plus de 10 jours.",
    annonce: "Je regarde les factures.",
    actions: [
      { outil: "list_invoices", texte: "3 factures en retard" },
      { outil: "send_invoice_reminder", texte: "Ets Ndiaye · 120 000 F" },
      { outil: "send_invoice_reminder", texte: "Mme Sow · 55 000 F" },
      { outil: "send_invoice_reminder", texte: "M. Diallo · 35 000 F" },
    ],
    bilan: "C'est fait : 3 relances envoyées, 210 000 F à encaisser.",
  },
  {
    bouton: "Le point de la caisse",
    demande: "Fais-moi le point de la caisse d'aujourd'hui.",
    annonce: "Je lis les ventes du jour.",
    actions: [{ texte: "7 ventes lues" }, { texte: "Totaux par mode de paiement" }],
    bilan: "45 000 F encaissés : 23 000 en espèces, 17 000 en mobile money, 5 000 par carte.",
  },
  {
    bouton: "Prendre un rendez-vous",
    demande: "Ajoute un rendez-vous demain à 10 h pour Awa.",
    annonce: "Je vérifie le créneau.",
    actions: [{ texte: "Créneau libre" }, { texte: "Rendez-vous créé" }, { texte: "Confirmation envoyée à Awa" }],
    bilan: "C'est noté : demain à 10 h, et Awa est prévenue.",
  },
];

/* Étapes d'un échange : 1 demande envoyée, 2 l'agent écrit, puis une action à la fois, puis le bilan. */
const fin = (c: Cas) => c.actions.length + 3;
const complet = (i: number) => ({ cas: i, etape: fin(CAS[i]!) });

export function Chat() {
  const [fil, setFil] = useState([complet(0)]);
  const [brouillon, setBrouillon] = useState("");
  const boite = useRef<HTMLDivElement>(null);
  const messages = useRef<HTMLDivElement>(null);
  const minuteurs = useRef<number[]>([]);

  const arreter = () => {
    minuteurs.current.forEach(window.clearTimeout);
    minuteurs.current = [];
  };
  const plusTard = (ms: number, f: () => void) => minuteurs.current.push(window.setTimeout(f, ms));

  /** Compose la demande, l'envoie, puis déroule la réponse. L'échange précédent est d'abord terminé. */
  const envoyer = (i: number, garder = true) => {
    arreter();
    const c = CAS[i]!;
    const avant = (f: typeof fil) => (garder ? f.map((e) => complet(e.cas)).slice(-3) : []);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setBrouillon("");
      setFil((f) => [...avant(f), complet(i)]);
      return;
    }
    setFil(avant);
    /* la saisie : rapide, comme quelqu'un qui sait ce qu'il veut */
    const pas = 14;
    for (let n = 1; n <= c.demande.length; n++) plusTard(n * pas, () => setBrouillon(c.demande.slice(0, n)));
    let t = c.demande.length * pas + 180;
    const etape = (n: number) => setFil((f) => [...f.slice(0, -1), { cas: i, etape: n }]);
    plusTard(t, () => {
      setBrouillon("");
      setFil((f) => [...f, { cas: i, etape: 1 }]);
    });
    plusTard((t += 250), () => etape(2));
    t += 450;
    for (let n = 3; n <= fin(c); n++) {
      plusTard(t, () => etape(n));
      t += 330;
    }
  };

  useEffect(() => {
    const el = boite.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    /* La première conversation se joue quand le chat arrive à l'écran. */
    if (el.getBoundingClientRect().top > window.innerHeight * 0.6) setFil([]);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          io.disconnect();
          envoyer(0, false);
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      arreter();
    };
    // envoyer ne lit que des refs et des setters stables
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* le chat suit le dernier message */
  useEffect(() => {
    const m = messages.current;
    if (m) m.scrollTop = m.scrollHeight;
  }, [fil]);

  return (
    <div ref={boite} className="chat">
      <div className="chat-in">
        <div className="chat-tete">
          <span className="chat-avatar" aria-hidden>
            <svg viewBox="220 220 560 560">
              <polygon points="220,220 343.2,220 516.8,500 343.2,780 220,780 393.6,500" />
              <polygon points="780,220 656.8,220 483.2,500 656.8,780 780,780 606.4,500" />
            </svg>
          </span>
          <span className="chat-nom">
            <b>L&apos;assistant de ton produit</b>
            <small>en ligne</small>
          </span>
        </div>

        <div ref={messages} className="chat-fil" aria-live="polite">
          {fil.map((e, k) => {
            const c = CAS[e.cas]!;
            const faites = Math.max(0, e.etape - 2);
            return (
              <div className="chat-echange" key={k}>
                {e.etape >= 1 && <p className="chat-moi">{c.demande}</p>}
                {e.etape === 2 && (
                  <p className="chat-lui chat-ecrit" aria-label="L'assistant écrit">
                    <i />
                    <i />
                    <i />
                  </p>
                )}
                {e.etape >= 3 && (
                  <div className="chat-lui">
                    <span>{c.annonce}</span>
                    <ul>
                      {c.actions.slice(0, faites).map((a) => (
                        <li key={a.texte}>
                          <svg viewBox="0 0 20 20" aria-hidden>
                            <path d="M3 10l5 5 9-10" />
                          </svg>
                          {a.outil && <code>{a.outil}</code>}
                          <span>{a.texte}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {e.etape >= fin(c) && <p className="chat-lui chat-bilan">{c.bilan}</p>}
              </div>
            );
          })}
        </div>

        <div className="chat-bas">
          <div className="chat-choix" role="group" aria-label="Essayer une demande">
            {CAS.map((c, i) => (
              <button key={c.bouton} type="button" onClick={() => envoyer(i)}>
                {c.bouton}
              </button>
            ))}
          </div>
          <div className="chat-saisie" aria-hidden>
            <span className={brouillon ? "" : "vide"}>{brouillon || "Choisis une demande ci-dessus"}</span>
            <i className={brouillon ? "pret" : ""}>
              <svg viewBox="0 0 20 20">
                <path d="M10 16V4M4.5 9.5L10 4l5.5 5.5" />
              </svg>
            </i>
          </div>
        </div>
      </div>
    </div>
  );
}
