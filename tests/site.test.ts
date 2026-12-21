// Vérifie le site construit (dossier dist/) : chaque page, ses liens internes, l'accessibilité de base
// et le poids. Lancer après la construction : npm run build && npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import config from '../astro.config.mjs';

const DIST = new URL('../dist/', import.meta.url).pathname;
const construit = existsSync(join(DIST, 'index.html'));
// L'adresse vient de astro.config.mjs : la changer au lancement suffit.
const SITE = String(config.site).replace(/\/$/, '');

// Budgets (octets non compressés). Accueil ≈ 118 Ko : CSS et données de recherche intégrés.
const BUDGET_HTML = 160_000;
const BUDGET_JS_PAGE = 25_000;
const BUDGET_VIDEO = 15_000_000;

function pagesHtml(dossier: string): string[] {
  return readdirSync(dossier, { withFileTypes: true }).flatMap((e) => {
    const chemin = join(dossier, e.name);
    if (e.isDirectory()) return e.name === 'admin' || e.name === 'pagefind' ? [] : pagesHtml(chemin);
    return e.name.endsWith('.html') ? [chemin] : [];
  });
}
const pages = construit ? pagesHtml(DIST).map((f) => ({ f, nom: `/${relative(DIST, f)}`, html: readFileSync(f, 'utf8') })) : [];
const tous = (html: string, re: RegExp) => [...html.matchAll(re)];
const sansBalises = (s: string) => s.replace(/<[^>]*>/g, '').replace(/&nbsp;|\s/g, '');

