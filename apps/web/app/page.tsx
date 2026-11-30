import { SiteHeader } from "@/components/site/site-header";
import { HorsChamp } from "@/components/site/hors-champ";
import { Hero } from "@/components/site/hero";
import { Studio } from "@/components/site/studio";
import { Expertises } from "@/components/site/expertises";
import { Realisations } from "@/components/site/realisations";
import { Ia } from "@/components/site/ia";
import { Derriere } from "@/components/site/derriere";
import { Final } from "@/components/site/final";
import { SiteFooter } from "@/components/site/site-footer";
import { site } from "@/lib/site";

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    email: site.email,
    telephone: site.phone,
    description: site.description,
    address: { "@type": "PostalAddress", addressLocality: "Dakar", addressCountry: "SN" },
  },
];

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader />
      <main>
        <Hero />
        <Ia />
        <Studio />
        <Expertises />
        <Realisations />
        <Derriere />
        <Final />
      </main>
      <SiteFooter />
      <HorsChamp />
    </>
  );
}
