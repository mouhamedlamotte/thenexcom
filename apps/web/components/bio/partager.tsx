"use client";

import { useState } from "react";

/** Bouton de partage : feuille de partage du téléphone, sinon copie du lien. */
export function Partager({ className }: { className?: string }) {
  const [copie, setCopie] = useState(false);

  async function partager() {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: "Mouhamed Lamotte", url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopie(true);
      setTimeout(() => setCopie(false), 2000);
    } catch {
      // partage annulé : rien à faire
    }
  }

  return (
    <button type="button" className={className} onClick={partager} aria-label={copie ? "Lien copié" : "Partager la page"}>
      {copie ? (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M5 12l5 5L20 7" />
        </svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M12 3v12" />
          <path d="M7 8l5-5 5 5" />
          <path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" />
        </svg>
      )}
    </button>
  );
}
