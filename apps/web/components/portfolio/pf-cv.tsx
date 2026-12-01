"use client";

import { useEffect, useRef, useState } from "react";
import { cl } from "./outils";

/**
 * « Mon CV » : le CV n'est plus en téléchargement libre. Le bouton ouvre une fenêtre (une feuille qui
 * monte du bas sur téléphone) où l'on laisse son e-mail ; la demande part sur l'e-mail de Mouhamed
 * (app/api/cv), qui choisit d'envoyer le CV ou non. Maquette « CV · A » validée le 01/12/2026 :
 * claude.ai/artifact/4RJuxmnxifpvdmGkf3Sk3A.
 */

const OUVRIR = "pf:demande-cv";

/** Un bouton « Mon CV » : il ouvre la fenêtre unique posée par <PfCv />. */
export function BoutonCv({
  className,
  onClick,
  children = "Mon CV",
}: {
  className?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}) {
  return (
    <button
      type="button"
      className={className}
      aria-haspopup="dialog"
      onClick={() => {
        onClick?.();
        window.dispatchEvent(new Event(OUVRIR));
      }}
    >
      {children}
    </button>
  );
}

type Etat = { etape: "form" | "envoi" | "ok"; erreur?: string; email?: string };

/** La fenêtre de demande, une seule par page. */
export function PfCv() {
  const fenetre = useRef<HTMLDialogElement>(null);
  const [etat, setEtat] = useState<Etat>({ etape: "form" });

  useEffect(() => {
    const ouvrir = () => {
      setEtat((e) => (e.etape === "ok" ? { etape: "form" } : { ...e, erreur: undefined }));
      fenetre.current?.showModal();
    };
    window.addEventListener(OUVRIR, ouvrir);
    return () => window.removeEventListener(OUVRIR, ouvrir);
  }, []);

  const fermer = () => fenetre.current?.close();

  async function envoyer(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const donnees = new FormData(ev.currentTarget);
    const email = String(donnees.get("email") ?? "").trim();
    setEtat({ etape: "envoi" });
    try {
      const rep = await fetch("/api/cv", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nom: donnees.get("nom"), email, site: donnees.get("site") }),
      });
      const json = (await rep.json().catch(() => ({}))) as { ok?: boolean; erreur?: string };
      if (rep.ok && json.ok) setEtat({ etape: "ok", email });
      else setEtat({ etape: "form", erreur: json.erreur ?? "L'envoi a échoué, réessaie dans un moment." });
    } catch {
      setEtat({ etape: "form", erreur: "Pas de connexion, réessaie dans un moment." });
    }
  }

  return (
    <dialog
      ref={fenetre}
      className={cl("cv")}
      aria-labelledby="cv-titre"
      // un clic sur le fond (hors de la boîte) ferme la fenêtre
      onClick={(e) => {
        if (e.target === e.currentTarget) fermer();
      }}
    >
      <div className={cl("cv-boite")}>
        <span className={cl("cv-poignee")} aria-hidden />
        <div className={cl("cv-haut")}>
          <span className={cl("cv-etiquette")}>Mon CV</span>
          <button type="button" className={cl("cv-fermer")} aria-label="Fermer" onClick={fermer}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              <path d="M6 6l12 12" />
              <path d="M18 6L6 18" />
            </svg>
          </button>
        </div>

        {etat.etape === "ok" ? (
          <div className={cl("cv-ok")} role="status">
            <span className={cl("cv-coche")} aria-hidden>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
            <h2 id="cv-titre" className={cl("cv-titre")}>
              C&apos;est <em>noté.</em>
            </h2>
            <p className={cl("cv-texte")}>
              J&apos;ai bien reçu ta demande. Je te réponds à <strong>{etat.email}</strong>.
            </p>
            <p className={cl("cv-note")}>pense à regarder tes spams</p>
            <button type="button" className={cl("btn btn-verre cv-large")} onClick={fermer}>
              Fermer
            </button>
          </div>
        ) : (
          <>
            <h2 id="cv-titre" className={cl("cv-titre")}>
              Demander mon <em>CV.</em>
            </h2>
            <p className={cl("cv-texte")}>Laisse ton e-mail pour recevoir mon CV.</p>
            <form className={cl("cv-form")} onSubmit={envoyer}>
              <div className={cl("cv-champ")}>
                <label htmlFor="cv-nom">
                  Ton nom <span>(facultatif)</span>
                </label>
                <input id="cv-nom" name="nom" type="text" autoComplete="name" maxLength={120} placeholder="Awa Ndiaye" />
              </div>
              <div className={cl("cv-champ")}>
                <label htmlFor="cv-email">Ton e-mail</label>
                <input
                  id="cv-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  inputMode="email"
                  maxLength={200}
                  placeholder="toi@entreprise.com"
                  aria-describedby={etat.erreur ? "cv-erreur" : undefined}
                />
              </div>
              {/* champ piège : invisible pour les gens, rempli par les robots */}
              <input className={cl("cv-piege")} name="site" type="text" tabIndex={-1} autoComplete="off" aria-hidden />
              {etat.erreur && (
                <p id="cv-erreur" className={cl("cv-erreur")} role="alert">
                  {etat.erreur}
                </p>
              )}
              <button type="submit" className={cl("btn btn-cor cv-large")} disabled={etat.etape === "envoi"}>
                {etat.etape === "envoi" ? "Envoi…" : "Envoyer la demande"} <span aria-hidden>»</span>
              </button>
              <p className={cl("cv-mention")}>Ton e-mail sert seulement à te répondre.</p>
            </form>
          </>
        )}
      </div>
    </dialog>
  );
}
