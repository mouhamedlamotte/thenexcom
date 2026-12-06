# CLAUDE.md

Contexte pour travailler sur ce dépôt avec Claude Code.

## Le projet

**The Nexcom** (nexcom) est l'agence de développement de Mouhamed Lamotte (undefined.dev), à Dakar : sites, apps, SaaS, intégration Orange Money / Wave / carte. Entreprise individuelle : RCCM SN.DKR.2026.A.40513, NINEA 013460514 (voir `docs/entreprise.md`). Produit phare : Salonify (gestion de salons de coiffure).

Ce dépôt (pnpm + Turborepo) contient le site public `apps/web` (Next.js 16, App Router, Tailwind CSS 4) et le paquet partagé `packages/ui`. Le portfolio personnel de Mouhamed y vit aussi, sur `/@mouhamedlamotte`.

## DA « Sur mesure »

Direction artistique validée le 12/11/2026. Elle a remplacé la DA v1 (cobalt / papier / Bricolage Grotesque / vouvoiement) : tokens dans `packages/ui/src/styles/globals.css`, landing réécrite dans `apps/web/components/site/`.

À lire avant toute modification visuelle :
1. `docs/da/README.md` : le guide de marque (logo, couleurs, typo, marques du plan, personnage, ton).
2. `docs/da/tokens.json` et `docs/da/tokens.css` : les tokens. `tokens.json` est la source de vérité.
3. `docs/maquettes/landing-nexcom.md` : la maquette validée de la landing, section par section, avec la mécanique d'animation.
4. `docs/maquettes/portfolio-mouhamed.md` : la maquette du portfolio (à retravailler).
5. `docs/artefacts/` : copie de tous les artefacts de travail (canvas, design system) et aperçus PNG dans `docs/artefacts/apercus/`. Les pistes de la page « Explorations » sont abandonnées.

### Règles de la nouvelle DA

- Fond `nuit` #0C1029, texte `craie` #EEF1F8, secondaire `ardoise` #8C93BF, un seul accent `corail` #F2604A. `indigo`, `beurre`, `menthe` en appoint.
- Instrument Serif (titres, jamais sous 64 px, mot fort en italique corail), Hanken Grotesk (texte, étiquettes en majuscules 0.16em), Reenie Beanie (une note à la main par écran). Polices auto-hébergées via `@fontsource`, comme aujourd'hui.
- Logo : `nexcom`, le x formé de deux chevrons corail `><` qui se chevauchent. Utiliser les SVG de `docs/da/logo/`, ne jamais écrire le x avec une police.
- Marques du plan : pointillés de construction, cotes en vraies unités, étiquettes « MODULE 03 · … », trait corail pour l'annotation importante.
- Ton : tutoiement, phrases courtes, autodérision côté perso, concret côté agence. **Aucun vocabulaire de couture** (tailleur, coudre, patron, retouche…) : nexcom est une agence de développement. « Sur mesure » reste.
- Pas de sections empilées banales : chaque section a son geste (voir la maquette).
- Contraste 4.5:1 minimum pour le texte, `prefers-reduced-motion` respecté.

### Landing v2 (validée le 25/11/2026)

