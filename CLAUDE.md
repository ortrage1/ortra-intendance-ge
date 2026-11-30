# Site OrTra intendance Genève — règles pour l'assistant IA

Site public d'information sur les formations en hôtellerie-intendance à Genève (CFC et AFP).
Les demandes viennent d'une personne bénévole non technicienne. Elle valide chaque changement sur un aperçu.

## Structure

- `src/content/reponses/*.md` : questions fréquentes et réponses directes de la recherche.
- `src/content/metiers/*.md` : fiches métier CFC et AFP.
- `src/content/documents.json` : bibliothèque de documents (un objet par document).
- `src/pages/` : pages ; `src/components/Search.astro` : recherche ; `src/styles/global.css` : couleurs et typographie.
- `public/admin/config.yml` : outil d'édition (Sveltia CMS). Tout nouveau champ de contenu doit y être ajouté.

## Règles

1. Langue : français de Suisse, phrases courtes, sans jargon. Dénominations officielles :
   « Gestionnaire en hôtellerie-intendance CFC » et « Employé·e en hôtellerie-intendance AFP ».
2. Ne jamais inventer une information réglementaire (durée, condition, date, montant). Toute information
   ajoutée cite sa source officielle (`source`) et sa date (`verifieLe`). En cas de doute, `statut: a-confirmer`.
3. Modifier le moins de fichiers possible. Ne pas changer le design ni la structure sans demande explicite.
4. Couleurs et tailles : uniquement via les variables de `src/styles/global.css`.
5. Accessibilité : contraste WCAG 2.2 AA, textes alternatifs, navigation au clavier, respect de « réduire les animations ».
6. Avant de proposer un changement : `npm run build` puis `npm test` doivent réussir (GitHub les relance sur chaque PR).
7. Ne jamais ajouter de script de suivi, de service tiers ou de collecte de données personnelles. Seule exception, décidée par OrTra :
   GoatCounter (sans cookie), qui ne reçoit que des événements prédéfinis, jamais un texte saisi par un visiteur.
8. Expliquer chaque changement en une ou deux phrases simples, compréhensibles par une personne non technicienne.
9. Tout ce que la personne lit est en français : titres et descriptions des propositions de modification (pull requests),
   messages d'enregistrement (commits), questions posées pendant le travail.
10. Avant d'ajouter une phrase, relire la page : ne pas répéter une information déjà présente, la compléter ou la remplacer.

## Commandes

- `npm run build` : construit le site dans `dist/` (Astro, puis index de recherche Pagefind).
- `npm test` : tests de la recherche et du site construit (pages, liens internes, accessibilité de base, poids).
- `npm run preview` : aperçu local du site construit (port 4321). La CSP n'est pas active avec `npm run dev`.

## Acquis techniques à préserver

- Sécurité (CSP) : `astro.config.mjs`, bloc `security.csp`. Un nouveau service externe (script, image, vidéo intégrée)
  doit y être ajouté, sinon le navigateur le bloque. Ne pas écrire de `<script>` en ligne hors des composants Astro.
- Sécurité de l'outil d'édition : `netlify.toml`, bloc `/admin/*`. Toute nouvelle fonction du CMS dans `public/admin/config.yml`
  (images externes, carte, IA, autre connexion) demande de refaire cette politique avec le générateur de Sveltia CMS
  (https://sveltiacms.app/en/docs/security), puis un test de connexion sur l'aperçu.
- Outil d'édition servi par le site : paquet `@sveltia/cms` en version exacte dans `package.json`, copié dans `dist/admin/`
  à la construction (`astro.config.mjs`). Il ne se met pas à jour seul : `npm install --save-exact @sveltia/cms@latest`,
  puis build, tests et écran de connexion de `/admin/` sur l'aperçu (notes de version : github.com/sveltia/sveltia-cms/releases).
- Tests avant chaque mise en ligne : Netlify lance `npm run build && npm test` (`netlify.toml`), car l'outil d'édition
  et les robots hebdomadaires écrivent directement sur `main`. Ne pas retirer `npm test` de cette commande.
- GoatCounter est hébergé avec le site (`src/scripts/goatcounter-count.js`, copie du fichier officiel) : aucun script
  d'un autre site dans la CSP. Ne pas revenir à `gc.zgo.at`.
- Clavier : pas de raccourci d'une seule touche (« / », lettres) actif hors d'un champ (WCAG 2.1.4). Recherche : seul
  le nombre de résultats est annoncé aux lecteurs d'écran (`role="status"`), jamais la liste entière.
- Toucher : tout élément cliquable réagit dès l'appui (`:active`, léger `scale` de .97 à .985) ; le survol (`:hover`) est
  toujours dans `@media (hover: hover)`, sinon il reste affiché sur téléphone après un appui (test dans `tests/site.test.ts`).
- Contraste élevé : `global.css` redéfinit `--line` et `--muted` quand le visiteur demande plus de contraste
  (`prefers-contrast: more`, clair et sombre). Une nouvelle couleur de bord ou de texte gris doit y avoir sa version renforcée.
- Poids : HTML ≤ 160 Ko et scripts ≤ 25 Ko par page (`tests/site.test.ts`). Le CSS est intégré à chaque page.
- Tableaux Markdown : la case en haut à gauche n'est jamais vide (sinon les lecteurs d'écran perdent l'en-tête).
- Images : `alt`, `width` et `height` ; la grande image en haut d'une page peut être préchargée
  (`<link slot="head" rel="preload" as="image" … fetchpriority="high" />`, voir `src/pages/metiers/index.astro`).

## Mise en ligne définitive (sur décision d'OrTra)

1. `astro.config.mjs` : remplacer `SITE` par l'adresse définitive ; `src/scripts/stats.ts` : ajouter ce domaine.
2. Retirer « noindex » à deux endroits : `netlify.toml` (`X-Robots-Tag`) et `src/layouts/Base.astro` (`meta robots`).
3. Vérifier `/sitemap.xml` et `/robots.txt`, puis déclarer le site dans Google Search Console et Bing Webmaster Tools.

## Quand un document officiel change

La veille hebdomadaire (`.github/workflows/veille-documents.yml`) ouvre une alerte GitHub qui liste les pages à relire.
Pour traiter une alerte :
1. Lire le nouveau document en entier.
2. Bibliothèque : mettre à jour l'entrée dans `src/content/documents.json` (adresse, date, « Vérifié le »).
3. Factsheet : mettre à jour `src/content/reperes/cfc.json` ou `afp.json` (semaines, mandats, cours interentreprises, révision).
4. Relire chaque page citée dans l'alerte et corriger les chiffres ou les noms qui ont changé ; mettre à jour « verifieLe ».
5. Proposer les changements dans une PR en français, avec aperçu, puis fermer l'alerte.
