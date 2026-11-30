"use client";

import { useEffect } from "react";

/** Sur téléphone, les démos IA se glissent : on allume dans le sommaire celle qu'on regarde. */
export function IaGlisse() {
  useEffect(() => {
    const piste = document.querySelector<HTMLElement>(".ia-demos");
    if (!piste || !window.matchMedia("(max-width: 640px)").matches) return;
    const liens = [...document.querySelectorAll<HTMLAnchorElement>(".ia-sommaire a")];
    const io = new IntersectionObserver(
      (entrees) => {
        const vue = entrees.find((e) => e.isIntersecting);
        if (!vue) return;
        for (const l of liens) {
          if (l.hash === `#${vue.target.id}`) l.setAttribute("aria-current", "true");
          else l.removeAttribute("aria-current");
        }
      },
      { root: piste, threshold: 0.6 },
    );
    for (const demo of piste.children) io.observe(demo);
    return () => io.disconnect();
  }, []);

  return null;
}
