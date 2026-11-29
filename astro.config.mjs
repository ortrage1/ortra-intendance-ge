// @ts-check
import { defineConfig } from 'astro/config';

// L'adresse définitive sera renseignée au branchement du nom de domaine.
export default defineConfig({
  site: 'https://ortra-intendance-ge.netlify.app',
  trailingSlash: 'ignore',
  // CSS intégré à chaque page (quelques Ko) : le texte s'affiche sans attendre un fichier de plus.
  build: { format: 'directory', inlineStylesheets: 'always' },
});
