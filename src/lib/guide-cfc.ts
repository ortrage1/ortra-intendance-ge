// Données du guide du formateur CFC (page /former/guide-formateur/).
// Les semaines et les mandats viennent des repères CFC (src/content/reperes/cfc.json) ;
// ce fichier ajoute ce que les repères n'ont pas : les objectifs du programme par semestre.
// Source : programme de formation pour les entreprises formatrices (SEFRI 2023, révisé en juillet 2025).

export type Option = 'h' | 'i';

/** Objectifs réservés à une option du contrat : h = hôtellerie (langue), i = intendance (cuisine simple). */
export const OPTION_DE: Record<string, Option> = {
  'a2.6': 'h', 'a3.3': 'h', 'a3.4': 'h',
  'b1.5': 'i', 'b1.7': 'i', 'b1.8': 'i',
};

/** Objectifs évaluables en entreprise, en mots simples : [titre, explication]. */
export const OBJECTIFS: Record<string, [string, string]> = {
  'a1.1': ['Présentation soignée', 'Tenue propre et complète, cheveux, mains et ongles soignés, selon le règlement de la maison.'],
  'a1.2': ['Culture d’entreprise', 'Appliquer le style de la maison (ton, tenue, manières) dans sa propre image.'],
  'a1.3': ['Impact et comportement', 'Après une situation, se demander : quel effet ai-je eu sur l’hôte, le collègue, le chef ?'],
  'a1.4': ['Communication', 'Parler et se tenir correctement avec hôtes, clients, chefs et collègues.'],
  'a1.6': ['Cultures et diversité', 'Tenir compte des habitudes et des formes de politesse d’autres cultures.'],
  'a1.7': ['Outils de communication', 'Utiliser téléphone, mail, intranet de la maison selon les règles et le destinataire.'],
  'a2.1': ['Hospitalité', 'Accueillir et prendre congé de façon que l’hôte se sente bien et en confiance.'],
  'a2.2': ['Désirs des hôtes', 'Repérer ce que l’hôte souhaite, attend et ce dont il a besoin.'],
  'a2.3': ['Types d’hôtes', 'Reconnaître les types d’hôtes à leur comportement et s’adapter.'],
  'a2.4': ['Conseiller', 'Conseiller l’hôte selon son besoin et la situation.'],
  'a2.5': ['Orientation service', 'Adapter la prestation aux souhaits de l’hôte, de façon professionnelle.'],
  'a2.6': ['Conversation en langue étrangère', 'Tenir une conversation simple avec un hôte en 2e langue nationale ou en anglais.'],
  'a3.1': ['Avis et réclamations', 'Recevoir un avis ou une plainte selon les règles de la maison.'],
  'a3.2': ['Situations tendues', 'Gérer une discussion difficile ou un conflit, et appeler de l’aide si besoin.'],
  'a3.3': ['Comprendre un message étranger', 'Transmettre en français un message reçu en 2e langue ou en anglais.'],
  'a3.4': ['Informer en langue étrangère', 'Donner une information simple en 2e langue ou en anglais.'],
  'a4.1': ['Promouvoir les ventes', 'Mettre en avant les offres et prestations (suggestion, affichage, conseil).'],
  'a4.3': ['Petits événements', 'Organiser, préparer et réaliser un petit événement (apéritif, séance, fête).'],
  'a5.1': ['Arrivée des hôtes', 'Faire les tâches à l’arrivée selon le système de la maison (enregistrement, informations).'],
  'a5.2': ['Départ des hôtes', 'Faire les tâches au départ (facture, restitution, suite à donner).'],
  'a5.3': ['Réservations', 'Prendre une réservation ou une demande de renseignements et la traiter.'],
  'a5.4': ['Saisie de données', 'Saisir les données des hôtes, partenaires et collègues dans le logiciel.'],
  'a6.1': ['Besoins particuliers', 'Repérer un hôte avec des besoins physiques ou psychiques particuliers et l’aider.'],
  'a6.2': ['Contact adapté', 'Adapter sa façon d’être et les mesures pour ces hôtes.'],
  'a6.3': ['Urgences', 'Réagir en cas d’urgence, donner les premiers secours, alerter.'],
  'b1.1': ['Préparer et dresser', 'Préparer et présenter boissons et mets selon les directives, sans gaspiller.'],
  'b1.2': ['Tables et buffets', 'Mettre les tables et monter un buffet selon l’occasion.'],
  'b1.3': ['Hygiène au service', 'Règles d’hygiène, de sécurité et de santé au service des boissons et des mets.'],
  'b1.4': ['Préparer des boissons', 'Cafés, thés, boissons froides de la liste de référence.'],
  'b1.5': ['Plats simples', 'Œufs, sandwiches, assiettes froides, salades, mets régénérés.'],
  'b1.7': ['Appareils de cuisine', 'Steamer, micro-ondes, appareil de régénération : bien les utiliser.'],
  'b1.8': ['Hygiène en cuisine', 'Règles d’hygiène, de sécurité et de santé en préparant des plats simples.'],
  'b2.1': ['Conseiller boissons et mets', 'Recommander l’offre de la maison selon l’hôte et la situation.'],
  'b2.4': ['Types de service', 'Appliquer les règles de service et les systèmes de distribution (assiette, buffet, chariot).'],
  'b3.1': ['Machines du service', 'Utiliser machine à café, mixeur et autres appareils du service.'],
  'b3.2': ['Nettoyer les machines du service', 'Les nettoyer et les entretenir.'],
  'b3.3': ['Défauts au service', 'Analyser un défaut, le régler ou le signaler pour réparation.'],
  'b4.1': ['Circuit de la vaisselle', 'Débarrasser, trier, laver, ranger dans le bon ordre.'],
  'b4.2': ['Produits de vaisselle', 'Le bon produit au bon dosage, en préservant l’environnement.'],
  'b4.4': ['Lave-vaisselle', 'Utiliser et nettoyer lave-vaisselle à tapis et lave-verres.'],
  'c1.1': ['Mettre en place un local', 'Préparer une salle ou une chambre pour l’usage prévu.'],
  'c1.2': ['Aménager et décorer', 'Décorer locaux et tables selon l’occasion.'],
  'c1.3': ['Plantes et fleurs', 'Soigner plantes, fleurs coupées et décorations, sans gaspiller.'],
  'c1.4': ['Règles d’aménagement', 'Hygiène, sécurité, santé et environnement en aménageant les locaux.'],
  'c2.2': ['Organiser le nettoyage', 'Planifier nettoyage de contrôle, courant, intermédiaire, à fond et désinfection.'],
  'c2.3': ['Nettoyer', 'Faire ces nettoyages dans les locaux et sur les équipements, en économisant les ressources.'],
  'c2.4': ['Contrôler', 'Vérifier avec la liste de contrôle : complet, propre, appareils en état de marche.'],
  'c2.5': ['Règles du nettoyage', 'Hygiène, sécurité, santé et environnement en nettoyant.'],
  'c3.1': ['Machines de nettoyage', 'Aspirateurs, autolaveuse, monobrosse, injection-extraction : utiliser sans se faire mal.'],
  'c3.2': ['Produits de nettoyage', 'Choisir le bon produit, économique et écologique, selon le fabricant.'],
  'c3.3': ['Doser', 'Doser juste : ni trop, ni trop peu.'],
  'c3.4': ['Entretenir les machines', 'Nettoyer et entretenir les machines de nettoyage selon le fabricant.'],
  'c3.5': ['Pannes et dégâts', 'Repérer un défaut ou un dégât sur une machine et faire le nécessaire.'],
  'd1.3': ['Organiser le circuit du linge', 'Planifier les étapes pour que le linge circule sans perte de temps.'],
  'd1.5': ['Trier le linge', 'Par traitement, couleur et degré de saleté, linge de la maison et des clients.'],
  'd1.6': ['Ergonomie', 'Porter, charger, plier sans se faire mal.'],
  'd1.7': ['Traiter le linge', 'Laver, sécher, repasser, plier selon la méthode de la maison.'],
  'd1.8': ['Remettre en état', 'Recoudre un bouton ou une couture, repriser, marquer un vêtement.'],
  'd1.9': ['Linge infectieux', 'Préparer le linge infectieux pour le lavage avec les règles d’hygiène.'],
  'd1.10': ['Contrôler le linge', 'Propreté, qualité, rien ne manque.'],
  'd1.11': ['Blanchisserie externe', 'Commander, contrôler la livraison (bon, quantité, qualité), réagir aux défauts.'],
  'd1.12': ['Règles du linge', 'Hygiène, sécurité, santé et environnement dans le traitement du linge.'],
  'd2.1': ['Machines de la blanchisserie', 'Lave-linge, sèche-linge, repassage, calandre, machine à coudre, avec les bonnes lessives.'],
  'd2.3': ['Doser les lessives', 'Doser selon la méthode, de façon écologique et économique.'],
  'd2.4': ['Règles des machines et lessives', 'Sécurité et hygiène avec les machines et les produits.'],
  'd2.5': ['Nettoyer la blanchisserie', 'Nettoyer les machines selon le fabricant.'],
  'd2.6': ['Pannes en blanchisserie', 'Repérer un défaut ou un dégât et faire le nécessaire.'],
  'e1.1': ['Processus de la maison', 'Suivre les processus définis (établissement certifié).'],
  'e1.2': ['Qualité', 'Respecter les normes de qualité et participer aux améliorations.'],
  'e1.4': ['Voies hiérarchiques', 'Savoir à qui s’adresser selon l’organigramme.'],
  'e1.5': ['Charte', 'Appliquer la charte de la maison au quotidien.'],
  'e1.6': ['Analyser son travail', 'Regarder sa propre façon de faire et l’améliorer.'],
  'e1.7': ['Planifier son travail', 'Utiliser les outils de planification (plan de travail, listes).'],
  'e1.8': ['Prestataires externes', 'Travailler avec les sous-traitants et les prestations pour des tiers.'],
  'e1.9': ['Confidentialité', 'Secret professionnel et protection des données des hôtes et patients.'],
  'e2.1': ['Équipes interdisciplinaires', 'Collaborer avec les soins, la cuisine, la technique, la réception.'],
  'e2.2': ['Représenter l’intendance', 'Défendre le point de vue de l’intendance dans une séance ou un groupe de projet.'],
  'e2.3': ['Aider à résoudre', 'Repérer conflits et malentendus dans l’équipe et aider à les régler.'],
  'e3.1': ['Gestion des stocks', 'Commander, réceptionner, stocker, sortir selon le système de la maison.'],
  'e3.2': ['Étiqueter et stocker', 'Étiqueter les aliments entamés et les mets préparés, les ranger selon les règles.'],
  'e3.3': ['Gaspillage alimentaire', 'Utiliser les aliments avec respect et en jeter le moins possible.'],
  'e3.4': ['Déchets', 'Trier recyclables et déchets selon le concept de la maison.'],
  'e4.1': ['Documents qualité', 'Créer des documents pour l’assurance qualité (listes de contrôle, relevés).'],
  'e4.2': ['Correspondance', 'Écrire un mail ou une lettre simple selon le modèle de la maison.'],
  'e4.3': ['Documents pratiques', 'Créer et utiliser des documents de travail (plan de nettoyage, fiche de poste).'],
  'e4.4': ['Caisse et commandes', 'Utiliser le système de commande et de paiement.'],
  'e5.1': ['Instruire', 'Montrer un travail à un collègue ou un stagiaire, avec une méthode.'],
  'e6.1': ['Sécurité et santé', 'Appliquer le concept sécurité : travail, santé, incendie.'],
};

