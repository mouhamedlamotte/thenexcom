import { Logo } from "@repo/ui/components/brand/logo";
import { nav, site, whatsappQuote } from "@/lib/site";

const Icone = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden>
    <path d={d} />
  </svg>
);

const contacts = [
  { nom: "WhatsApp et téléphone", valeur: site.phone, href: whatsappQuote, d: "M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.6A8.4 8.4 0 1 1 21 11.5z" },
  { nom: "E-mail", valeur: site.email, href: `mailto:${site.email}`, d: "M3 6h18v12H3zM3 7l9 7 9-7" },
  { nom: "GitHub", valeur: "mouhamedlamotte", href: site.github, d: "M9 19c-4 1.3-4-2-6-2m12 5v-3.5a3 3 0 0 0-.9-2.4c3-.3 6.1-1.5 6.1-6.6a5 5 0 0 0-1.4-3.6 4.7 4.7 0 0 0-.1-3.5s-1.1-.3-3.7 1.4a12.6 12.6 0 0 0-6.6 0C5.8 2.1 4.7 2.4 4.7 2.4a4.7 4.7 0 0 0-.1 3.5 5 5 0 0 0-1.4 3.6c0 5 3.1 6.3 6.1 6.6a3 3 0 0 0-.9 2.4V22" },
];

const produits = [
  { nom: "Salonify", href: "https://salonify.sn" },
  { nom: "NexImmo", href: "https://neximmo.thenexcom.com" },
  { nom: "Nexpay", href: "https://nexpay.thenexcom.com" },
];

const externe = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {});

/**
 * Pied de page : les moyens de nous joindre en grandes lignes, puis le nom en très grand,
 * dont le x devient « >> » (next).
 */
export function SiteFooter() {
  return (
    <footer className="pied">
      <div className="c">
        <div className="pied-haut">
          <ul className="pied-contacts">
            {contacts.map((c) => (
              <li key={c.nom}>
                <a href={c.href} {...externe(c.href)}>
                  <Icone d={c.d} />
                  <span>
                    <small>{c.nom}</small>
                    <b>{c.valeur}</b>
                  </span>
                  <i aria-hidden>»</i>
                </a>
              </li>
            ))}
          </ul>
          <nav className="pied-nav" aria-label="Pied de page">
            <div>
              <small>La page</small>
              {nav.map((n) => (
                <a key={n.href} href={n.href}>
                  {n.label}
                </a>
              ))}
            </div>
            <div>
              <small>Produits</small>
              {produits.map((p) => (
                <a key={p.nom} href={p.href} {...externe(p.href)}>
                  {p.nom}
                </a>
              ))}
            </div>
          </nav>
        </div>

        <a href="#accueil" className="pied-marque" aria-label="nexcom, retour en haut">
          <Logo title="" />
        </a>

        <div className="pied-bas">
          <span>
            © {new Date().getFullYear()} {site.legal.name}
          </span>
          <span>Agence de développement · {site.city}</span>
        </div>
      </div>
    </footer>
  );
}
