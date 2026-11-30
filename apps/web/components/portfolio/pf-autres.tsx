import Image from "next/image";
import { autresProjets, encoreProjets } from "@/lib/portfolio";
import { cl } from "./outils";

/**
 * « Et tout le reste » en bento, comme les réalisations de nexcom : un fond par projet, le nom en grand,
 * la capture qui déborde. Un clic sur la case ouvre le premier lien.
 */
export function PfAutres() {
  return (
    <section id="autres" className={cl("autres")} data-titre="Autres projets">
      <div className={cl("c")}>
        <div className={cl("tete")}>
          <h2 className={cl("d titre-sec")}>
            Et tout <em>le reste.</em>
          </h2>
          <p>De l&apos;open source et des projets de cours.</p>
        </div>
        <ul className={cl("bento")}>
          {autresProjets.map((p) => {
            const [premier] = p.liens;
            const teintes = { "--fond": p.fond, "--accent": p.accent, "--encre-case": p.encre } as React.CSSProperties;
            return (
              <li key={p.nom} className={cl("bt", `bt-${p.largeur}`, premier && "bt-ouvre")} style={teintes}>
                {premier && (
                  <a className={cl("bt-lien")} href={premier.href} target="_blank" rel="noopener" aria-label={`${p.nom} : ${premier.texte}`} />
                )}
                <div className={cl("bt-haut")}>
                  <p className={cl("bt-meta")}>{p.meta}</p>
                  <h3>{p.nom}</h3>
                  <p>{p.quoi}</p>
                  {p.liens.length > 0 && (
                    <span className={cl("bt-liens")}>
                      {p.liens.map((l) => (
                        <a key={l.href} href={l.href} target="_blank" rel="noopener">
                          {l.texte}
                        </a>
                      ))}
                    </span>
                  )}
                </div>
                <div className={cl("bt-image")}>
                  <Image src={p.image} alt="" width={900} height={506} sizes="(min-width: 900px) 700px, 92vw" />
                </div>
              </li>
            );
          })}
        </ul>
        <ul className={cl("encore")}>
          {encoreProjets.map((p) => (
            <li key={p.nom}>
              <a href={p.href} target="_blank" rel="noopener">
                <b>{p.nom}</b>
                <span>{p.quoi}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
