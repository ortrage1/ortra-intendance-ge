// @ts-check
import fs from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import { espacesInsecablesHtml } from './src/lib/espaces.mjs';

// L'adresse définitive sera renseignée ici au branchement du nom de domaine.
const SITE = 'https://ortra-intendance-ge.netlify.app';

/** Après la construction : plan du site (sitemap.xml) et robots.txt, sans dépendance supplémentaire. */
const planDuSite = {
  name: 'plan-du-site',
  hooks: {
    /** @param {{ dir: URL, pages: { pathname: string }[] }} options */
    'astro:build:done': async ({ dir, pages }) => {
      const adresses = pages
        .map((p) => `/${p.pathname}`)
        .filter((p) => !p.startsWith('/404'))
        .sort()
        .map((p) => `  <url><loc>${new URL(p, SITE).href}</loc></url>`);
      const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${adresses.join('\n')}\n</urlset>\n`;
      await fs.writeFile(new URL('sitemap.xml', dir), xml);
      // L'outil d'édition (/admin) n'a rien à faire dans les moteurs de recherche.
      await fs.writeFile(new URL('robots.txt', dir), `User-agent: *\nAllow: /\nDisallow: /admin/\n\nSitemap: ${SITE}/sitemap.xml\n`);
    },
  },
};

/**
 * Après la construction : copie l'outil d'édition Sveltia CMS (version figée dans package.json)
 * dans dist/admin/, avec ses morceaux (chunks/), au lieu de le charger depuis unpkg.com.
 * Les fichiers .map (aide au débogage, plus de 12 Mo) ne sont pas copiés.
 * Pour essayer /admin/ sur l'ordinateur : npm run build, puis npm run preview.
 */
const SVELTIA = new URL('./node_modules/@sveltia/cms/dist/', import.meta.url);
const outilEdition = {
  name: 'outil-edition',
  hooks: {
    /** @param {{ dir: URL }} options */
    'astro:build:done': async ({ dir }) => {
      const admin = new URL('admin/', dir);
      await fs.copyFile(new URL('sveltia-cms.js', SVELTIA), new URL('sveltia-cms.js', admin));
      await fs.cp(new URL('chunks/', SVELTIA), new URL('chunks/', admin), {
        recursive: true,
        filter: (source) => !source.endsWith('.map'),
      });
    },
  },
};

/** Après la construction : espaces insécables devant la ponctuation française, sur toutes les pages. */
const typographie = {
  name: 'typographie',
  hooks: {
    /** @param {{ dir: URL }} options */
    'astro:build:done': async ({ dir }) => {
      const fichiers = (await fs.readdir(dir, { recursive: true })).filter((f) => f.endsWith('.html') && !f.startsWith('admin'));
      await Promise.all(fichiers.map(async (f) => {
        const page = new URL(f, dir);
        await fs.writeFile(page, espacesInsecablesHtml(await fs.readFile(page, 'utf8')));
      }));
    },
  },
};

export default defineConfig({
  site: SITE,
  trailingSlash: 'ignore',
  integrations: [planDuSite, outilEdition, typographie],
  // CSS intégré à chaque page (quelques Ko) : le texte s'affiche sans attendre un fichier de plus.
  build: { format: 'directory', inlineStylesheets: 'always' },
  // Les polices restent des fichiers séparés, jamais intégrées au CSS en « data: » : sinon chaque page
  // transporte un morceau de police (alphabet cyrillique) que le navigateur ne télécharge jamais en français.
  vite: { build: { assetsInlineLimit: (fichier) => (fichier.endsWith('.woff2') ? false : undefined) } },
  // Pas de bloc de code dans les fiches : la coloration syntaxique (Shiki, incompatible avec la CSP) est inutile.
  markdown: { syntaxHighlight: false },
  // Politique de sécurité du contenu : la page n'exécute que les scripts du site (empreintes
  // calculées par Astro, compteur GoatCounter compris) et la recherche Pagefind (WebAssembly).
  // Seules les visites partent vers GoatCounter (connect-src, img-src).
  // Un nouveau service externe doit être ajouté ici, sinon le navigateur le bloque.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data: https://ortra-intendance-ge.goatcounter.com",
        "font-src 'self'",
        "connect-src 'self' https://ortra-intendance-ge.goatcounter.com",
        // Outils que Netlify ajoute lui-même (commentaires sur les aperçus, badge) : cadre vers app.netlify.com.
        'frame-src https://app.netlify.com',
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ],
      scriptDirective: { resources: ["'self'", "'wasm-unsafe-eval'"] },
      // Les barres des pages « repères » utilisent l'attribut style (largeur calculée).
      styleDirective: { resources: ["'self'", { resource: "'unsafe-inline'", kind: 'attribute' }] },
    },
  },
});
