"use client";

import { useState } from "react";
import { site, whatsappQuote } from "@/lib/site";
import { XNext } from "./x-next";

/** Appel final. Le x de droite est celui du héros, en « >> » (next) d'abord. */
export function Final() {
  const [next, setNext] = useState(false);

  return (
    <section id="contact" className="final" data-titre="Contact">
      <div className="c final-grille">
        <div>
          <h2>
            Et toi, c&apos;est quoi <br />
            ton <em className="s">next ?</em>
          </h2>
          <p className="txt">
            Tu racontes, on te dit ce qu&apos;on construirait et en combien de temps.
          </p>
          <div
            className="actions"
            onPointerEnter={() => setNext(true)}
            onPointerLeave={() => setNext(false)}
            onFocus={() => setNext(true)}
            onBlur={() => setNext(false)}
          >
            <a className="btn btn-cor" href={whatsappQuote} target="_blank" rel="noopener">
              Écrire sur WhatsApp
            </a>
            <a className="btn btn-verre" href={`mailto:${site.email}`}>
              Envoyer un e-mail
            </a>
          </div>
          <div className="coord">
            <span>
              Téléphone <b>{site.phone}</b>
            </span>
            <span>
              E-mail <b>{site.email}</b>
            </span>
          </div>
        </div>
        <XNext next={next} />
      </div>
    </section>
  );
}
