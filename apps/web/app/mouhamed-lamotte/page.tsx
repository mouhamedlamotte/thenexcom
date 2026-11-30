import type { Metadata } from "next";
import { PfAutres } from "@/components/portfolio/pf-autres";
import { PfHeros } from "@/components/portfolio/pf-heros";
import { PfIa } from "@/components/portfolio/pf-ia";
import { PfMenu } from "@/components/portfolio/pf-menu";
import { PfParcours } from "@/components/portfolio/pf-parcours";
import { PfProjets } from "@/components/portfolio/pf-projets";
import { cl } from "@/components/portfolio/outils";
import { portfolio, stack } from "@/lib/portfolio";
import { site } from "@/lib/site";

const description =
  "Mouhamed Lamotte, développeur full stack à Dakar : web, mobile, data et IA. IA, data, Salonify, NexImmo, Nexpay et mes autres projets.";

export const metadata: Metadata = {
  title: { absolute: "Mouhamed Lamotte — développeur à Dakar" },
  description,
  alternates: { canonical: portfolio.chemin },
  openGraph: {
    type: "profile",
    title: "Mouhamed Lamotte — développeur à Dakar",
    description,
    url: portfolio.chemin,
  },
};

/**
 * Portfolio de Mouhamed Lamotte, servi sur /@mouhamedlamotte (réécriture dans next.config.ts). Prototype validé le 25/11/2026 (héros « Nom », décor « Plan ») :
 * claude.ai/artifact/XrinjDX435ng3NYtju4m5x. Styles isolés dans components/portfolio/portfolio.module.css,
 * textes et données dans lib/portfolio.ts.
 */
export default function PortfolioPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: portfolio.nom,
    alternateName: portfolio.pseudo,
    jobTitle: "Développeur full stack",
    url: `${site.url}${portfolio.chemin}`,
    address: { "@type": "PostalAddress", addressLocality: "Dakar", addressCountry: "SN" },
    sameAs: portfolio.reseaux.filter((r) => r.href.startsWith("http")).map((r) => r.href),
  };

  return (
    <div id="pf" className={cl("pf")}>
      <PfMenu />
      <main>
        <PfHeros />

        <section className={cl("phrase")} data-titre="Accueil">
          <div className={cl("c phrase-grille")}>
            <p className={cl("d")}>
              Je développe des applications
              <br />
              <em>web et mobiles.</em>
            </p>
            <div className={cl("phrase-txt")}>
              <p>Du serveur à l&apos;écran, jusqu&apos;à la mise en ligne.</p>
            </div>
          </div>
        </section>

        <PfIa />
        <PfProjets />
        <PfAutres />

        <section id="stack" className={cl("stack")} data-titre="Stack">
          <div className={cl("c")}>
            <h2 className={cl("d titre-sec")}>
              Du pixel <em>au serveur.</em>
            </h2>
            <div className={cl("colonnes")}>
              {stack.map((col) => (
                <div key={col.titre}>
                  <h3>{col.titre}</h3>
                  <p>
                    {col.outils.map((o, i) => (
                      <span key={o}>
                        {i > 0 && <br />}
                        {o}
                      </span>
                    ))}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <PfParcours />

        <section id="contact" className={cl("contact")} data-titre="Contact">
          <div className={cl("c contact-grille")}>
            <div>
              <h2 className={cl("d")}>
                On travaille <em>ensemble ?</em>
              </h2>
              <div className={cl("actions")}>
                <a className={cl("btn btn-cor")} href={portfolio.cv} target="_blank" rel="noopener">
                  Mon CV
                </a>
                <a className={cl("btn btn-verre")} href={portfolio.reseaux.find((r) => r.nom === "LinkedIn")?.href} target="_blank" rel="noopener">
                  LinkedIn
                </a>
              </div>
            </div>
            <div className={cl("reseaux")}>
              {portfolio.reseaux.map((r) => (
                <a key={r.nom} href={r.href} target="_blank" rel="noopener">
                  <span>{r.nom}</span>
                  <span>{r.label}</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className={cl("pied")}>
        <div className={cl("c")}>
          <span>
            {portfolio.nom} · {portfolio.pseudo}
          </span>
          <span>Dakar, Sénégal</span>
        </div>
      </footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