/** Une adresse interne (« /metiers/ », « /documents/x.pdf ») existe-t-elle dans dist/ ? */
function existe(adresse: string): boolean {
  const chemin = decodeURIComponent(adresse.split(/[?#]/)[0]);
  const base = join(DIST, chemin);
  return [base, join(base, 'index.html'), `${base}.html`].some((p) => existsSync(p) && statSync(p).isFile());
}

const options = { skip: construit ? false : 'dossier dist/ absent : lancer « npm run build » avant' };

test('chaque page a une langue, un titre, une description, un seul h1 et la CSP', options, () => {
  for (const { nom, html } of pages) {
    assert.match(html, /<html lang="fr-CH"/, `${nom} : langue`);
    assert.match(html, /<title>[^<]{5,}<\/title>/, `${nom} : titre`);
    assert.match(html, /<meta name="description" content="[^"]{20,}"/, `${nom} : description`);
    assert.equal(tous(html, /<h1[\s>]/g).length, 1, `${nom} : un seul titre h1`);
    assert.match(html, /<meta http-equiv="content-security-policy"/, `${nom} : CSP`);
  }
});

test('les titres de page sont tous différents', options, () => {
  const titres = pages.map((p) => p.html.match(/<title>([^<]*)<\/title>/)?.[1]);
  const doublons = titres.filter((t, i) => titres.indexOf(t) !== i);
  assert.deepEqual(doublons, []);
});

test('adresse canonique correcte (sauf page 404)', options, () => {
  for (const { nom, html } of pages) {
    const canonique = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    if (nom === '/404.html') { assert.equal(canonique, undefined); continue; }
    assert.equal(canonique, SITE + nom.replace(/index\.html$/, ''), nom);
  }
});

test('aucun lien interne cassé', options, () => {
  const casses = pages.flatMap(({ nom, html }) =>
    tous(html, /(?:href|src|poster)="(\/(?!\/)[^"]*)"/g).map((m) => m[1]).filter((a) => !existe(a)).map((a) => `${nom} → ${a}`));
  assert.deepEqual(casses, []);
});

test('accessibilité de base : images décrites, en-têtes de tableau remplis, identifiants uniques', options, () => {
  for (const { nom, html } of pages) {
    for (const [img] of tous(html, /<img\b[^>]*>/g)) assert.match(img, /\balt="/, `${nom} : image sans texte alternatif`);
    for (const [, contenu] of tous(html, /<th\b[^>]*>([\s\S]*?)<\/th>/g)) assert.ok(sansBalises(contenu), `${nom} : en-tête de tableau vide`);
    const ids = tous(html, /\sid="([^"]+)"/g).map((m) => m[1]);
    assert.deepEqual(ids.filter((id, i) => ids.indexOf(id) !== i), [], `${nom} : identifiant en double`);
  }
});

test('les liens qui ouvrent un nouvel onglet sont protégés (noopener)', options, () => {
  for (const { nom, html } of pages) {
    for (const [a] of tous(html, /<a\b[^>]*target="_blank"[^>]*>/g)) assert.match(a, /rel="[^"]*noopener/, `${nom} : ${a.slice(0, 80)}`);
  }
});

/** Scripts chargés par une page : ceux qu'elle appelle et, de proche en proche, ceux qu'ils importent. */
function scriptsCharges(html: string): Set<string> {
  const vus = new Set<string>();
  const ajouter = (chemin: string) => {
    if (vus.has(chemin)) return;
    vus.add(chemin);
    const code = readFileSync(join(DIST, chemin), 'utf8');
    for (const [, rel] of tous(code, /(?:from|import)\s*["']\.\/([^"']+\.js)["']/g)) ajouter(`/_astro/${rel}`);
  };
  for (const [, src] of tous(html, /<script[^>]*src="(\/_astro\/[^"]+)"/g)) ajouter(src);
  return vus;
}

test('budget de poids par page (HTML et scripts)', options, () => {
  for (const { nom, html } of pages) {
    assert.ok(Buffer.byteLength(html) <= BUDGET_HTML, `${nom} : HTML ${Buffer.byteLength(html)} o > ${BUDGET_HTML}`);
    const js = [...scriptsCharges(html)].reduce((s, chemin) => s + statSync(join(DIST, chemin)).size, 0);
    assert.ok(js <= BUDGET_JS_PAGE, `${nom} : scripts ${js} o > ${BUDGET_JS_PAGE}`);
  }
});

test('vidéos : sous-titres, chargement à la demande et poids limité', options, () => {
  const videos = pages.flatMap(({ nom, html }) => tous(html, /<video\b([^>]*)>([\s\S]*?)<\/video>/g).map((m) => ({ nom, attributs: m[1], contenu: m[2] })));
  assert.ok(videos.some((v) => v.nom === '/index.html'), 'accueil : vidéo du métier absente');
  for (const { nom, attributs, contenu } of videos) {
    assert.match(attributs, /preload="none"/, `${nom} : la vidéo ne doit pas se charger avec la page`);
    assert.match(contenu, /<track kind="captions" src="[^"]+\.vtt"/, `${nom} : sous-titres absents`);
    const src = contenu.match(/<source src="([^"]+)"/)?.[1] ?? '';
    assert.ok(statSync(join(DIST, src)).size <= BUDGET_VIDEO, `${nom} : ${src} trop lourde`);
  }
});

test('plan du site et robots.txt', options, () => {
  const plan = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
  assert.equal(tous(plan, /<url>/g).length, pages.length - 1, 'toutes les pages sauf la 404');
  assert.match(readFileSync(join(DIST, 'robots.txt'), 'utf8'), new RegExp(`Sitemap: ${SITE}/sitemap.xml`));
});

test('outil d’édition (/admin) : la politique de sécurité reste en place', () => {
  const netlify = readFileSync(new URL('../netlify.toml', import.meta.url), 'utf8');
  const bloc = netlify.split('[[headers]]').find((b) => /for = "\/admin\/\*"/.test(b)) ?? '';
  const csp = bloc.match(/Content-Security-Policy = "([^"]+)"/)?.[1] ?? '';
  const directive = (nom: string) => csp.split(';').map((d) => d.trim()).find((d) => d.startsWith(`${nom} `)) ?? '';
  assert.ok(csp, 'netlify.toml : en-tête Content-Security-Policy absent pour /admin/*');
  assert.match(directive('script-src'), /^script-src 'self' https:\/\/unpkg\.com$/, 'scripts : le site et unpkg seulement');
  assert.match(directive('connect-src'), /https:\/\/api\.github\.com/, 'connexions : GitHub doit rester autorisé');
  assert.doesNotMatch(directive('connect-src'), /(^|\s)(\*|https:|https:\/\/\*)(\s|$)/, 'connexions : pas de joker');
  assert.match(directive('object-src'), /'none'/);
});

