// @ts-check
import { defineConfig } from 'astro/config';

// L'adresse définitive sera renseignée au branchement du nom de domaine.
export default defineConfig({
  site: 'https://ortra-intendance-ge.netlify.app',
  trailingSlash: 'ignore',
  // CSS intégré à chaque page (quelques Ko) : le texte s'affiche sans attendre un fichier de plus.
  build: { format: 'directory', inlineStylesheets: 'always' },
  // Pas de bloc de code dans les fiches : la coloration syntaxique (Shiki, incompatible avec la CSP) est inutile.
  markdown: { syntaxHighlight: false },
  // Politique de sécurité du contenu : la page n'exécute que les scripts du site (empreintes
  // calculées par Astro), le compteur GoatCounter et la recherche Pagefind (WebAssembly).
  // Un nouveau service externe doit être ajouté ici, sinon le navigateur le bloque.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data: https://ortra-intendance-ge.goatcounter.com",
        // Les plus petits fichiers de police sont intégrés au CSS sous forme « data: ».
        "font-src 'self' data:",
        "connect-src 'self' https://ortra-intendance-ge.goatcounter.com",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ],
      scriptDirective: { resources: ["'self'", 'https://gc.zgo.at', "'wasm-unsafe-eval'"] },
      // Les barres des pages « repères » utilisent l'attribut style (largeur calculée).
      styleDirective: { resources: ["'self'", { resource: "'unsafe-inline'", kind: 'attribute' }] },
    },
  },
});