const NETTOYAGE = 'c2.2 c2.3 c2.4 c2.5 c3.1 c3.2 c3.3 c3.4 c3.5';

export interface SemestreGuide {
  numero: number;
  periode: string;
  theme: string;
  resume: string;
  ecole: string;
  cie: string;
  objectifs: string[];
  noteSemaines?: string;
}

export const SEMESTRES: SemestreGuide[] = [
  { numero: 1, periode: 'année 1, août à janvier', theme: 'Nettoyage et linge sale',
    resume: 'Les bases du métier : nettoyage de contrôle et courant, et circuit du linge côté sale. Dès le départ : tenue impeccable, sécurité, et savoir réagir en cas d’urgence.',
    ecole: 'Accueil et communication 30 · nettoyage 60 · organisation 10. Thèmes : présentation personnelle, communication, objectifs du nettoyage, nettoyage des locaux, produits, sécurité au travail.',
    cie: 'CIE 1 (3 jours) : introduction, puis 1 jour chacun pour la présentation et la communication, le nettoyage et l’aménagement, le circuit du linge.',
    objectifs: `a6.3 ${NETTOYAGE} d1.3 d1.5 d1.6 d1.7 d1.10 d1.12 d2.1 d2.3 d2.4 d2.6 e1.1 e1.2 e1.4 e1.6 e1.7 e1.9 e4.1 e4.3 e6.1`.split(' ') },
  { numero: 2, periode: 'année 1, février à juillet', theme: 'Service, vaisselle, caisse',
    resume: '13 semaines au service : machines à café, vaisselle, caisse, stock et déchets. Le nettoyage continue avec le nettoyage intermédiaire. Pas de linge prévu chez vous ce semestre : il en fait 60 leçons à l’école.',
    ecole: 'Service 20 · linge 60 · organisation 20. Thèmes : découvrir et préparer boissons et mets, circuit du linge, processus opérationnels.',
    cie: 'CIE 2 (4 jours) : présentation et communication 1,5 jour, service de boissons et de mets 2,5 jours.',
    objectifs: `a1.4 b3.1 b3.2 b3.3 b4.1 b4.2 b4.4 ${NETTOYAGE} e1.1 e1.2 e1.6 e1.7 e2.1 e3.1 e3.4 e4.1 e4.3 e4.4 e6.1`.split(' ') },
  { numero: 3, periode: 'année 2, août à janvier', theme: 'Buffet, salles, linge propre',
    resume: 'Premier vrai contact avec les hôtes : hospitalité, buffet, boissons. Il aménage et décore les salles, soigne les plantes, et passe au linge côté propre avec la remise en état.',
    ecole: 'Accueil 30 · service 30 · nettoyage 40. Thèmes : conseiller les clients, langue étrangère, lavage de la vaisselle et ses machines, aménagement de locaux, moyens de contrôle, machines de nettoyage.',
    cie: 'CIE 3 (4 jours) : nettoyage et aménagement 2 jours, circuit du linge 2 jours.',
    objectifs: `a1.1 a1.4 a2.1 a2.6 a3.3 a3.4 a6.3 b1.1 b1.2 b1.3 b1.4 b1.5 b1.7 b1.8 c1.1 c1.2 c1.3 c1.4 ${NETTOYAGE} d1.3 d1.6 d1.7 d1.8 d1.12 d2.4 d2.5 d2.6 e1.1 e1.2 e1.6 e1.7 e1.9 e3.3 e4.1 e4.3 e6.1`.split(' ') },
  { numero: 4, periode: 'année 2, février à juillet', theme: 'Allergènes, nettoyage à fond, instruire',
    resume: 'Il renseigne les hôtes sur les allergènes, fait le nettoyage à fond, organise le circuit du linge et, pour la première fois, montre un travail à un collègue.',
    ecole: 'Accueil 20 · service 30 · organisation 50. Thèmes : langue étrangère, présentation et préparation de boissons et mets, gestion des stocks, assurance qualité, instruction des collaborateurs.',
    cie: 'CIE 4 (4 jours) : présentation et communication 1,5 jour, service de boissons et de mets 2,5 jours.',
    objectifs: `a1.1 a1.3 a1.4 a1.6 a2.1 a2.2 a2.3 a2.6 a3.3 a3.4 b1.5 b1.7 b1.8 b2.4 c1.1 c1.2 c1.3 c1.4 ${NETTOYAGE} d1.3 d1.6 d1.10 d1.11 d1.12 d2.1 d2.4 d2.6 e1.1 e1.2 e1.4 e1.6 e1.7 e1.8 e3.1 e3.2 e4.1 e4.3 e5.1 e6.1`.split(' ') },
  { numero: 5, periode: 'année 3, août à janvier', theme: 'Réception, événements, conseil',
    resume: '10 semaines d’accueil : arrivées, départs, réservations, saisie de données, petits événements, conseil et promotion. Il instruit un collègue au circuit du linge.',
    ecole: 'Accueil 60 · nettoyage 30 · organisation 10. Thèmes : cultures et diversité, langue étrangère, promotion des ventes, arrivée et départ des clients, organisation du nettoyage, instruction.',
    cie: 'CIE 5 (4 jours) : 1 jour chacun pour la communication, le service, le nettoyage et le linge.',
    objectifs: `a1.1 a1.3 a1.4 a1.6 a1.7 a2.1 a2.3 a2.4 a2.5 a2.6 a3.3 a3.4 a4.1 a4.3 a5.1 a5.2 a5.3 a5.4 a6.1 a6.2 b1.2 b1.3 b1.4 b1.5 b1.7 b1.8 b2.1 b2.4 ${NETTOYAGE} d1.3 d1.5 d1.6 d1.7 d1.8 d1.10 d1.11 d1.12 d2.1 d2.3 d2.4 d2.6 e1.1 e1.2 e1.4 e1.6 e1.7 e1.9 e2.1 e2.2 e4.1 e4.2 e4.3 e5.1 e6.1`.split(' ') },
  { numero: 6, periode: 'année 3, février à juillet', theme: 'Conseiller, réclamations, examen',
    resume: 'Encadrer et conseiller les hôtes, gérer avis, réclamations et conflits, nettoyage à fond, linge infectieux. Et préparer les 6 heures de l’examen pratique.',
    ecole: 'Accueil 40 · linge 30 · organisation 30. Thèmes : langue étrangère, réalisation d’événements, linge de l’entreprise et des clients, linge infectieux, gestion de la qualité, instruction.',
    cie: 'Pas de nouveau cours. Le contrôle de compétences CIE fait le bilan des évaluations reçues aux CIE.',
    objectifs: `a1.2 a1.3 a1.4 a1.7 a2.5 a2.6 a3.1 a3.2 a3.3 a3.4 ${NETTOYAGE} d1.9 d1.12 e1.1 e1.2 e1.4 e1.5 e1.6 e1.7 e2.3 e4.1 e4.3 e6.1`.split(' '),
    noteSemaines: 'Aucune semaine de linge n’est prévue ce semestre, mais le mandat 603 (linge infectieux) est à faire : réservez-lui quelques jours.' },
];

