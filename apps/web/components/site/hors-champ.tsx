"use client";

import { useEffect } from "react";

/** Met en pause les boucles des blocs qui ne sont pas à l'écran (classe « hors-champ », voir globals.css). */
export function HorsChamp() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const obs = new IntersectionObserver((entrees) => {
      for (const e of entrees) e.target.classList.toggle("hors-champ", !e.isIntersecting);
    });
    document.querySelectorAll(".vis, .case, .ia-demo").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
  return null;
}
