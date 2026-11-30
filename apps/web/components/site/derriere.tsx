import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

/** Qui est derrière : le personnage de la DA (fond noir posé en mode « écran ») et le fondateur. */
export function Derriere() {
  return (
    <section id="equipe" className="derriere" data-titre="Qui est derrière">
      <div className="c">
        <div className="derriere-grille">
          <figure>
            <Image
              src="/img/personnage.webp"
              alt="Illustration de Mouhamed Lamotte, fondateur de nexcom, avec des annotations de construction sur ses vêtements"
              width={900}
              height={1125}
              sizes="(min-width: 820px) 440px, 90vw"
            />
          </figure>
          <div className="derriere-texte">
            <p className="ey">Qui est derrière</p>
            <h2 className="titre-sec">
              {site.legal.owner}, <em className="s">développeur.</em>
            </h2>
            <p className="txt">
              Full stack à Dakar. Applications web et mobiles, un bagage en data, et de l&apos;IA branchée sur les outils.
              Ses projets et son parcours sont dans son portfolio.
            </p>
            <Link className="btn btn-verre derriere-lien" href="/@mouhamedlamotte">
              Voir le portfolio
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
