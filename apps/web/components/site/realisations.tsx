import Image from "next/image";
import { adresses, projets, type Projet } from "@/lib/content";

const IMG = "/img/expertises";

/** Ce qui vient de se passer dans le produit : une pastille qui arrive en boucle (exemple, décoratif). */
const DIRECT: Record<Projet["id"], string> = {
  salonify: "Vente · Coupe et barbe · 5 000 F",
  alpigo: "Commande en préparation",
  neximmo: "Loyer reçu · Wave · 90 000 F",
  nexpay: "payment.succeeded · 25 000 F",
};

/** Tout le bloc mène à l'application (cadre pointillé et image qui grossit au survol). */
function Case({ p, children }: { p: Projet; children: React.ReactNode }) {
  const a = adresses[p.id];
  return (
    <article className={`case case-${p.id} ouvrir`}>
      <a className="case-lien" href={a.href} target="_blank" rel="noopener" aria-label={`Ouvrir ${p.nom}`} />
      <div className="case-texte">
        <p className="case-meta">{p.meta}</p>
        <h3>{p.nom}</h3>
        <p className="case-desc">{p.texte}</p>
        <div className="case-liens">
          {p.liens.map((l) => (
            <a key={l.href} className="lien-p" href={l.href} target="_blank" rel="noopener">
              {l.texte}
            </a>
          ))}
        </div>
      </div>
      {children}
      <p className="direct" aria-hidden>
        {DIRECT[p.id]}
      </p>
      <span className="ouvrir-nom" aria-hidden>
        {a.nom} »
      </span>
    </article>
  );
}

/** Réalisations en bento : Salonify en vedette à côté d'AlpiGo, puis NexImmo et Nexpay. */
export function Realisations() {
  return (
    <section id="realisations" className="realisations" data-titre="Réalisations">
      <div className="c">
        <div className="tete-sec">
          <div>
            <p className="ey">Réalisations</p>
            <h2 className="titre-sec">
              Des produits qui tournent <em className="s">déjà.</em>
            </h2>
          </div>
          <p className="intro">Nos produits, et ce qu&apos;on construit pour nos clients.</p>
        </div>
        <div className="bento">
          <Case p={projets.salonify}>
            <div className="case-image">
              <div className="scene">
                <Image
                  className="dash"
                  src="/img/dashboard.webp"
                  alt="Tableau de bord web de Salonify : revenus, modes de paiement et classement de l'équipe"
                  width={1400}
                  height={788}
                  sizes="(min-width: 900px) 60vw, 90vw"
                />
                <Image
                  className="tel"
                  src="/img/ecran-caisse.webp"
                  alt="Caisse du jour dans l'application Salonify Pro"
                  width={560}
                  height={1223}
                  sizes="(min-width: 900px) 16vw, 24vw"
                />
              </div>
            </div>
          </Case>
          <Case p={projets.alpigo}>
            <div className="case-image">
              <div className="scene">
                <Image className="tel-g" src={`${IMG}/alpigo-options.webp`} alt="Choix des options d'un plat dans AlpiGo" width={480} height={1040} sizes="(min-width: 900px) 15vw, 36vw" />
                <Image className="tel-c" src={`${IMG}/alpigo-suivi.webp`} alt="Suivi de la livraison sur la carte dans AlpiGo" width={480} height={1040} sizes="(min-width: 900px) 18vw, 42vw" />
              </div>
            </div>
          </Case>
          <Case p={projets.neximmo}>
            <div className="case-capture">
              <Image src="/img/portfolio/neximmo.webp" alt="Tableau de bord de NexImmo : loyers encaissés, retards et logements" width={1600} height={900} sizes="(min-width: 900px) 55vw, 92vw" />
            </div>
          </Case>
          <Case p={projets.nexpay}>
            <div className="case-capture">
              <Image src="/img/portfolio/nexpay-tableau.webp" alt="Tableau de bord de Nexpay : volume encaissé et transactions" width={1600} height={900} sizes="(min-width: 900px) 40vw, 92vw" />
            </div>
          </Case>
        </div>
      </div>
    </section>
  );
}
