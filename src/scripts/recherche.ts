// Classement des « réponses directes » de la recherche, sans IA : tout se passe dans le navigateur.
// Les questions en langage courant (« Comment établir un contrat ? ») sont ramenées à leurs mots utiles,
// complétés par des équivalents, puis comparées au titre et aux mots-clés de chaque fiche.

export interface Fiche { titre: string; mots: string; ordre?: number }

// Mots sans contenu : articles, pronoms, mots de question, verbes génériques.
export const STOP = new Set([
  'a', 'au', 'aux', 'avec', 'c', 'ce', 'ces', 'cette', 'd', 'dans', 'de', 'des', 'du', 'en', 'et', 'il', 'elle', 'j', 'je', 'l', 'la',
  'le', 'les', 'leur', 'm', 'ma', 'me', 'mes', 'mon', 'n', 'ne', 'nous', 'on', 'ou', 'par', 'pas', 'pour', 'qu', 'que', 'qui', 's', 'sa',
  'se', 'ses', 'son', 'sur', 't', 'ta', 'te', 'tes', 'ton', 'tu', 'un', 'une', 'vous', 'votre', 'vos', 'y',
  'comment', 'combien', 'quand', 'quel', 'quelle', 'quels', 'quelles', 'quoi', 'pourquoi', 'est', 'sont', 'suis', 'es', 'etre',
  'ai', 'as', 'avoir', 'faut', 'peut', 'peux', 'puis', 'doit', 'dois', 'faire', 'fait', 'veux', 'voudrais', 'aimerais', 'savoir',
  'trouver', 'obtenir', 'besoin', 'svp', 'bonjour', 'chose', 'cela', 'ca', 'tout', 'tous', 'plus', 'tres', 'bien',
  'passe', 'passer', 'viens', 'vient', 'venir', 'cas', 'pendant', 'durant',
]);

// Équivalents : un mot tapé est complété par les mots qu'emploient les fiches.
export const SYN: Record<string, string> = {
  gei: 'gestionnaire cfc', eei: 'employe afp', art: 'article', pq: 'examen', cie: 'cours interentreprises',
  diplome: 'diplome certificat', salaire: 'salaire apprenti', apprentie: 'apprenti', adultes: 'adulte',
  etablir: 'contrat engager', rediger: 'contrat engager', remplir: 'contrat engager', conclure: 'contrat engager', signer: 'contrat engager',
  gagne: 'salaire', gagner: 'salaire', paye: 'salaire', paie: 'salaire', argent: 'salaire',
  rompre: 'resilier', arreter: 'resilier', quitter: 'resilier', licencier: 'resilier', resiliation: 'resilier', rupture: 'resilier',
  rate: 'echoue echec', echoue: 'echec', echec: 'echoue', repasser: 'echoue', loupe: 'echoue',
  ecole: 'cours', classe: 'cours', armee: 'militaire', recrue: 'militaire', civil: 'militaire',
  chomeur: 'chomage', chomeuse: 'chomage', vacances: 'vacances conges', conges: 'vacances', heures: 'horaires', travaille: 'horaires travail', ans: 'adulte age',
  train: 'trajets', transport: 'trajets', rembourse: 'rembourser', remboursement: 'rembourser',
  patron: 'employeur', patronne: 'employeur', chef: 'employeur', harcelement: 'maltraitance', crie: 'maltraitance',
  embaucher: 'engager', recruter: 'engager', engagement: 'engager',
  migrant: 'integration', refugie: 'integration',
  qualite: 'qualicarte', aide: 'aide accompagnement', aider: 'aide accompagnement', mentor: 'mentorat',
  commence: 'date rentree', commencent: 'date rentree', debut: 'date rentree', probleme: 'aide difficulte', ensuite: 'apres', debouches: 'apres', experte: 'expert',
};

/** Singulier approximatif : « difficultés » et « difficulté » se rejoignent. */
function racine(w: string): string {
  return w.length > 3 && /[sx]$/.test(w) ? w.slice(0, -1) : w;
}

export function norm(s: string): string {
  return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim()
    .split(' ').map(racine).join(' ');
}

// Listes ramenées à la même forme que le texte normalisé (« vacances » → « vacance »).
const STOP_N = new Set([...STOP].map(norm));
const SYN_N: Record<string, string[]> = Object.fromEntries(Object.entries(SYN).map(([k, v]) => [norm(k), norm(v).split(' ')]));

/** Équivalents d'un mot normalisé. */
export function equivalents(w: string): string[] {
  return SYN_N[w] ?? [];
}

/** Mots utiles réellement tapés (sans les mots de question ni les articles). */
export function motsTapes(s: string): string[] {
  return norm(s).split(' ').filter((w) => w.length > 1 && !STOP_N.has(w));
}

/** Mots tapés complétés par leurs équivalents. */
export function terms(s: string): string[] {
  return motsTapes(s).flatMap((w) => [w, ...equivalents(w)]);
}

function contient(hay: string, w: string): boolean {
  return hay.includes(` ${w}`);
}

/** Score d'un texte : 2 par mot trouvé, 1 si seul le début du mot correspond. */
export function score(text: string, ts: string[]): number {
  const hay = ` ${norm(text)} `;
  return ts.reduce((s, w) => s + (contient(hay, w) ? 2 : w.length > 3 && hay.includes(w.slice(0, 4)) ? 1 : 0), 0);
}

/** Part des mots tapés présents dans la fiche, eux-mêmes ou par un équivalent. */
export function couverture(text: string, brut: string): number {
  const tapes = motsTapes(brut).filter((w) => w.length > 2);
  if (!tapes.length) return 0;
  const hay = ` ${norm(text)} `;
  const vu = (w: string) => contient(hay, w) || equivalents(w).some((e) => contient(hay, e));
  return tapes.filter(vu).length / tapes.length;
}

/** Texte sans mots vides, pour reconnaître une expression (« contrat d'apprentissage » → « contrat apprentissage »). */
function sansMotsVides(s: string): string {
  return ` ${norm(s).split(' ').filter((w) => !STOP_N.has(w)).join(' ')} `;
}

/**
 * Classe les fiches pour une question. Le titre compte double, et une expression tapée telle quelle
 * (deux mots qui se suivent) donne un bonus. Une fiche n'est retenue que si la plupart des mots tapés y figurent.
 */
export function classerReponses<T extends Fiche>(fiches: T[], brut: string): T[] {
  const ts = terms(brut);
  const tapes = motsTapes(brut);
  const paires = tapes.slice(1).map((w, i) => `${tapes[i]} ${w}`);
  return fiches
    .map((f) => {
      const tout = `${f.titre} ${f.mots}`;
      const propre = sansMotsVides(tout);
      const bonus = paires.filter((p) => propre.includes(` ${p} `)).length * 3;
      // Le sujet de la fiche (premier mot utile du titre) tapé tel quel : « examen » → « L'examen final ».
      const sujet = sansMotsVides(f.titre).trim().split(' ')[0];
      const bonusSujet = sujet && tapes.includes(sujet) ? 2 : 0;
      return { f, s: score(f.mots, ts) + score(f.titre, ts) + bonus + bonusSujet, c: couverture(tout, brut) };
    })
    .filter((x) => x.s >= 2 && x.c >= 0.6)
    // À score égal, la fiche placée la plus haut par la rédaction l'emporte.
    .sort((a, b) => b.s - a.s || (a.f.ordre ?? 99) - (b.f.ordre ?? 99))
    .map((x) => x.f);
}
