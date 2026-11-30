"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { parcours, portfolio } from "@/lib/portfolio";
import { cl } from "./outils";

/**
 * Le parcours en vraie timeline, sans rien épingler : la liste défile, la ligne corail se remplit au fil
 * du défilement, chaque étape s'allume quand la ligne l'atteint, et le badge collé à droite est celui de
 * l'étape en cours. Sur téléphone, le badge disparaît et la liste reste lisible seule.
 */
export function PfParcours() {
  const liste = useRef<HTMLOListElement>(null);
  const rempli = useRef<HTMLDivElement>(null);
  const [actif, setActif] = useState(0);
  const [passes, setPasses] = useState(0);
  const [affiche, setAffiche] = useState(0);
  const [chg, setChg] = useState(false);

  useEffect(() => {
    const ol = liste.current;
    const barre = rempli.current;
    if (!ol || !barre) return;
    const points = Array.from(ol.querySelectorAll<HTMLElement>(`.${cl("tl-pt")}`));
    let raf = 0;
    const maj = () => {
      raf = 0;
      const r = ol.getBoundingClientRect();
      const repere = window.innerHeight * 0.5;
      barre.style.height = `${Math.max(0, Math.min(r.height, repere - r.top))}px`;
      let n = 0;
      for (const pt of points) {
        const b = pt.getBoundingClientRect();
        if (b.top + b.height / 2 <= repere) n++;
      }
      setPasses(n);
      setActif(Math.max(0, n - 1));
    };
    const demander = () => {
      if (!raf) raf = requestAnimationFrame(maj);
    };
    maj();
    window.addEventListener("scroll", demander, { passive: true });
    window.addEventListener("resize", demander);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", demander);
      window.removeEventListener("resize", demander);
    };
  }, []);

  /* la fiche s'efface, change d'étape, revient */
  useEffect(() => {
    if (actif === affiche) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setAffiche(actif);
      return;
    }
    setChg(true);
    const t = setTimeout(() => {
      setAffiche(actif);
      setChg(false);
    }, 180);
    return () => clearTimeout(t);
  }, [actif, affiche]);

  const e = parcours[affiche]!;

  return (
    <section id="parcours" className={cl("parcours")} data-titre="Parcours">
      <div className={cl("c")}>
        <h2 className={cl("d titre-sec")}>
          Mon <em>parcours.</em>
        </h2>
        <div className={cl("tl")}>
          <div className={cl("tl-gauche")}>
            <div className={cl("tl-rail")} aria-hidden>
              <div ref={rempli} className={cl("tl-rempli")} />
            </div>
            <ol ref={liste} className={cl("tl-liste")}>
              {parcours.map((p, i) => (
                <li key={p.titre} className={cl("tl-item", i < passes && "passe", i === actif && "on")}>
                  <span className={cl("tl-pt")} aria-hidden>
                    <i />
                  </span>
                  <p className={cl("tl-date")}>{p.date}</p>
                  <h3>{p.titre}</h3>
                  <p className={cl("tl-texte")}>{p.texte}</p>
                </li>
              ))}
            </ol>
          </div>
          <aside className={cl("tl-panneau")} aria-hidden>
            {/* un seul badge, qui reste pendu : seuls son contenu et ses couleurs changent avec l'étape */}
            <div className={cl("badge-zone", chg && "chg")}>
              <div className={cl("badge")} style={{ "--fond": e.fond, "--cordon": e.cordon } as React.CSSProperties}>
                <div className={cl("badge-cordon")}>
                  <span>» » »</span>
                </div>
                <i className={cl("badge-pince")} />
                <div className={cl("badge-corps")}>
                  <div className={cl("badge-tete")}>
                    <span className={cl("badge-logo")}>
                      {e.logo ? (
                        // eslint-disable-next-line @next/next/no-img-element -- petit logo qui change avec l'étape
                        <img src={e.logo} alt="" />
                      ) : (
                        e.qui
                          .split(" ")
                          .slice(0, 2)
                          .map((m) => m[0])
                          .join("")
                      )}
                    </span>
                    <span className={cl("badge-an")}>{e.an}</span>
                  </div>
                  <div className={cl("badge-photo")}>
                    <Image src="/img/personnage.webp" alt="" width={900} height={1125} sizes="320px" />
                  </div>
                  <p className={cl("badge-nom")}>{portfolio.nom}</p>
                  <p className={cl("badge-role")}>{e.role}</p>
                  <p className={cl("badge-ou")}>
                    {e.qui} · {e.date}
                  </p>
                  <ul className={cl("badge-tech")}>
                    {e.tech
                      .split(" · ")
                      .filter(Boolean)
                      .slice(0, 5)
                      .map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                  </ul>
                  <div className={cl("badge-pied")}>
                    <i />
                    <span>{e.type}</span>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