/** Semestre où chaque objectif apparaît pour la première fois. */
export const PREMIER_SEMESTRE: Record<string, number> = SEMESTRES.reduce<Record<string, number>>((acc, s) => {
  for (const o of s.objectifs) acc[o] ??= s.numero;
  return acc;
}, {});

/** Tâches administratives du formateur pour un semestre. */
export const paperasse = (n: number): [string, string][] => [
  ...(n === 1 ? [['essai', 'Entretien de fin de période d’essai'] as [string, string]] : []),
  ['plan', 'Mettre les mandats pratiques au planning'],
  ['eval', 'Évaluer chaque mandat juste après'],
  ['dossier', 'Contrôler le dossier de formation'],
  ['rapport', 'Remplir le rapport de formation et en parler avec l’apprenti'],
  ...(n === 4 ? [['avenir', 'Si c’est utile : premières discussions sur la suite (par exemple les SwissSkills)'] as [string, string]] : []),
  ...(n === 6 ? [['certificat', 'Établir le certificat de formation, avec l’option choisie'] as [string, string]] : []),
];

export const ROUTINE = [
  { quand: 'Début de semestre', duree: '30 min avec l’apprenti', faire: ['Lire ensemble la fiche du semestre.', 'Faire le plan de rotation avec les semaines conseillées.', 'Mettre au planning les dates des mandats pratiques, de l’école et du CIE.'] },
  { quand: 'Chaque semaine', duree: '10 min au briefing', faire: ['Choisir 1 objectif « nouveau » et le lui confier pendant le travail.', 'Lui faire expliquer la marche à suivre (produit, dosage, ordre des étapes).', 'En fin de journée : « Qu’as-tu appris ? Qu’est-ce qui a coincé ? »'] },
  { quand: 'Chaque mois', duree: '20 min', faire: ['Contrôler le dossier de formation.', 'Lui faire faire un contrôle avec la liste de la maison (chambre, linge, plonge) devant vous.', 'Vérifier qu’il a bien utilisé toutes les machines du secteur.'] },
  { quand: 'Après chaque mandat', duree: '10 min, à chaud', faire: ['Évaluer tout de suite : ce qui est bien, ce qui manque, l’appréciation A-B-C-D.', 'Ces appréciations aident à remplir le rapport de formation.'] },
  { quand: 'Fin de semestre', duree: '45 min', faire: ['Rapport de formation (formulaire CSFO), rempli par vous en personne. L’outil du dossier affiche les moyennes des mandats pour vous aider.', 'Entretien avec l’apprenti, puis signature.'] },
];

