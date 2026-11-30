"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Chevrons, cl } from "./outils";

/**
 * Les projets mis en avant : Salonify (le produit), NexImmo (le sur-mesure), AlpiGo (en freelance) et Nexpay
 * (l'open source). Écran à gauche, puis à droite, en alternance.
 * Rien n'apparaît au défilement ; l'écran s'incline seulement un peu sous la souris.
 */
export function PfProjets() {
  return (
    <section id="projets" className={cl("projets")} data-titre="Projets">
      <div className={cl("c")}>
        <h2 className={cl("d titre-sec")}>
          Mes <em>projets.</em>
        </h2>

        <Projet>
          <Fenetre href="https://salonify.sn" adresse="salonify.sn">
            <Image
              src="/img/dashboard.webp"
              alt="Tableau de bord web de Salonify : revenus du mois, modes de paiement, prestations et classement de l'équipe"
              width={1400}
              height={788}
              sizes="(min-width: 900px) 720px, 92vw"
            />
          </Fenetre>
          <Image
            className={cl("tel-sur")}
            src="/img/ecran-caisse.webp"
            alt="Caisse du jour dans l'app Salonify Pro"
            width={560}
            height={1223}
            sizes="180px"
          />
          <>
            <p className={cl("meta")} style={k(0)}>
              SaaS · 2026 · en ligne
            </p>
            <h3 className={cl("d")} style={k(1)}>
              Salonify
            </h3>
            <p className={cl("txt")} style={k(2)}>
              La caisse, l&apos;équipe et les commissions des salons de coiffure, barbershops et instituts. Une app mobile pour
              l&apos;équipe, un tableau de bord pour le gérant, des abonnements chaque mois.
            </p>
            <div className={cl("puces")} style={k(3)}>
              {["NestJS", "Next.js", "PostgreSQL", "Keycloak", "Flutter"].map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <a className={cl("lien")} href="https://salonify.sn" target="_blank" rel="noopener" style={k(4)}>
              salonify.sn
            </a>
          </>
        </Projet>

        <Projet inverse>
          <Fenetre href="https://neximmo.thenexcom.com" adresse="neximmo.thenexcom.com">
            <Image
              src="/img/portfolio/neximmo.webp"
              alt="Tableau de bord NexImmo : encaissé du mois, loyers en retard, logements occupés, encaissements sur 12 mois"
              width={1600}
              height={900}
              sizes="(min-width: 900px) 720px, 92vw"
            />
          </Fenetre>
          {null}
          <>
            <span className={cl("sur-mesure")} style={k(0)}>
              <Chevrons />
              Fait sur mesure
            </span>
            <h3 className={cl("d")} style={k(1)}>
              NexImmo
            </h3>
            <p className={cl("txt")} style={k(2)}>
              Pour une propriétaire de Dakar qui gérait tout son immeuble à la main. Pas un logiciel générique : le sien,
              construit à partir de son immeuble et de sa façon de faire.
            </p>
            <ul className={cl("precis")} style={k(3)}>
              <li>Ses étages et ses pièces, avec leurs vrais noms</li>
              <li>Qui a payé, qui est en retard, avec un reçu à chaque paiement</li>
              <li>Ses rappels qui partent seuls sur WhatsApp</li>
              <li>Son fichier Excel repris tel quel</li>
            </ul>
            <p className={cl("meta")} style={k(4)}>
              Gestion locative · sur mesure
            </p>
            <a className={cl("lien")} href="https://neximmo.thenexcom.com" target="_blank" rel="noopener" style={k(5)}>
              neximmo.thenexcom.com
            </a>
          </>
        </Projet>

        <Projet>
          <Fenetre href="https://alpigo.fr" adresse="alpigo.fr">
            <Image
              src="/img/portfolio/alpigo-tableau.webp"
              alt="Tableau de bord restaurant d'AlpiGo : commandes, chiffre d'affaires, panier moyen"
              width={1600}
              height={900}
              sizes="(min-width: 900px) 720px, 92vw"
            />
          </Fenetre>
          <Image
            className={cl("tel-sur")}
            src="/img/expertises/alpigo-suivi.webp"
            alt="Suivi d'une livraison sur la carte dans l'app AlpiGo"
            width={480}
            height={1040}
            sizes="180px"
          />
          <>
            <p className={cl("meta")} style={k(0)}>
              Freelance · app pour un client
            </p>
            <h3 className={cl("d")} style={k(1)}>
              AlpiGo
            </h3>
            <p className={cl("txt")} style={k(2)}>
              Une marketplace de livraison de repas : applications client et livreur, back-offices web.
            </p>
            <ul className={cl("precis")} style={k(3)}>
              <li>Paiement Stripe</li>
              <li>Attribution des livreurs</li>
              <li>Géorepérage</li>
            </ul>
            <div className={cl("puces")} style={k(4)}>
              {["Flutter", "Next.js", "NestJS", "PostgreSQL", "Redis", "Terraform"].map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <a className={cl("lien")} href="https://alpigo.fr" target="_blank" rel="noopener" style={k(5)}>
              alpigo.fr
            </a>
          </>
        </Projet>

        <Projet inverse>
          <Fenetre href="https://nexpay.thenexcom.com" adresse="nexpay.thenexcom.com">
            <Image
              src="/img/portfolio/nexpay-tableau.webp"
              alt="Maquette du tableau de bord Nexpay : montants encaissés, répartition entre Wave et Orange Money, dernières transactions"
              width={1600}
              height={900}
              sizes="(min-width: 900px) 720px, 92vw"
            />
          </Fenetre>
          {null}
          <>
            <p className={cl("meta")} style={k(0)}>
              Open source · paiement mobile · 2025
            </p>
            <h3 className={cl("d")} style={k(1)}>
              Nexpay
            </h3>
            <p className={cl("txt")} style={k(2)}>
              Accepter Wave et Orange Money sans passer par un intermédiaire. Une instance à toi, un tableau de bord en
              temps réel, des webhooks signés, une API REST. Plusieurs projets sur un seul serveur.
            </p>
            <div className={cl("puces")} style={k(3)}>
              {["NestJS", "Next.js", "PostgreSQL", "Redis", "Docker"].map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <div className={cl("liens-projet")} style={k(4)}>
              <a className={cl("lien")} href="https://nexpay.thenexcom.com" target="_blank" rel="noopener">
                Documentation
              </a>
              <a className={cl("lien")} href="https://github.com/mouhamedlamotte/nexpay" target="_blank" rel="noopener">
                Code source
              </a>
            </div>
          </>
        </Projet>
      </div>
    </section>
  );
}

const k = (n: number) => ({ "--k": n }) as React.CSSProperties;

/** La capture dans une fenêtre de navigateur : un clic ouvre le projet. */
function Fenetre({ href, adresse, children }: { href: string; adresse: string; children: React.ReactNode }) {
  return (
    <a className={cl("cadre")} href={href} target="_blank" rel="noopener" aria-label={`Ouvrir ${adresse}`}>
      <span className={cl("cadre-barre")} aria-hidden>
        <i />
        <i />
        <i />
        <span>{adresse}</span>
      </span>
      <span className={cl("cadre-ecran")}>{children}</span>
    </a>
  );
}

/** Un projet : enfants = [écran, élément posé dessus, infos]. */
function Projet({ inverse = false, children }: { inverse?: boolean; children: [React.ReactNode, React.ReactNode, React.ReactNode] }) {
  const scene = useRef<HTMLDivElement>(null);
  const [ecran, dessus, infos] = children;

  useEffect(() => {
    const sc = scene.current;
    if (!sc) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cadre = sc.querySelector<HTMLElement>(`.${cl("cadre")}`);
    const bouge = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !cadre) return;
      const r = sc.getBoundingClientRect();
      const rx = ((e.clientX - r.left) / r.width - 0.5) * 6;
      const ry = -((e.clientY - r.top) / r.height - 0.5) * 5;
      cadre.style.transform = `rotateY(${rx}deg) rotateX(${ry}deg)`;
    };
    const sort = () => {
      if (cadre) cadre.style.transform = "";
    };
    sc.addEventListener("pointermove", bouge);
    sc.addEventListener("pointerleave", sort);
    return () => {
      sc.removeEventListener("pointermove", bouge);
      sc.removeEventListener("pointerleave", sort);
    };
  }, []);

  return (
    <article className={cl("projet", inverse && "inverse")}>
      <div ref={scene} className={cl("scene")}>
        {ecran}
        {dessus}
      </div>
      <div className={cl("infos")}>{infos}</div>
    </article>
  );
}
