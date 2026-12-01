import { Fragment } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Logo, LogoMark } from "@repo/ui/components/brand/logo";
import { Partager } from "@/components/bio/partager";
import s from "@/components/bio/bio.module.css";
import { bio } from "@/lib/bio";
import { portfolio } from "@/lib/portfolio";

const description = "Mouhamed Lamotte, développeur à Dakar : mon portfolio, The nexcom, Salonify et mes réseaux.";

export const metadata: Metadata = {
  title: { absolute: "Mouhamed Lamotte · liens" },
  description,
  alternates: { canonical: bio.chemin },
  openGraph: { type: "profile", title: "Mouhamed Lamotte · liens", description, url: bio.chemin },
};

const PERSO = "/img/personnage.webp";

/** Icônes des réseaux, dans l'ordre d'affichage. */
const ICONES: Record<string, React.ReactNode> = {
  LinkedIn: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 10.5V17" />
      <path d="M8 7.2v.01" />
      <path d="M12 17v-6.5" />
      <path d="M12 13.5a2.5 2.5 0 0 1 5 0V17" />
    </>
  ),
  Instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5v.01" />
    </>
  ),
  X: (
    <>
      <path d="M4 4h4.5L20 20h-4.5z" />
      <path d="M19.5 4l-6.6 7.4" />
      <path d="M4.5 20l6.6-7.4" />
    </>
  ),
  GitHub: (
    <>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </>
  ),
  "E-mail": (
    <>
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
      <path d="M3 7l9 6 9-6" />
    </>
  ),
};
const ORDRE = ["LinkedIn", "Instagram", "X", "GitHub", "E-mail"];

/**
 * Page de liens (linktree) de Mouhamed, sur /bio (et /linktree, qui redirige ici).
 * Maquette : claude.ai/artifact/1mqJs83EjpG1kMErxLWcFz. Textes dans lib/bio.ts.
 */
export default function BioPage() {
  const { liens } = bio;
  const reseaux = [...bio.reseaux].sort((a, b) => ORDRE.indexOf(a.nom) - ORDRE.indexOf(b.nom));

  return (
    <div className={s.page}>
      <div className={s.grille}>
        <header className={s.profil}>
          <Image className={s.perso} src={PERSO} alt="" width={336} height={420} sizes="336px" priority />

          <div className={s.barre}>
            <LogoMark className={s.marque} title="nexcom" />
            <span className={s.etiquette}>{portfolio.pseudo}</span>
            <Partager className={s.rond} />
          </div>

          <div className={s.coteV} aria-hidden>
            <i />
            <b />
            <span>300 px</span>
            <b />
            <i />
          </div>

          <div className={s.tete}>
            <div className={s.avatar}>
              <div className={s.cote} aria-hidden>
                <i />
                <b />
                112
                <b />
                <i />
              </div>
              <div className={s.rondPhoto}>
                <Image src={PERSO} alt="Mouhamed Lamotte, dessiné" width={540} height={675} sizes="540px" priority />
              </div>
            </div>
            <p className={s.note}>{bio.note}</p>
          </div>

          <div className={s.identite}>
            <h1 className={s.nom}>
              <span>Mouhamed</span>
              <em>Lamotte.</em>
            </h1>
            <p className={s.titrePro}>
              {bio.titre.map((partie, i) => (
                <Fragment key={partie}>
                  {i > 0 && " "}
                  <span className={s.partieTitre}>
                    {partie}
                    {i < bio.titre.length - 1 && <span className={s.barreTitre} aria-hidden>{" |"}</span>}
                  </span>
                </Fragment>
              ))}
            </p>
            <p className={`${s.lieu} ${s.etiquette}`}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
                <circle cx="12" cy="9.5" r="2.5" />
              </svg>
              {bio.lieu}
            </p>
            <ul className={s.reseaux}>
              {reseaux.map((r) => (
                <li key={r.nom}>
                  <a
                    className={s.rond}
                    href={r.href}
                    aria-label={r.nom}
                    {...(r.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      {ICONES[r.nom]}
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </header>

        <main className={s.liens}>
          <h2 className={`${s.titreLiens} ${s.etiquette}`}>Module 01 · Liens</h2>

          <div className={s.cartes}>
            <Link href={liens.portfolio.href} className={`${s.carte} ${s.cPortfolio}`}>
              <Image className={`${s.pfPerso} ${s.cap}`} src={PERSO} alt="" width={240} height={300} sizes="240px" />
              <span className={`${s.arobase} ${s.cap}`} aria-hidden>
                @
              </span>
              <span className={s.texte}>
                <span className={s.etiquette}>{liens.portfolio.etiquette}</span>
                <span className={s.titre}>{liens.portfolio.titre}</span>
                <span className={s.desc}>{liens.portfolio.texte}</span>
                <span className={s.adresse}>
                  {liens.portfolio.adresse} <span aria-hidden>»</span>
                </span>
              </span>
            </Link>

            <Link href={liens.nexcom.href} className={`${s.carte} ${s.cNexcom}`}>
              <span className={s.texte}>
                <span className={s.etiquette}>{liens.nexcom.etiquette}</span>
                <span className={s.logoNexcom}>
                  <Logo title="The nexcom" />
                </span>
                <span className={s.desc}>{liens.nexcom.texte}</span>
              </span>
              <Image
                className={`${s.capture} ${s.cap}`}
                src={liens.nexcom.image}
                alt="Le site thenexcom.com"
                width={1200}
                height={675}
                sizes="(min-width: 960px) 330px, 300px"
              />
              <span className={s.fleche} aria-hidden>
                »
              </span>
            </Link>

            <a href={liens.salonify.href} target="_blank" rel="noopener" className={`${s.carte} ${s.cSalonify}`}>
              <span className={s.texte}>
                <span className={s.etiquette}>{liens.salonify.etiquette}</span>
                <span className={s.salonifyNom}>
                  <Image src={liens.salonify.logo} alt="" width={42} height={42} />
                  <span className={s.titre}>{liens.salonify.titre}</span>
                </span>
                <span className={s.desc}>{liens.salonify.texte}</span>
              </span>
              <Image
                className={`${s.capture} ${s.cap}`}
                src={liens.salonify.image}
                alt="Le tableau de bord de Salonify"
                width={1400}
                height={788}
                sizes="(min-width: 960px) 360px, 330px"
              />
              <span className={s.fleche} aria-hidden>
                »
              </span>
            </a>
          </div>
        </main>
      </div>

      <footer className={s.pied}>
        <Logo title="nexcom" />
        <div className={`${s.piedLigne} ${s.etiquette}`}>
          <span>© {new Date().getFullYear()}</span>
          <span>Fait à Dakar</span>
        </div>
      </footer>
    </div>
  );
}
