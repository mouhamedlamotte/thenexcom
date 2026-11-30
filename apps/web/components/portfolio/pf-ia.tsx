import { cl } from "./outils";

/** « IA et data » : à gauche un agent qui exécute une demande par MCP, à droite un pipeline de données. */
export function PfIa() {
  return (
    <section id="ia" className={cl("ia")} data-titre="IA et data">
      <div className={cl("c")}>
        <h2 className={cl("d titre-sec")}>
          IA <em>et data.</em>
        </h2>
        <div className={cl("ia-cotes")}>
          <article className={cl("ia-cote ia-agent")}>
            <h3>Agents IA et MCP</h3>
            <p>J&apos;ai écrit un serveur MCP de 19 outils : un agent pilote une application de facturation.</p>
            <div className={cl("ia-fil")} aria-hidden>
              <span className={cl("ia-moi")}>Relance les factures en retard</span>
              <span className={cl("ia-outils")}>
                ✓ list_invoices
                <br />✓ send_invoice_reminder × 3
              </span>
              <span className={cl("ia-lui")}>3 relances envoyées.</span>
            </div>
            <p className={cl("ia-pile")}>MCP · n8n · Ollama · Claude Code</p>
          </article>

          <article className={cl("ia-cote ia-data")}>
            <h3>Data engineering</h3>
            <p>Pipelines en temps réel et rapports chez Sonatel, gouvernance des données chez Jolof Mobility.</p>
            <svg className={cl("ia-flux")} viewBox="0 0 520 220" role="img" aria-label="Des sources collectées, indexées puis mises en graphique">
              <path className={cl("ia-fil-data")} d="M90 40C150 40 140 110 190 110M90 110H190M90 180C150 180 140 110 190 110M300 110H350" />
              <g className={cl("ia-boites")}>
                <rect x="6" y="20" width="84" height="40" rx="10" />
                <rect x="6" y="90" width="84" height="40" rx="10" />
                <rect x="6" y="160" width="84" height="40" rx="10" />
                <rect x="190" y="70" width="110" height="80" rx="14" />
              </g>
              <g className={cl("ia-noms")}>
                <text x="48" y="45">logs</text>
                <text x="48" y="115">API</text>
                <text x="48" y="185">xlsx</text>
                <text x="245" y="106">Elastic-</text>
                <text x="245" y="124">search</text>
              </g>
              <g className={cl("ia-barres")}>
                <rect x="354" y="110" width="30" height="80" rx="5" />
                <rect x="394" y="70" width="30" height="120" rx="5" />
                <rect x="434" y="90" width="30" height="100" rx="5" />
                <rect x="474" y="40" width="30" height="150" rx="5" />
              </g>
            </svg>
            <p className={cl("ia-pile")}>StreamSets · Elasticsearch · Kibana · Python · VBA</p>
          </article>
        </div>
      </div>
    </section>
  );
}
