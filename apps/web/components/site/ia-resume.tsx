import { ia } from "@/lib/content";

/** Sur téléphone : « ton produit » au centre, les cinq usages de l'IA branchés dessus. */
export function IaResume() {
  return (
    <div className="ia-plan">
      {/* les fils vont du milieu du cœur au milieu de chaque usage (les blocs les recouvrent) : toujours branchés */}
      <svg className="ia-fils" viewBox="0 0 358 540" preserveAspectRatio="none" aria-hidden>
        <path d="M179 270V48M179 270C85 270 85 230 85 160M179 270C273 270 273 230 273 160M179 270C85 270 85 330 85 435M179 270C273 270 273 330 273 435" />
      </svg>
      <div className="ia-coeur" aria-hidden>
        <svg viewBox="220 220 560 560">
          <polygon points="220,220 343.2,220 516.8,500 343.2,780 220,780 393.6,500" />
          <polygon points="780,220 656.8,220 483.2,500 656.8,780 780,780 606.4,500" />
        </svg>
        <span>ton produit</span>
      </div>
      <ul>
        {ia.resume.map((u) => (
          <li key={u.id} className={`ia-noeud-${u.id}`}>
            <b>{u.nom}</b>
            <span>{u.texte}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
