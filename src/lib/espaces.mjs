// Espaces insécables du français : « : », « ; », « ? », « ! », « % » et les guillemets
// ne se retrouvent plus seuls en début ou en fin de ligne.
const INSECABLE = ' ';

/** Texte simple. @param {string} texte */
export const espacesInsecables = (texte) =>
  texte.replace(/[ \n\t]+(?=[:;?!»%](?!\/))/g, INSECABLE).replace(/«[ \n\t]+/g, `«${INSECABLE}`);

/** Page HTML : seul le texte visible change, jamais les balises, les attributs, les scripts ni les styles. @param {string} html */
export const espacesInsecablesHtml = (html) =>
  html.replace(/(<(script|style|textarea|pre|code)\b[\s\S]*?<\/\2>|<!--[\s\S]*?-->|<[^>]+>)|([^<]+)/gi, (tout, balise) => (balise ? tout : espacesInsecables(tout)));