export const EXAMEN_TEMPS = [
  { minutes: 90, quoi: 'Accueil et service (A, B)', d: 'A' },
  { minutes: 60, quoi: 'Accueil et service, avec l’option (A, B)', d: 'B' },
  { minutes: 90, quoi: 'Nettoyage et organisation (C, E)', d: 'C' },
  { minutes: 90, quoi: 'Linge et organisation (D, E)', d: 'D' },
  { minutes: 30, quoi: 'Entretien professionnel, tous les domaines', d: 'E' },
];

export const EXAMEN_POIDS = [
  { part: 30, quoi: 'A + B · Accueil et service (2 h 30)' },
  { part: 50, quoi: 'C + D + E · Nettoyage, linge, organisation (3 h)' },
  { part: 20, quoi: 'Entretien professionnel (30 min)' },
];

/** Équipement minimum : [élément, précision éventuelle]. */
export const EQUIPEMENT: [string, string?][] = [
  ['Accueil ou réception pour informer et renseigner'],
  ['Lieu de restauration avec tables, service et caisse', 'restaurant, cafétéria ou restaurant du personnel'],
  ['Lieu équipé pour organiser des événements'],
  ['Économat food et non food'],
  ['Verres, vaisselle, couverts ; café et thé'],
  ['Four ou combi-steamer pour les produits de boulangerie'],
  ['Réfrigération et congélation'],
  ['Plonge (lieu pour la vaisselle)'],
  ['Locaux de nettoyage et de machines'],
  ['Séjour, chambres, salles d’eau, stockage, locaux techniques, bureau'],
  ['Plantes'],
  ['Machines et ustensiles pour les nettoyages d’entretien, intermédiaire et à fond', 'aspirateurs, autolaveuse, monobrosse, injection-extraction'],
  ['Blanchisserie avec zone sale et zone propre séparées', 'ou une blanchisserie externe'],
  ['Poste pour le travail administratif'],
  ['Concept de restauration', 'offre du jour simple et offre simple pour les événements'],
  ['Concept de nettoyage et d’hygiène', 'avec instructions de travail et listes de contrôle'],
  ['Concept HACCP'],
  ['Concept de gestion des déchets'],
  ['Concept de sécurité au travail et de protection de la santé'],
  ['Option intendance : recettes et descriptions de processus pour les repas simples'],
];

