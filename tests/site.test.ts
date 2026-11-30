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
