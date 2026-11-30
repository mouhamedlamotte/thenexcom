import { ia } from "@/lib/content";
import { Chat } from "./ia-chat";
import { IaResume } from "./ia-resume";

/* Données d'exemple des démonstrations (fictives). Les outils MCP sont ceux d'une vraie application de facturation. */
const OUTILS = [
  "create_invoice",
  "list_invoices",
  "get_invoice_pdf",
  "send_invoice",
  "send_invoice_reminder",
  "send_payment_confirmation",
  "create_client",
  "list_clients",
  "update_client",
  "create_tax",
  "list_taxes",
  "test_mailing_connection",
];
const FICHE = [
  ["Locataire", "Fatou Sarr"],
  ["Logement", "B02 · Immeuble Liberté"],
  ["Début", "01/12/2026"],
  ["Loyer mensuel", "90 000 F"],
  ["Caution", "180 000 F"],
] as const;
const CHAINE = [
  ["quand", "Un paiement Wave arrive"],
  ["alors", "Le reçu est créé"],
  ["puis", "Il part sur WhatsApp"],
  ["puis", "La caisse est à jour"],
  ["le soir", "Tu reçois le point"],
] as const;

function Tete({ titre, texte }: { titre: string; texte: string }) {
  return (
    <div className="ia-tete">
      <h3>{titre}</h3>
      <p>{texte}</p>
    </div>
  );
}

const Points = () => (
  <>
    <i />
    <i />
    <i />
  </>
);

/** L'IA au premier plan : les cinq démonstrations visibles en descendant, sans onglets. */
export function Ia() {
  return (
    <section id="ia" className="ia" data-titre="IA">
      <div className="c ia-pile">
        <header className="ia-entete">
          <h2>
            L&apos;IA au centre
            <br />
            de ton <em className="s">produit.</em>
          </h2>
          <p className="ia-sous">{ia.accroche}</p>
          <nav aria-label="Ce que fait l'IA" className="ia-sommaire">
            <a href="#ia-agents">agents</a>
            <a href="#ia-automatisations">automatisations</a>
            <a href="#ia-mcp">mcp</a>
            <a href="#ia-clients">assistant client</a>
            <a href="#ia-documents">documents</a>
          </nav>
        </header>

        <IaResume />

        <div className="ia-demos">
          <article id="ia-agents" className="ia-demo">
            <Tete {...ia.agents} />
            <Chat />
          </article>

          <article id="ia-automatisations" className="ia-demo">
            <Tete {...ia.automatisations} />
            <div className="ia-flux">
              <ol>
                {CHAINE.map(([quand, quoi], i) => (
                  <li key={quoi} style={{ "--k": i } as React.CSSProperties}>
                    <code>{quand}</code>
                    <b>{quoi}</b>
                  </li>
                ))}
              </ol>
              <span className="ia-tirets" aria-hidden />
              <p>Et aussi : relance des impayés, rappel de rendez-vous, rapport hebdomadaire, reprise d&apos;un fichier.</p>
            </div>
          </article>

          <article id="ia-mcp" className="ia-demo">
            <Tete {...ia.mcp} />
            <div className="ia-mcp">
              <div className="ia-client">
                <b>Ton assistant IA</b>
                <span>Claude et les autres clients MCP</span>
              </div>
              <span className="ia-tirets" aria-hidden />
              <div className="ia-serveur">
                <p>serveur mcp · outils d&apos;une application de facturation</p>
                <ul>
                  {OUTILS.map((o, i) => (
                    <li key={o} style={{ "--k": i } as React.CSSProperties}>
                      {o}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>

          <article id="ia-clients" className="ia-demo ia-duo">
            <Tete {...ia.clients} />
            <div className="ia-chat" role="img" aria-label="L'assistant répond à un client le soir et prend sa réservation">
              <small>whatsapp · 22 h 14</small>
              <p className="lui">Bonsoir, vous êtes ouverts dimanche ?</p>
              <p className="elle">Bonsoir ! Oui, de 10 h à 18 h. Vous voulez réserver ?</p>
              <p className="lui">Oui, à 15 h pour des tresses.</p>
              <p className="elle">C&apos;est noté pour dimanche 15 h. Je vous envoie un rappel le matin.</p>
              <p className="elle ia-ecrit">
                <Points />
              </p>
            </div>
          </article>

          <article id="ia-documents" className="ia-demo ia-duo inverse">
            <Tete {...ia.documents} />
            <div className="ia-doc" role="img" aria-label="Le preneur, le logement, la date, le loyer et la caution sont lus dans un contrat de bail et rangés dans une fiche">
              <div className="feuilles">
                <span className="feuille-dessous" />
                <div className="feuille">
                  <div className="bail">
                    <div className="bail-tete">
                      <span className="bail-marque">
                        <i />
                        Immeuble Liberté
                      </span>
                      <span>Réf. BL-2026-B02</span>
                    </div>
                    <h4>Contrat de bail</h4>
                    <p className="bail-sous">À usage d&apos;habitation · Dakar</p>
                    <div className="bail-parties">
                      <div>
                        <small>Bailleur</small>
                        <b>M. Abdou Fall</b>
                      </div>
                      <div>
                        <small>Preneur</small>
                        <b className="champ c1">Mme Fatou Sarr</b>
                      </div>
                    </div>
                    <dl>
                      <div>
                        <dt>Logement</dt>
                        <dd className="champ c2">B02 · 2 chambres</dd>
                      </div>
                      <div>
                        <dt>Prise d&apos;effet</dt>
                        <dd className="champ c3">1er décembre 2026</dd>
                      </div>
                      <div>
                        <dt>Loyer mensuel</dt>
                        <dd className="champ c4">90 000 F CFA</dd>
                      </div>
                      <div>
                        <dt>Dépôt de garantie</dt>
                        <dd className="champ c5">180 000 F CFA</dd>
                      </div>
                    </dl>
                    <p>
                      <b>Article 1.</b> Le bail est consenti pour un an, renouvelable. Le loyer est payable d&apos;avance, au plus
                      tard le 5 de chaque mois, contre reçu.
                    </p>
                    <p>
                      <b>Article 2.</b> Le dépôt de garantie est restitué en fin de bail, déduction faite des sommes dues.
                    </p>
                    <p>
                      <b>Article 3.</b> L&apos;eau et l&apos;électricité sont à la charge du preneur, qui entretient le logement et le rend
                      dans l&apos;état où il l&apos;a reçu.
                    </p>
                    <div className="bail-signatures">
                      <div>
                        <span>A. Fall</span>
                        <small>Le bailleur</small>
                      </div>
                      <div>
                        <span>F. Sarr</span>
                        <small>Le preneur</small>
                      </div>
                    </div>
                  </div>
                </div>
                <span className="feuille-nom">
                  <svg viewBox="0 0 24 24">
                    <path d="M6 2h8l5 5v15H6zM14 2v5h5" />
                  </svg>
                  contrat-bail-B02.pdf
                </span>
              </div>
              <div className="ia-fiche">
                <small>Fiche créée dans ton outil</small>
                <dl>
                  {FICHE.map(([champ, valeur], i) => (
                    <div key={champ} className={`champ c${i + 1}`}>
                      <svg viewBox="0 0 20 20">
                        <path d="M3 10l5 5 9-10" />
                      </svg>
                      <dt>{champ}</dt>
                      <dd>{valeur}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