export const JARGON: [string, string][] = [
  ['Vert foncé · vert clair', 'Dans le programme : vert foncé = instruire et faire appliquer ce semestre ; vert clair = approfondir.'],
  ['DCO A à E', 'Les domaines du métier : A accueil et communication, B service, C nettoyage et locaux, D linge, E organisation.'],
  ['« -E » · « -EP »', 'a2.1-E = objectif pour l’entreprise, donc pour vous. « -EP » = vu seulement à l’école.'],
  ['* et **', '* = seulement avec l’option hôtellerie (langue). ** = seulement avec l’option intendance (cuisine simple).'],
  ['C3 à C5', 'Ce qu’on attend. C3 : il le fait. C4 : il analyse et adapte. C5 : il évalue et propose mieux.'],
  ['MPE 301', 'Mandat pratique en entreprise, semestre 3, mandat 1. Dans le programme, il s’écrit MPE3_CFC_01.'],
  ['EP · CIE · MCIE', 'École professionnelle · cours interentreprises (5 cours, 19 jours) · mandat pratique fait au CIE.'],
  ['Contrôle de compétences CIE', 'Le bilan des CIE, fait à partir des évaluations des instructeurs sur chaque mandat du CIE.'],
  ['Dossier de formation', 'L’outil en ligne de l’OrTra intendance et d’Hotel & Gastro formation qui relie les 3 lieux. L’apprenti le tient, vous le contrôlez.'],
  ['Rapport de formation', 'Le bilan CSFO de chaque semestre, rempli par vous.'],
  ['Documents de référence', 'Des situations types, 5 établissements fictifs (hôpital, hôtels, home…) et des listes de machines, boissons et mets, nettoyages et réparations. Les mandats s’appuient dessus.'],
  ['QP · TPP', 'Procédure de qualification (l’examen final) · travail pratique prescrit (les 6 heures sur le terrain).'],
];

