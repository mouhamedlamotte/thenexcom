/* eslint-disable @next/next/no-img-element */
import { adresses, expertises, type Expertise } from "@/lib/content";

const IMG = "/img/expertises";

const Img = ({ src, cl }: { src: string; cl?: string }) => <img className={cl} src={src} alt="" loading="lazy" />;

/**
 * Le visuel de chaque expertise (décoratif) : de vrais écrans quand ils existent, des exemples sinon.
 * Tout est positionné en cqw pour garder la même composition à toutes les largeurs.
 */
function Contenu({ id }: { id: Expertise["id"] }) {
  switch (id) {
    case "mobile":
      return (
        <>
          <Img cl="tel-g" src={`${IMG}/alpigo-options.webp`} />
          <Img cl="tel-d" src={`${IMG}/alpigo-livreur.webp`} />
          <div className="tel-c">
            <Img src={`${IMG}/alpigo-suivi.webp`} />
            {/* le livreur suit le trajet de la capture, du restaurant à la maison */}
            <svg viewBox="0 0 480 1040" className="livreur">
              <circle r="13">
                <animateMotion dur="6s" repeatCount="indefinite" path="M295 512L227 594L186 569L292 305L209 262L169 164L202 150L222 185" />
              </circle>
            </svg>
          </div>
          <p className="notif">Ta commande est en route</p>
        </>
      );
    case "logiciel":
      return (
        <>
          <Img cl="lg-dash" src="/img/dashboard.webp" />
          <Img cl="lg-tel" src="/img/ecran-caisse.webp" />
          <p className="notif">+ 5 000 F · Coupe et barbe</p>
        </>
      );
    case "web":
      return (
        <div className="web-fen">
          <div className="web-barre">
            <i />
            <i />
            <i />
            <span>salonify.sn</span>
          </div>
          <div className="web-vue">
            <Img src={`${IMG}/salonify-site.webp`} />
          </div>
        </div>
      );
    case "paiement":
      return (
        <>
          <Img cl="py-fond" src="/img/portfolio/nexpay-tableau.webp" />
          <div className="py-recu">
            <i />
            <span>
              <b>+ 25 000 F reçus</b>
              <small>Wave · commande 1042 · à l&apos;instant</small>
            </span>
          </div>
          <span className="py-fleche">↓</span>
          <div className="py-msg">
            <small>WHATSAPP · ENVOYÉ SEUL</small>
            Merci Aïda ! Votre paiement de 25 000 F est bien reçu. Voici votre reçu.
          </div>
        </>
      );
    case "design":
      return (
        <div className="ds">
          <div className="ds-logo">
            <Img src={`${IMG}/salonify-mark.png`} />
            <span>
              alonify<i>.</i>
            </span>
          </div>
          {/* la maquette filaire est balayée et devient l'écran réel, en boucle */}
          <div className="ds-scene">
            <small>De la maquette à l&apos;écran</small>
            <div className="ds-bascule">
              <div className="fil">
                <i className="t" />
                <i className="g" />
                <i className="l" />
                <i className="l" />
                <i className="l" />
                <i className="b" />
              </div>
              <div className="ds-reel">
                <Img src="/img/ecran-caisse.webp" />
              </div>
              <span className="ds-barre" />
            </div>
          </div>
          <div className="ds-couleurs">
            {["#D95826", "#0F0F0F", "#F8F6F0", "#1C1C1C"].map((c) => (
              <span key={c} style={{ background: c, color: c === "#F8F6F0" || c === "#D95826" ? "#0F0F0F" : "#F0F0F0" }}>
                {c}
              </span>
            ))}
          </div>
          <div className="ds-typo">
            <b>Aa</b>
            <span>
              Fraunces
              <br />
              <em>DM Sans</em>
            </span>
          </div>
        </div>
      );
    case "suivi":
      return (
        <div className="jr">
          <small>UNE JOURNÉE DE SUIVI</small>
          {[
            ["02:00", "Sauvegarde de la nuit", "faite"],
            ["07:12", "Certificat HTTPS", "renouvelé"],
            ["09:40", "Ta question sur WhatsApp", "répondue"],
            ["11:05", "Correction demandée", "en ligne"],
            ["16:00", "Formation de l'équipe", "prévue"],
          ].map(([heure, quoi, etat]) => (
            <div key={heure}>
              <time>{heure}</time>
              <span>{quoi}</span>
              <b className={etat === "prévue" ? "bientot" : undefined}>{etat}</b>
            </div>
          ))}
        </div>
      );
  }
}

const LIENS: Partial<Record<Expertise["id"], keyof typeof adresses>> = {
  mobile: "alpigo",
  logiciel: "salonify",
  web: "salonify",
  paiement: "nexpay",
  design: "salonify",
};

/** Le visuel : quand il montre une application, il y mène (cadre pointillé au survol). */
function Visuel({ id }: { id: Expertise["id"] }) {
  const cle = LIENS[id];
  const dedans = (
    <div className="vis-in" aria-hidden>
      <Contenu id={id} />
    </div>
  );
  if (!cle) return <div className={`vis vis-${id}`}>{dedans}</div>;
  const a = adresses[cle];
  return (
    <a className={`vis vis-${id} ouvrir`} href={a.href} target="_blank" rel="noopener" aria-label={`Ouvrir ${a.nom}`}>
      {dedans}
      <span className="ouvrir-nom" aria-hidden>
        {a.nom} »
      </span>
    </a>
  );
}

/** Les expertises : des rangées alternées, chaque visuel en grand, rien d'épinglé. */
export function Expertises() {
  return (
    <section id="expertises" className="expertises" data-titre="Expertises">
      <div className="c">
        <div className="tete-sec">
          <div>
            <p className="ey">Nos expertises</p>
            <h2 className="titre-sec">
              Ce qu&apos;on sait faire, <em className="s">écran à l&apos;appui.</em>
            </h2>
          </div>
          <p className="intro">Du design à la mise en ligne, puis le suivi. Une seule expertise, ou tout le chemin.</p>
        </div>
        <div className="exp-rangs">
          {expertises.map((e) => (
            <article key={e.id} className="exp-rang">
              <div className="exp-texte">
                <p className="etiq">{e.etiquette}</p>
                <h3>{e.titre}</h3>
                <p>{e.texte}</p>
                <p className="mots">{e.mots}</p>
              </div>
              <Visuel id={e.id} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