test('outil d’édition (/admin) : Sveltia CMS est servi par le site, en version figée', options, () => {
  const version = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')).dependencies['@sveltia/cms'];
  assert.match(version ?? '', /^\d+\.\d+\.\d+$/, 'package.json : @sveltia/cms en version exacte');
  const page = readFileSync(join(DIST, 'admin/index.html'), 'utf8');
  assert.match(page, /<script src="\/admin\/sveltia-cms\.js"><\/script>/, '/admin/ : le script vient du site');
  assert.doesNotMatch(page, /unpkg\.com/, '/admin/ : plus de script chargé depuis unpkg');
  const script = readFileSync(join(DIST, 'admin/sveltia-cms.js'), 'utf8');
  assert.ok(script.includes(`@sveltia/cms@${version}/`), 'dist/admin/sveltia-cms.js : pas la version de package.json');
  assert.ok(existsSync(join(DIST, 'admin/chunks/gitlab.js')), 'dist/admin/chunks/ : morceaux du CMS absents');
});

// --- Contre-audit du 30.11.2026 ---

/** Directive d'une CSP (« script-src … »), lue dans la balise meta d'une page construite. */
function directiveCsp(html: string, nom: string): string {
  const csp = html.match(/<meta http-equiv="content-security-policy" content="([^"]+)"/)?.[1] ?? '';
  return csp.split(';').map((d) => d.trim()).find((d) => d.startsWith(`${nom} `)) ?? '';
}

test('CSP : scripts et polices viennent uniquement du site', options, () => {
  for (const { nom, html } of pages) {
    // Hors 'self', 'wasm-unsafe-eval' (Pagefind) et les empreintes sha256 : aucun autre site.
    const sources = directiveCsp(html, 'script-src').split(/\s+/).slice(1);
    const externes = sources.filter((s) => !/^'(self|wasm-unsafe-eval|sha256-[^']+)'$/.test(s));
    assert.deepEqual(externes, [], `${nom} : script-src autorise un autre site`);
    assert.equal(directiveCsp(html, 'font-src'), "font-src 'self'", `${nom} : font-src`);
    assert.doesNotMatch(html, /data:font\//, `${nom} : police intégrée en data: (inutile en français)`);
  }
});

test('recherche : seul un court message est annoncé aux lecteurs d’écran', options, () => {
  const accueil = pages.find((p) => p.nom === '/index.html')?.html ?? '';
  const bloc = accueil.match(/<div class="search-block"[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/)?.[0] ?? accueil;
  assert.match(bloc, /role="status"/, 'zone de statut (nombre de résultats) absente');
  assert.doesNotMatch(bloc, /class="results"[^>]*aria-live/, 'la liste complète des résultats ne doit pas être une zone annoncée');
});

test('aucun raccourci clavier d’une seule touche (WCAG 2.1.4)', () => {
  const dossier = new URL('../src/', import.meta.url).pathname;
  const fichiers = (d: string): string[] => readdirSync(d, { withFileTypes: true })
    .flatMap((e) => (e.isDirectory() ? fichiers(join(d, e.name)) : /\.(astro|ts)$/.test(e.name) ? [join(d, e.name)] : []));
  // Une touche imprimable seule (« / », « s »…) déclenchée hors d'un champ gêne la commande vocale.
  // La barre d'espace sur un élément qui a le focus (bouton) reste permise.
  const fautifs = fichiers(dossier).flatMap((f) => tous(readFileSync(f, 'utf8'), /\.key\s*===\s*'([^' ])'/g)
    .map((m) => `${relative(dossier, f)} : touche « ${m[1]} »`));
  assert.deepEqual(fautifs, []);
});

test('les encadrés (aside) ont un nom pour les lecteurs d’écran', options, () => {
  for (const { nom, html } of pages) {
    for (const [aside] of tous(html, /<aside\b[^>]*>/g)) assert.match(aside, /aria-label(ledby)?="[^"]+"/, `${nom} : ${aside}`);
  }
});

test('chaque mise en ligne Netlify passe par les tests', () => {
  const netlify = readFileSync(new URL('../netlify.toml', import.meta.url), 'utf8');
  // L'outil d'édition et les robots hebdomadaires écrivent directement sur main, sans pull request.
  assert.match(netlify, /command = "npm run build && npm test"/, 'netlify.toml : la construction doit lancer les tests');
  const verification = readFileSync(new URL('../.github/workflows/verification.yml', import.meta.url), 'utf8');
  assert.match(verification, /push:\s*\n\s*branches: \[main\]/, 'verification.yml : vérifier aussi chaque enregistrement sur main');
});