/** Tout ce qu'une page « guide du formateur » affiche, pour une formation. */
export interface Guide {
  id: 'cfc' | 'afp';
  objectifs: Record<string, [string, string]>;
  /** Objectifs réservés à une option du contrat ; vide si la formation n'a pas d'option. */
  optionDe: Record<string, Option>;
  semestres: SemestreGuide[];
  paperasse: (n: number) => [string, string][];
  routine: typeof ROUTINE;
  examen: {
    duree: string;
    /** Texte HTML simple (strong). */
    texte: string;
    temps: { minutes: number; quoi: string; d: 'A' | 'B' | 'C' | 'D' | 'E' }[];
    poids: { part: number; quoi: string }[];
    conseil: string;
  };
  equipement: [string, string?][];
  jargon: [string, string][];
}

export const GUIDE_CFC: Guide = {
  id: 'cfc',
  objectifs: OBJECTIFS,
  optionDe: OPTION_DE,
  semestres: SEMESTRES,
  paperasse,
  routine: ROUTINE,
  examen: {
    duree: '6 heures',
    texte: 'Le travail pratique (TPP) compte pour 60 % de la note finale et c’est une <strong>note éliminatoire</strong> : insuffisante, l’apprenti échoue. Il reçoit plusieurs mandats qu’il planifie et exécute. Dans la partie nettoyage ou linge, il doit aussi <strong>instruire quelqu’un</strong>.',
    temps: EXAMEN_TEMPS as Guide['examen']['temps'],
    poids: EXAMEN_POIDS,
    conseil: 'Le <strong>dossier de formation est autorisé</strong> pendant l’examen : bien tenu pendant 3 ans, c’est une vraie préparation. Entraînez l’apprenti à instruire un collègue : c’est exigé à l’examen et au programme dès le semestre 4.',
  },
  equipement: EQUIPEMENT,
  jargon: JARGON,
};
