// Structure du parcours guidé de la page d'accueil : profils et thèmes.
// Les fiches s'y rangent elles-mêmes grâce à leur champ « parcours » (ex. « apprenti/aide »).
// Pour ajouter un thème : l'ajouter ici ET dans les options du champ « parcours » de public/admin/config.yml.

export interface LienFixe { href: string; label: string; resume: string }
// « detail » remplace le nombre de questions sous le thème ; « href » fait du thème un lien direct, sans liste de questions.
export interface ThemeParcours { id: string; label: string; detail?: string; href?: string; liens?: LienFixe[] }
export interface ProfilParcours { id: string; label: string; detail: string; rubrique: string; themes: ThemeParcours[] }

export const PROFILS: ProfilParcours[] = [
  { id: 'decouvrir', label: 'Je découvre le métier', detail: 'Jeune, parent, enseignant', rubrique: '/metiers/', themes: [
    { id: 'quiz', label: 'Faire le questionnaire', detail: '12 questions pour savoir si le métier vous correspond', href: '/metiers/quiz/' },
    { id: 'metier', label: 'Le métier et les diplômes', liens: [
      { href: '/metiers/cfc/', label: 'Gestionnaire en hôtellerie-intendance CFC', resume: "Le métier, la formation en 3 ans, ce qu'on apprend." },
      { href: '/metiers/afp/', label: 'Employé·e en hôtellerie-intendance AFP', resume: "Le métier, la formation en 2 ans, ce qu'on apprend." },
    ] },
    { id: 'essayer', label: 'Essayer et trouver une place' },
    { id: 'concret', label: "L'apprentissage, concrètement" },
  ] },
  { id: 'adulte', label: 'Je suis adulte et je veux me former', detail: "Reconversion, diplôme à l'âge adulte", rubrique: '/se-former/', themes: [
    // Du cas le plus fréquent au plus particulier.
    { id: 'experience', label: "J'ai de l'expérience dans le métier", detail: "L'article 32 : 5 ans d'expérience, dont 3 en hôtellerie-intendance" },
    { id: 'chomage', label: 'Je suis au chômage', detail: "L'AFO : un apprentissage avec un salaire, dès 30 ans" },
    { id: 'apprentissage', label: 'Faire un apprentissage en entreprise', detail: 'Comme les jeunes, avec un contrat d’apprentissage' },
    { id: 'arrivee', label: 'Je suis arrivé·e récemment en Suisse', detail: "Le préapprentissage d'intégration, de 18 à 35 ans" },
  ] },
  { id: 'apprenti', label: 'Je suis en apprentissage', detail: 'Apprenti·e CFC ou AFP', rubrique: '/en-apprentissage/', themes: [
    { id: 'droits', label: 'Mon contrat et mes droits' },
    { id: 'formation', label: 'Mon dossier de formation', detail: 'WIGL, le rapport de chaque semestre, mes objectifs' },
    { id: 'horaires', label: 'Mes horaires et mes frais' },
    { id: 'cours', label: "Les cours et l'examen", liens: [
      { href: '/examen/', label: 'Préparer l’examen final', resume: 'Où sont les points, les exemples officiels pour s’entraîner et le calcul de la note, CFC et AFP.' },
    ] },
    { id: 'aide', label: "J'ai besoin d'aide" },
  ] },
  { id: 'entreprise', label: 'Mon entreprise veut former', detail: 'Hôtel, EMS, hôpital, foyer, crèche', rubrique: '/former/#entreprise', themes: [
    { id: 'commencer', label: 'Devenir entreprise formatrice', detail: 'Le rôle, les devoirs, l’autorisation de former' },
    { id: 'engager', label: 'Engager un apprenti', detail: 'Recruter, signer le contrat, le salaire' },
    { id: 'preparer', label: 'Préparer la formation', detail: 'Programme, départements, dossier numérique', liens: [
      { href: '/former/guide-formateur/', label: 'Le guide du formateur CFC', resume: 'Semestre par semestre : où placer l’apprenti, quoi enseigner, quels mandats. En ligne ou à imprimer.' },
      { href: '/former/guide-formateur-afp/', label: 'Le guide du formateur AFP', resume: 'Semestre par semestre pour l’AFP en 2 ans : où placer l’apprenti, quoi enseigner, quels mandats. En ligne ou à imprimer.' },
    ] },
    { id: 'accompagner', label: 'Me faire accompagner', detail: 'Mentorat de l’OFPC, rendez-vous des formateurs' },
  ] },
  { id: 'formateur', label: 'Je forme déjà un apprenti', detail: 'Formatrice, formateur en entreprise', rubrique: '/former/#formateur', themes: [
    { id: 'suivi', label: 'Le suivi au quotidien', liens: [
      { href: '/former/guide-formateur/', label: 'Le guide du formateur CFC', resume: 'Semestre par semestre : où placer l’apprenti, quoi enseigner, quels mandats. En ligne ou à imprimer.' },
      { href: '/former/guide-formateur-afp/', label: 'Le guide du formateur AFP', resume: 'Semestre par semestre pour l’AFP en 2 ans : où placer l’apprenti, quoi enseigner, quels mandats. En ligne ou à imprimer.' },
    ] },
    { id: 'contrat', label: 'Contrat, horaires et frais' },
    { id: 'difficulte', label: 'Un apprenti en difficulté' },
    { id: 'examen', label: "L'examen final", liens: [
      { href: '/examen/', label: 'Préparer l’examen final', resume: 'Où sont les points, organiser un examen blanc avec les séries zéro, calculer la note.' },
    ] },
  ] },
  { id: 'evaluer', label: 'Je suis expert·e ou commissaire', detail: 'Ou je souhaite le devenir', rubrique: '/evaluer/', themes: [
    { id: 'devenir', label: 'Devenir expert·e ou commissaire' },
    { id: 'mission', label: 'Ma mission' },
  ] },
];

/** Toutes les clés « profil/thème », dans l'ordre d'affichage. */
export const CLES_PARCOURS = PROFILS.flatMap((p) => p.themes.map((t) => `${p.id}/${t.id}`)) as [string, ...string[]];