/** Couleurs « --nom: #rrggbb » d'un bloc CSS. */
function couleurs(css: string): Record<string, number[]> {
  return Object.fromEntries([...css.matchAll(/--([a-z-]+):\s*#([0-9a-f]{6})/gi)]
    .map((m) => [m[1], [0, 2, 4].map((i) => parseInt(m[2].slice(i, i + 2), 16))]));
}
/** Rapport de contraste WCAG entre deux couleurs sRGB (0-255). */
function contraste(a: number[], b: number[]): number {
  const lum = (c: number[]) => {
    const [r, g, v] = c.map((x) => { const s = x / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; });
    return 0.2126 * r + 0.7152 * g + 0.0722 * v;
  };
  const [claire, sombre] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (claire + 0.05) / (sombre + 0.05);
}

test('le champ de recherche a un contour visible (WCAG 1.4.11, 3:1), en clair et en sombre', () => {
  const css = readFileSync(new URL('../src/styles/global.css', import.meta.url), 'utf8');
  const [clair, sombre] = css.split('@media (prefers-color-scheme: dark)');
  const recherche = readFileSync(new URL('../src/components/Search.astro', import.meta.url), 'utf8');
  const part = Number(recherche.match(/\.search \{[^}]*border: 2px solid color-mix\(in srgb, var\(--ink\) (\d+)%, var\(--line\)\)/)?.[1]);
  assert.ok(part > 0, 'Search.astro : bordure du champ introuvable');
  // Thème sombre seul : le bloc s'arrête avant les réglages « contraste élevé » qui suivent.
  for (const [theme, bloc] of [['clair', clair], ['sombre', sombre.split('}\n}')[0]]] as const) {
    const t = { ...couleurs(clair), ...couleurs(bloc) };
    const bord = t.ink.map((c, i) => c * (part / 100) + t.line[i] * (1 - part / 100));
    for (const voisin of ['surface', 'bg']) {
      const r = contraste(bord, t[voisin]);
      assert.ok(r >= 3, `${theme} : bordure contre --${voisin} = ${r.toFixed(2)}:1, il faut 3:1`);
    }
  }
});

/** Fichiers de style et composants (src/**.astro, src/**.css). */
function sources(extensions: RegExp): string[] {
  const racine = new URL('../src/', import.meta.url).pathname;
  const parcourir = (d: string): string[] => readdirSync(d, { withFileTypes: true })
    .flatMap((e) => (e.isDirectory() ? parcourir(join(d, e.name)) : extensions.test(e.name) ? [join(d, e.name)] : []));
  return parcourir(racine);
}

test('les effets de survol sont réservés aux appareils avec souris (pas de survol « collé » sur téléphone)', () => {
  const fautifs = sources(/\.(astro|css)$/).flatMap((f) => {
    const texte = readFileSync(f, 'utf8');
    // Zones « @media (hover: hover) { … } », délimitées en comptant les accolades.
    const zones: [number, number][] = [];
    for (const m of texte.matchAll(/@media \(hover: hover\)\s*\{/g)) {
      let profondeur = 1, i = m.index! + m[0].length;
      while (profondeur && i < texte.length) { if (texte[i] === '{') profondeur++; if (texte[i] === '}') profondeur--; i++; }
      zones.push([m.index!, i]);
    }
    return [...texte.matchAll(/:hover/g)].filter((m) => !zones.some(([a, b]) => m.index! > a && m.index! < b))
      .map((m) => `${f.split('/src/')[1]} : ${texte.slice(texte.lastIndexOf('\n', m.index!) + 1, m.index! + 6).trim()}`);
  });
  assert.deepEqual(fautifs, []);
});

test('recherche : les résultats n’apparaissent en fondu qu’une fois, pas à chaque lettre tapée', () => {
  const recherche = readFileSync(new URL('../src/components/Search.astro', import.meta.url), 'utf8');
  assert.match(recherche, /toggleAttribute\('data-apparition'/, 'le script doit signaler la première apparition');
  assert.match(recherche, /\.results:not\(\[data-apparition\]\)[^{]*\{\s*animation: none/, 'les mises à jour ne rejouent pas le fondu');
});

// --- Lot 2 du design (30.11.2026) ---

test('titres : plus le titre est grand, plus les lettres et les lignes sont serrées', () => {
  const css = readFileSync(new URL('../src/styles/global.css', import.meta.url), 'utf8');
  const valeur = (titre: string, propriete: string) =>
    Number(css.match(new RegExp(`^${titre} \\{[^}]*${propriete}: (-?[\\d.]+)`, 'm'))?.[1]);
  const [e1, e2, e3] = ['h1', 'h2', 'h3'].map((h) => valeur(h, 'letter-spacing'));
  const [i1, i2, i3] = ['h1', 'h2', 'h3'].map((h) => valeur(h, 'line-height'));
  assert.ok(e1 < e2 && e2 < e3 && e3 <= 0, `interlettrage h1 ${e1}, h2 ${e2}, h3 ${e3}`);
  assert.ok(i1 < i2 && i2 < i3, `interligne h1 ${i1}, h2 ${i2}, h3 ${i3}`);
});

test('contraste élevé demandé par le visiteur : bords à 3:1 et textes gris renforcés, en clair et en sombre', () => {
  const css = readFileSync(new URL('../src/styles/global.css', import.meta.url), 'utf8');
  const [clair, sombre] = css.split('@media (prefers-color-scheme: dark)');
  const bloc = (entete: string) => css.split(entete)[1]?.split('}\n')[0] ?? '';
  const renfortClair = bloc('@media (prefers-contrast: more) {');
  const renfortSombre = bloc('@media (prefers-contrast: more) and (prefers-color-scheme: dark) {');
  assert.ok(renfortClair && renfortSombre, 'global.css : blocs « prefers-contrast: more » absents');
  for (const [theme, t] of [['clair', { ...couleurs(clair), ...couleurs(renfortClair) }],
    ['sombre', { ...couleurs(clair), ...couleurs(sombre.split('}\n}')[0]), ...couleurs(renfortSombre) }]] as const) {
    for (const fond of ['bg', 'surface']) {
      assert.ok(contraste(t.line, t[fond]) >= 3, `${theme} : --line contre --${fond}`);
      assert.ok(contraste(t.muted, t[fond]) >= 7, `${theme} : --muted contre --${fond}`);
    }
  }
});

test('menu mobile : s’ouvre depuis le bouton et se ferme en touchant ailleurs', () => {
  const base = readFileSync(new URL('../src/layouts/Base.astro', import.meta.url), 'utf8');
  assert.match(base, /transform-origin: top right/, 'le menu grandit depuis le bouton (en haut à droite)');
  assert.match(base, /@starting-style/, 'apparition en douceur');
  assert.match(base, /!zone\.contains\(e\.target as Node\)/, 'un appui hors du menu le ferme');
});

test('questionnaire : la question suivante arrive de droite, la précédente de gauche', () => {
  const quiz = readFileSync(new URL('../src/components/Quiz.astro', import.meta.url), 'utf8');
  assert.match(quiz, /question\(n - 1, 'arriere'\)/, '« Question précédente » recule');
  assert.match(quiz, /@keyframes quiz-avance[^}]*translateX\(12px\)/, 'question suivante : depuis la droite');
  assert.match(quiz, /@keyframes quiz-recule[^}]*translateX\(-12px\)/, 'question précédente : depuis la gauche');
});

test('recherche : réponses directes affichées sans attendre l’index des pages, index chargé dès qu’on touche le champ', () => {
  const recherche = readFileSync(new URL('../src/components/Search.astro', import.meta.url), 'utf8');
  assert.match(recherche, /input\.addEventListener\('focus', \(\) => \{ void chargerPagefind\(\); \}/, 'l’index se charge dès que le champ reçoit le focus');
  const rendu = recherche.slice(recherche.indexOf('async function render()'));
  const avant = rendu.indexOf('afficher(brut, reps, docs, [], false)');
  const attente = rendu.indexOf('await chargerPagefind()');
  assert.ok(avant > 0 && attente > 0 && avant < attente, 'les résultats locaux s’affichent avant d’attendre Pagefind');
});