La landing a évolué par rapport à la maquette « Sur mesure » ci-dessus (prototype : https://claude.ai/artifact/5xxthvaf5fGF42CkK2Dqws) :
- Tout en sombre : nuit #0C1029, indigo #121A4A (héros, réalisations, appel final), bleu nuit #171F55 (studio, méthode). Aucune section claire.
- Titres en **Instrument Sans** 500 (`@fontsource/instrument-sans`), mot fort en Instrument Serif italique corail, texte en Hanken Grotesk.
- Héros : grille en perspective + le x du logo en 3D (`three`, chargé à la demande dans `components/site/hero-scene.tsx`), qui se retourne en « >> » et fonce : c'est le « next ». Menu en capsule indigo détachée.
- Sections d'origine remplacées par la revue du 30/11/2026 (ci-dessous). Styles en CSS simple dans `app/globals.css`, textes dans `lib/content.ts`.
- Règles demandées par Mouhamed : **aucun prix sur le site**, **pas de faux scroll** (rien d'épinglé ni piloté par le défilement), pas de murs de cartes.
- À fournir : liens LinkedIn / Instagram, vraies captures NexImmo et Nexpay (dessinées en code avec des données fictives).

### Revue du 30/11/2026

Maquette : https://claude.ai/artifact/JBdZozaBBwcESbekR8JKbc. Sections : héros, IA, studio, expertises, réalisations, qui est derrière, appel final. **Plus de méthode ni de FAQ** (elles reprenaient les conditions propres à NexImmo).
- Studio : une seule phrase (« Tu connais ton métier… »), sans produit ni chiffre. Ne pas mettre en avant « un seul interlocuteur » ni l'appel de 15 minutes.
- Expertises : six rangées alternées, chaque visuel en grand. Pas de liste numérotée, de barre de progression ni de panneau collé.
- Réalisations : bento, Salonify en vedette à côté d'AlpiGo, puis NexImmo et Nexpay. Vraie capture NexImmo (compte d'essai) ; captures AlpiGo tirées de `~/Videos/alpigo-presentation/_build/video/assets` : ne jamais publier celles qui montrent une adresse, un téléphone ou un e-mail.
- IA, au premier plan juste après le héros (« L'IA au centre de ton produit. », sans surtitre ni icône) : agents, automatisations (n8n), MCP, assistant client, lecture de documents, tout visible et animé, sans onglets. Les noms d'outils MCP viennent de nexcom-invoice ; les données sont fictives.
- Les deux x 3D (héros et appel final) partagent matière et lumières : `components/site/x-3d.ts`. Pas de halo derrière celui du bas.
- Animations : **pas d'apparitions au défilement** (jugées vues et revues), mais les visuels **vivent** en boucle (livreur sur la carte, page qui défile, maquette qui devient écran, notifications dans le bento ; pause hors écran, `hors-champ.tsx`). Au survol, seulement « » » sur les boutons corail (la loupe à viseur a été retirée à la demande de Mouhamed).
- Agent (revu le 06/12/2026, maquette https://claude.ai/artifact/LKxkrkC21V18GW93fMbt1U, piste A) : `ia-chat.tsx`, conversation **sans boîte** à gauche, « ton logiciel » à droite qui réagit (factures relancées, caisse, agenda) ; réponse rapide, demandes à cliquer. La boîte de chat à halo orange est rejetée.
- Les deux x arrivent en « >> » (next) en premier, sans attendre.
- Héros : le x se cale avec les `offset*` (jamais `getBoundingClientRect` sur le titre animé), sinon il saute au chargement.
- Les images d'applications sont des liens (`adresses` dans `lib/content.ts`), au survol, cadre pointillé corail autour de **tout le bloc** et image légèrement agrandie. NexImmo = « sur mesure », AlpiGo = « app pour un client ». Nexpay pointe sur `nexpay.thenexcom.com` (à mettre en ligne par Mouhamed) avec un lien GitHub en plus.
- Téléphone et tablette (≤ 900px) : le menu replié descend **en bas au centre** et se déroule vers le haut. Automatisations en colonne sous 1100px, contrat élargi et lisible.
- Téléphone (≤ 640px) : les démos IA sont remplacées par un schéma validé (`ia-resume.tsx`, textes dans `ia.resume`) : « ton produit » au centre, Agents IA, Automatisations, MCP, Assistant client et Documents branchés dessus par des tirets qui circulent. Rejetés : glissement, panneau à ombre orange, liste nue. Sur ordinateur, toutes les démos restent l'une sous l'autre.
- Héros sur téléphone (≤ 640px) : un seul écran, le x 3D en grand au-dessus, « next » en très grand sur sa ligne, boutons en bas ; menu réduit au logo en haut de page.
- Sur téléphone, `.c` a 16px de marge mais `--l-marge` reste à 32px : pour déborder à fond perdu, écrire -16px. Vérifier le débordement en comparant à la largeur de l'appareil, pas à `innerWidth` (qui s'élargit en émulation mobile).
- Pied de page sans RCCM, NINEA ni forme juridique. Refait le 30/11/2026 : contacts en grandes lignes à icônes, puis « nexcom » sur toute la largeur dont le x tourne en « >> » au survol, en douceur (boucle seulement sans souris).
- Pas de mention « en essai », « pilote en préparation », « exemple » ni de note « données fictives » à l'écran (demande de Mouhamed). Les données des démos restent inventées.
- Marges : `--l-max` (1600px) et `--l-marge` dans `globals.css`.
- **AlpiGo n'est pas un produit de Mouhamed** : montré seulement pour les applications mobiles, jamais comme design de nexcom. Accord du propriétaire à obtenir avant mise en ligne.

### Portfolio (validé le 25/11/2026)

section « IA et data » (`pf-ia.tsx`, maquette 1 validée) avant « Mes projets » ; menu en bas sur téléphone comme nexcom ; héros sur téléphone = portrait entier en fond sous le menu (jamais coupé net, aucun voile), nom et boutons en bas, un seul écran ; aucune entrée au défilement (captures qui se déplient rejetées) ; plus de Windam ni de tirets devant les fonctionnalités ; « Mes projets » = Salonify, NexImmo, AlpiGo (freelance, tableau de bord nettoyé `alpigo-tableau.webp`), Nexpay, en alternance, chaque capture dans une fenêtre de navigateur à barre fine, cliquable avec cadre pointillé ; « Et tout le reste » est un bento « comme nexcom » validé (un fond par projet, nom en serif italique, capture qui déborde, cadre pointillé au survol ; quatre projets sur une ligne dessous ; sans l'écosystème NexCom) ; parcours « Mon parcours. » (titres simples : les formules à effet sont rejetées) : timeline inchangée, à droite un badge d'employé pendu (avatar, année, couleur par entreprise) ; phrase simple « Je développe des applications web et mobiles. »

Depuis le 30/11/2026 : le portfolio présente Mouhamed comme développeur, sans mention de fondateur ; « Aujourd'hui » = Agile Way International. Les boutons de contact sont « Mon CV » ; l'e-mail reste dans la liste de contact.

Depuis le 01/12/2026 (maquettes : https://claude.ai/artifact/4RJuxmnxifpvdmGkf3Sk3A) :
- Sous le nom, le titre à la LinkedIn de `portfolio.titre` (`lib/portfolio.ts`), partagé avec `/bio`.
- **Le CV n'est plus public** (PDF retiré de `public/`). « Mon CV » ouvre une fenêtre (feuille du bas sur téléphone, piste « CV · A ») : nom facultatif + e-mail, envoyés par `app/api/cv/route.ts` via Resend à l'e-mail dev de Mouhamed, qui décide d'envoyer le CV ou non (réponse directe grâce au `reply_to`). Variables : `RESEND_API_KEY` (domaine `mail.thenexcom.com`), facultatives `CV_FROM`, `CV_TO`. Composant : `components/portfolio/pf-cv.tsx`.
- Parcours : **seulement les expériences**, la formation est retirée (piste « Parcours · B »).

Servi sur `/@mouhamedlamotte` : la page est dans `apps/web/app/mouhamed-lamotte` et `next.config.ts` la réécrit (un dossier `@…` serait un slot de routes parallèles) ; l'ancienne adresse `/mouhamed-lamotte` redirige. Prototype : https://claude.ai/artifact/XrinjDX435ng3NYtju4m5x. Une app séparée (`apps/portfolio`, son propre domaine) reste possible plus tard.
- Composants dans `components/portfolio/`, styles dans `portfolio.module.css` (module CSS : rien ne fuit vers la landing ni l'inverse, `cl("btn btn-cor")` dans `outils.tsx` traduit les noms), données dans `lib/portfolio.ts`.
- Héros « Nom » : le nom en très grand, le personnage, et le décor « Plan » (papier quadrillé, lignes de construction posées sur le vrai texte, cotes en px réels, une note à la main).
- Une teinte par section (nuit, indigo, bleu nuit), aucun dégradé décoratif. Menu en île à droite comme la landing.
- Projets mis en avant : Salonify, NexImmo (« fait sur mesure ») et Nexpay (open source) ; le reste en index, l'écran suit la souris. Parcours en timeline : la liste défile, la fiche à droite reste collée.
- `public/img/portfolio/nexpay-tableau.webp` : maquette du tableau de bord Nexpay, direction validée le 30/11/2026 (graphite #101113, citron #C8F169, DM Sans, disposition à la NexImmo / Salonify ; source : planche « NexpayCitron » de claude.ai/artifact/ApFXS9HmSLwxSz2qr8TMdQ). Données fictives. Utilisée aussi par la landing.

### Page de liens (validée le 01/12/2026)

`/bio` (et `/linktree`, qui redirige) : linktree de Mouhamed, maquette https://claude.ai/artifact/1mqJs83EjpG1kMErxLWcFz. Seulement Portfolio, The nexcom et Salonify, plus les réseaux (**ni WhatsApp ni CV**). Page dans `app/bio`, styles dans `components/bio/bio.module.css`, textes dans `lib/bio.ts`. La capture de nexcom (`public/img/bio/nexcom-site.webp`) est le héros de la landing. Sous le nom, le titre à la LinkedIn « Full Stack Engineer | AI Automation · Agents, MCP & n8n | Data Engineer » (pas « AI Engineer », jugé trop gros).

Revue du 06/12/2026 (maquette https://claude.ai/artifact/Jx8wNzsX73bLZyAvXXnzyD) : sur ordinateur **rien ne défile**, tout tient dans la hauteur de la fenêtre (sauf sous 560 px) ; réseaux centrés sous un trait pointillé ; sur téléphone, le personnage **en pied** dans un panneau noir, plus d'avatar rond.

### État de la migration

1. ~~Tokens et polices~~ : fait.
2. ~~Logo, `icon.png`, `apple-icon.png`, image OG~~ : fait (`opengraph-image.tsx` génère l'OG au build).
3. ~~Sections de la landing selon la maquette, `lib/content.ts` au tutoiement~~ : fait.
4. ~~README~~ : fait.
5. ~~Portfolio~~ : fait (`/@mouhamedlamotte`). À compléter sur la landing : liens LinkedIn / Instagram.

## Commandes

```bash
pnpm install
pnpm dev            # http://localhost:3000
pnpm build
pnpm check-types
```
