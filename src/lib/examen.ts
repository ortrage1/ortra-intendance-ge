// Données de la rubrique « L'examen » (pages /examen/cfc/ et /examen/afp/).
// Sources : dispositions d'exécution CFC (15 novembre 2025), factsheets CFC et AFP (mai 2025),
// séries zéro et grilles d'évaluation publiées par Hotel & Gastro formation Suisse :
// https://hotelgastro.ch/fr/ausbildung/hotellerie-intendance-afp-cfc/
// Les points par bloc additionnent les critères des grilles de la série zéro.
import type { Domaine } from './reperes';

const HG = 'https://hotelgastro.ch/wp-content/uploads/2026';

export interface Bloc { nom: string; d: Domaine | 'N'; points: number }
export interface Doc { label: string; url: string }
export interface Epreuve {
  id: string;
  titre: string;
  duree: string;
  max: number;
  /** La grille accepte les demi-points (seulement la grille CFC accueil et service de 90 min). */
  demiPoints?: boolean;
  /** Variante : la grille dépend d'un choix (option du contrat, lieu de l'instruction). */
  variante?: string;
  exemple: string;
  blocs?: Bloc[];
  grosPoints?: string[];
  note?: string;
  entrainement: string[];
  docs: Doc[];
}
export interface Position { n: 1 | 2 | 3; titre: string; poids: number; duree: string; resume: string; epreuves: Epreuve[] }
export interface Examen {
  id: 'cfc' | 'afp';
  sigle: string;
  duree: string;
  journee: [string, string][];
  positions: Position[];
  dispositions: Doc;
  /** Variantes à choisir dans le calculateur : [nom du choix, options [libellé, id d'épreuve]]. */
  choix: { label: string; options: [string, string][] }[];
}

const NORMES: Bloc = { nom: 'Normes professionnelles', d: 'N', points: 3 };

const ENTRETIEN_ENTRAINEMENT = [
  'Choisissez une entreprise de référence (hôpital, EMS, hôtel…) et expliquez à voix haute, en 3 minutes, comment vous y feriez une tâche : préparation, étapes, sécurité, contrôle.',
  'Répondez en phrases complètes, avec les termes techniques. Faites-vous enregistrer et réécoutez-vous.',
  'Pour chaque domaine (A à E), préparez un exemple vécu dans votre entreprise que vous pouvez raconter.',
  'Demandez à votre formateur de vous poser des questions ouvertes (« comment », « pourquoi », « que faites-vous si… »).',
];

export const EXAMEN_CFC: Examen = {
  id: 'cfc',
  sigle: 'CFC',
  duree: '6 heures',
  dispositions: { label: 'Dispositions d’exécution CFC (PDF)', url: `${HG}/02/01_Dispositions_dexecution_relatives_a_la_procedure_de_qualification_avec_examen_final-1.pdf` },
  journee: [
    ['90 min', 'Nettoyage et organisation (C et E)'],
    ['30 min', 'Pause'],
    ['90 min', 'Linge et organisation (D et E)'],
    ['60 min', 'Pause de midi'],
    ['90 min', 'Accueil et service (A et B)'],
    ['30 min', 'Pause'],
    ['60 min', 'Accueil et service, avec l’option du contrat'],
    ['35 min', 'Entretien professionnel (5 min de lecture + 30 min)'],
  ],
  choix: [
    { label: 'Option du contrat', options: [['Hôtellerie', 'cfc-ab-hot'], ['Intendance', 'cfc-ab-int']] },
    { label: 'L’instruction a lieu en', options: [['Nettoyage (C)', 'cfc-de-ecrit'], ['Linge (D)', 'cfc-de-instr']] },
  ],
  positions: [
    {
      n: 1, titre: 'Accueil et service', poids: 30, duree: '150 min',
      resume: 'Deux épreuves avec des clients joués par les expert·es : un événement à organiser, puis une situation liée à l’option du contrat.',
      epreuves: [
        {
          id: 'cfc-ab', titre: 'Organiser un événement et servir', duree: '90 min', max: 56, demiPoints: true,
          exemple: 'Un client veut organiser un repas de fête. Vous établissez la carte de menu, dressez une table modèle décorée, accueillez les clients, les conseillez, servez les boissons, signalez un appareil défectueux et prenez une réservation.',
          blocs: [
            { nom: 'Présentation et contact', d: 'A', points: 5 },
            { nom: 'Accueillir les hôtes', d: 'A', points: 7 },
            { nom: 'Réclamations', d: 'A', points: 4 },
            { nom: 'Document promotionnel et planning', d: 'A', points: 10 },
            { nom: 'Réservation', d: 'A', points: 4 },
            { nom: 'Besoins particuliers', d: 'A', points: 1 },
            { nom: 'Table, buffet et boissons', d: 'B', points: 13 },
            { nom: 'Conseiller et servir', d: 'B', points: 6 },
            { nom: 'Machines du service', d: 'B', points: 3 },
            NORMES,
          ],
          grosPoints: [
            'Le document écrit (carte, invitation, flyer) : clair, adapté à la situation, avec le quoi, où et quand : 6 points.',
            'Dresser la table : nappe et molleton, verres et couverts contrôlés, décoration de trois éléments : 9 points.',
            'Les règles de politesse : se présenter, vouvoyer, utiliser le nom du client : 3 points.',
            'Résoudre la réclamation : s’excuser, proposer une solution réaliste : 3 points.',
            'Remplir le formulaire de réservation entièrement : 3 points.',
            'Conseiller mets et boissons selon les goûts du client : 3 points.',
          ],
          entrainement: [
            'Rédigez en 15 minutes une carte de menu ou une invitation pour une fête (avec une variante végétarienne et des boissons avec et sans alcool).',
            'Dressez une table pour 4 à 6 personnes avec une décoration de trois éléments différents, puis faites contrôler la propreté des verres.',
            'Jouez l’accueil d’un client avec votre formateur : saluer, se présenter, conseiller, prendre congé.',
            'Entraînez-vous à remplir un formulaire de réservation complet pendant un appel.',
          ],
          docs: [
            { label: 'Épreuve d’exemple (candidat)', url: `${HG}/10/F-Allgemein-Auftrag-12-VPA-HKB-AB-EFZ-Kand.pdf` },
            { label: 'Grille d’évaluation (Excel)', url: `${HG}/10/F-Allgemein_Bewertungsraster_HK_A_B_EFZ.xlsx` },
          ],
        },
        {
          id: 'cfc-ab-hot', titre: 'Option hôtellerie : check-in, check-out et langue', duree: '60 min', max: 33, variante: 'Hôtellerie',
          exemple: 'Un hôte arrive ou repart. Vous faites le check-in ou le check-out en anglais ou dans une 2e langue nationale, vendez une offre, préparez une boisson ou une collation, puis débarrassez et lancez le lave-verres.',
          blocs: [
            { nom: 'Présentation et contact', d: 'A', points: 5 },
            { nom: 'Accueillir les hôtes', d: 'A', points: 5 },
            { nom: 'Parler en langue étrangère', d: 'A', points: 6 },
            { nom: 'Réclamations', d: 'A', points: 4 },
            { nom: 'Boissons', d: 'B', points: 4 },
            { nom: 'Débarrasser et nettoyer', d: 'B', points: 3 },
            { nom: 'Vaisselle et machine', d: 'B', points: 4 },
            NORMES,
          ],
          grosPoints: [
            'Parler en langue étrangère : expression fluide, bonne compréhension, transmettre un message : 6 points.',
            'Politesse, réclamation, boisson selon les souhaits, débarrasser, circuit de la vaisselle : 3 points chacun.',
          ],
          note: 'Les critères de la série zéro totalisent 34 points ; la grille annonce un maximum de 33.',
          entrainement: [
            'Apprenez les phrases du check-in et du check-out en anglais ou en allemand, et jouez-les avec un collègue.',
            'Présentez une offre de l’hôtel (wellness, excursion) en 1 minute dans la langue choisie.',
            'Débarrassez une table, rechargez et lancez le lave-verres en vérifiant qu’il fonctionne.',
          ],
          docs: [
            { label: 'Exemple 3 (candidat)', url: `${HG}/10/Tache-3-VPA-CDO-AB-Cand.pdf` },
            { label: 'Exemple 4 (candidat)', url: `${HG}/10/Tache-4-VPA-CDO-AB-Cand.pdf` },
            { label: 'Grille hôtellerie (Excel)', url: `${HG}/10/Grille-devaluation-CDO-AB-Hotellerie.xlsx` },
            { label: 'Phrases utiles en anglais (PDF)', url: `${HG}/10/Formulierunge_Englisch_Schwerpunkt_Hotellerie.pdf-1.pdf` },
          ],
        },
        {
          id: 'cfc-ab-int', titre: 'Option intendance : accueil et plats simples', duree: '60 min', max: 33, variante: 'Intendance',
          exemple: 'Une famille ou un patient arrive ou repart. Vous faites le check-in ou le check-out, préparez des plats simples et une boisson selon une commande (régime végétarien par exemple), dressez, nettoyez et lancez le lave-vaisselle.',
          blocs: [
            { nom: 'Présentation et contact', d: 'A', points: 5 },
            { nom: 'Accueillir les hôtes', d: 'A', points: 5 },
            { nom: 'Réclamations', d: 'A', points: 4 },
            { nom: 'Dresser pour vendre', d: 'B', points: 2 },
            { nom: 'Boissons et plats simples', d: 'B', points: 7 },
            { nom: 'Débarrasser et nettoyer', d: 'B', points: 3 },
            { nom: 'Vaisselle et machine', d: 'B', points: 4 },
            NORMES,
          ],
          grosPoints: [
            'Préparer les boissons et les plats selon les souhaits des clients : 3 + 3 points.',
            'Politesse, réclamation, débarrasser, circuit de la vaisselle : 3 points chacun.',
          ],
          entrainement: [
            'Préparez en 30 minutes un plateau froid (charcuterie, fromage) et un plat simple pour 4 personnes, dont une variante végétarienne.',
            'Préparez une boisson sans alcool à partir d’une recette et dressez-la pour donner envie.',
            'Videz le lave-vaisselle, nettoyez le filtre et contrôlez la machine.',
          ],
          docs: [
            { label: 'Exemple 5 (candidat)', url: `${HG}/10/Tache-5-VPA-CDO-AB-Cand.pdf` },
            { label: 'Exemple 6 (candidat)', url: `${HG}/10/Tache-6-VPA-CDO-AB-Cand.pdf` },
            { label: 'Grille intendance (Excel)', url: `${HG}/10/Grille-devaluation-CDO-AB-intendance.xlsx` },
          ],
        },
      ],
    },
    {
      n: 2, titre: 'Nettoyage, linge et organisation', poids: 50, duree: '180 min',
      resume: 'La moitié de la note pratique. Deux épreuves de 90 minutes : nettoyage, puis linge. Dans l’une, vous instruisez une personne ; dans l’autre, vous rédigez un déroulement de travail.',
      epreuves: [
        {
          id: 'cfc-ce', titre: 'Nettoyer et aménager les locaux', duree: '90 min', max: 54,
          exemple: 'Nettoyage courant d’une salle de réunion ou d’une chambre au départ, sol textile ou couloir à la machine, bouquet de fleurs, mise en place selon une fiche de réservation. Plus, selon l’épreuve : instruire un·e apprenti·e (par exemple à l’autolaveuse) ou rédiger à l’ordinateur la description d’un nettoyage.',
          blocs: [
            { nom: 'Aménager et décorer', d: 'C', points: 3 },
            { nom: 'Organiser et nettoyer', d: 'C', points: 13 },
            { nom: 'Machines et produits', d: 'C', points: 19 },
            { nom: 'Qualité et déchets', d: 'E', points: 4 },
            { nom: 'Instruire OU rédiger le déroulement', d: 'E', points: 12 },
            NORMES,
          ],
          grosPoints: [
            'Instruire une personne (méthode en 4 étapes) ou rédiger un déroulement de travail : 12 points, presque un quart de l’épreuve.',
            'Utiliser l’appareil et la machine de nettoyage correctement : 3 + 3 points.',
            'Choisir les bons produits, doser selon le fabricant, nettoyer les machines après : 3 points chacun.',
            'Remplir le bon de réparation correctement : 3 points.',
            'Trier les déchets : 3 points.',
          ],
          entrainement: [
            'Chronométrez 90 minutes : un nettoyage courant de salle, un sol à la machine et une mise en place selon une fiche de réservation.',
            'Instruisez un collègue en suivant les 4 étapes : préparer, montrer et expliquer, faire faire, contrôler et féliciter. Notez vos points clés sur une feuille.',
            'Rédigez à l’ordinateur la description d’un nettoyage : préparation, tâches principales avec dangers et équipement de protection, finitions et rangement.',
            'Dosez les produits à la main, sans doseur automatique : c’est demandé à l’examen.',
          ],
          docs: [
            { label: 'Exemple avec instruction (candidat)', url: `${HG}/10/Tache-1-CDO-CE-Instruction-Cand-1.pdf` },
            { label: 'Grille avec instruction (Excel)', url: `${HG}/10/Grille-devaluation-CDO-CE-Tache-1-1.xlsx` },
            { label: 'Exemple avec document écrit (candidat)', url: `${HG}/10/Tache-2-CDO-CE-Travail-Cand-1.pdf` },
            { label: 'Grille avec document écrit (Excel)', url: `${HG}/10/Grille-devaluation-CDO-CE-Tache-2-1.xlsx` },
          ],
        },
        {
          id: 'cfc-de-ecrit', titre: 'Linge, avec document écrit', duree: '90 min', max: 54, variante: 'Nettoyage (C)',
          exemple: 'Trier le linge sale, charger une machine et doser la lessive, décharger le sèche-linge, repasser et plier des chemises, recoudre un bouton, puis rédiger à l’ordinateur la procédure de nettoyage d’un poste de repassage et la réaliser.',
          blocs: [
            { nom: 'Trier le linge', d: 'D', points: 8 },
            { nom: 'Machines et lessive', d: 'D', points: 9 },
            { nom: 'Repasser et plier', d: 'D', points: 16 },
            { nom: 'Remettre en état', d: 'D', points: 3 },
            { nom: 'Mise en place complète', d: 'D', points: 3 },
            { nom: 'Rédiger le déroulement', d: 'E', points: 12 },
            NORMES,
          ],
          grosPoints: [
            'Repasser sans plis, dans le bon ordre, et plier sur le bon côté : 16 points au total.',
            'Rédiger le déroulement de travail : 12 points.',
            'Repérer les taches, préparer le linge (boutons, fermetures, retourner), remplir la machine, doser : 3 points chacun.',
          ],
          entrainement: [
            'Repassez et pliez deux chemises en 15 minutes, selon le modèle de la maison.',
            'Triez un panier de linge mélangé : température, couleur, taches, poches vidées.',
            'Rédigez une procédure de travail de linge en 20 minutes, avec les dangers et l’équipement de protection.',
          ],
          docs: [
            { label: 'Exemple (candidat)', url: `${HG}/10/Tache-1-CDO-DE-Instruction-Cand.pdf` },
            { label: 'Grille (Excel)', url: `${HG}/10/Grille-devaluation-CDO-DE-Tache-1.xlsx` },
          ],
        },
        {
          id: 'cfc-de-instr', titre: 'Linge, avec instruction', duree: '90 min', max: 56, variante: 'Linge (D)',
          exemple: 'Trier le linge des clients, laver les textiles de nettoyage, décharger le sèche-linge, recoudre un ourlet, calandrer des taies d’oreiller, puis instruire un·e apprenti·e au repassage d’un chemisier.',
          blocs: [
            { nom: 'Trier le linge', d: 'D', points: 8 },
            { nom: 'Machines et lessive', d: 'D', points: 9 },
            { nom: 'Repasser et plier', d: 'D', points: 16 },
            { nom: 'Remettre en état', d: 'D', points: 3 },
            { nom: 'Mise en place complète', d: 'D', points: 3 },
            { nom: 'Instruire', d: 'E', points: 14 },
            NORMES,
          ],
          grosPoints: [
            'Instruire : 14 points, dont la préparation écrite (3) et l’explication du déroulement (3).',
            'Repasser et plier : 16 points au total.',
          ],
          entrainement: [
            'Instruisez un collègue au repassage d’un chemisier en 10 minutes, avec vos notes préparées.',
            'Calandrez et pliez une série de taies d’oreiller selon le modèle.',
            'Recousez un ourlet et un bouton à la main.',
          ],
          docs: [
            { label: 'Exemple (candidat)', url: `${HG}/10/Tache-2-CDO-DE-Travail-Cand.pdf` },
            { label: 'Grille (Excel)', url: `${HG}/10/Grille-devaluation-CDO-DE-Tache-2.xlsx` },
          ],
        },
      ],
    },
    {
      n: 3, titre: 'Entretien professionnel', poids: 20, duree: '30 min',
      resume: 'Une discussion entre professionnels, pas un questionnaire. Vous recevez la description d’une ou deux entreprises de référence, lisez 5 minutes, puis parlez de huit sujets, dans l’ordre que vous voulez.',
      epreuves: [
        {
          id: 'cfc-ep', titre: 'Entretien sur les domaines A à E', duree: '30 min', max: 24,
          exemple: 'Dans la série zéro : conseiller un client, traiter une réclamation, préparer une boisson, aménager une salle, utiliser les produits de nettoyage, contrôler une livraison de linge, aider à résoudre un problème, instruire un collaborateur.',
          blocs: [
            { nom: 'Accueil (2 sujets)', d: 'A', points: 6 },
            { nom: 'Service (1 sujet)', d: 'B', points: 3 },
            { nom: 'Locaux (2 sujets)', d: 'C', points: 6 },
            { nom: 'Linge (1 sujet)', d: 'D', points: 3 },
            { nom: 'Organisation (2 sujets)', d: 'E', points: 6 },
          ],
          grosPoints: ['Chaque sujet vaut 3 points : réponse complète 3, majoritaire 2, partielle 1, pas de réponse 0. Ne laissez aucun sujet de côté.'],
          entrainement: ENTRETIEN_ENTRAINEMENT,
          docs: [
            { label: 'Document du candidat (série zéro)', url: `${HG}/10/Entretien-prof.-document-Cand.-CFC.pdf` },
            { label: 'Guide de l’entretien (PDF)', url: `${HG}/10/Guide-de-lentretien-prof.-CFC.pdf` },
            { label: 'Grille de l’entretien (Excel)', url: `${HG}/10/F-pv-entretien-prof.-CFC.xlsx` },
            { label: 'Vidéo : un entretien professionnel', url: 'https://hotelgastro.ch/video-zum-fachgespraech-hotellerie-hauswirtschaft/' },
          ],
        },
      ],
    },
  ],
};

export const EXAMEN_AFP: Examen = {
  id: 'afp',
  sigle: 'AFP',
  duree: '4 h 30',
  dispositions: { label: 'Dispositions d’exécution AFP (PDF)', url: `${HG}/02/01_Dispositions_dexecution_relatives_a_la_procedure_de_qualification_avec_examen_final.pdf` },
  journee: [
    ['80 min', 'Accueil et service (A et B)'],
    ['80 min', 'Nettoyage et organisation (C et E)'],
    ['80 min', 'Linge et organisation (D et E)'],
    ['30 min', 'Entretien professionnel (après 5 min de lecture)'],
  ],
  choix: [],
  positions: [
    {
      n: 1, titre: 'Accueil et service', poids: 30, duree: '80 min',
      resume: 'Une épreuve avec des clients joués par les expert·es : préparer, accueillir, servir, ranger.',
      epreuves: [
        {
          id: 'afp-ab', titre: 'Préparer une réunion et servir', duree: '80 min', max: 37,
          exemple: 'Des résidents préparent une fête. Vous complétez le formulaire de commande, dressez une table modèle décorée, préparez un petit buffet de boissons chaudes et froides, accueillez les clients, les servez, répondez à leurs remarques, nettoyez et faites tourner le lave-vaisselle.',
          entrainement: [
            'Dressez une table modèle pour 4 personnes avec une décoration de trois éléments différents.',
            'Montez un petit buffet avec boissons chaudes et froides en 15 minutes.',
            'Jouez l’accueil de deux clients : saluer, accompagner à la table, servir, répondre à une remarque.',
            'Chargez, lancez et videz le lave-vaisselle, puis rangez la vaisselle à sa place.',
          ],
          docs: [{ label: 'Épreuve d’exemple (candidat)', url: `${HG}/02/02_Travail_pratique_-_Tache_1_2_DC_A_B_AFP_CAND.pdf` }],
        },
      ],
    },
    {
      n: 2, titre: 'Nettoyage, linge et organisation', poids: 50, duree: '160 min',
      resume: 'La moitié de la note pratique. Deux épreuves de 80 minutes : nettoyage, puis linge. Vous choisissez l’ordre des exercices.',
      epreuves: [
        {
          id: 'afp-ce', titre: 'Nettoyer et aménager les locaux', duree: '80 min', max: 30,
          exemple: 'Nettoyage d’entretien d’un bureau ou d’une chambre, soin d’une plante, sol à la monobrosse, nettoyage à fond d’un lavabo, bouquet de fleurs à placer.',
          blocs: [
            { nom: 'Aménager et décorer', d: 'C', points: 6 },
            { nom: 'Nettoyer les locaux', d: 'C', points: 10 },
            { nom: 'Machines', d: 'C', points: 4 },
            { nom: 'Produits : choix et dosage', d: 'C', points: 4 },
            { nom: 'Déchets et contrôle', d: 'E', points: 3 },
            NORMES,
          ],
          grosPoints: [
            'Nettoyer : mise en place complète, ordre logique, travail professionnel, bonne méthode, résultat conforme : 2 points chacun.',
            'Chaque critère vaut 2 points (complet), 1 (partiel) ou 0 : un travail à moitié fait rapporte encore des points.',
          ],
          entrainement: [
            'Chronométrez un nettoyage d’entretien de bureau en 25 minutes, avec la liste de contrôle.',
            'Passez la monobrosse sur un sol sensible à l’eau, puis nettoyez et rangez la machine.',
            'Préparez le chariot vous-même : textiles et produits pour chaque surface, dosés à la main.',
          ],
          docs: [
            { label: 'Épreuve d’exemple (candidat)', url: `${HG}/02/03_Travail_pratique_-_Tache_1_2_DC_C_E_AFP_CAND.pdf` },
            { label: 'Grille d’évaluation (PDF)', url: `${HG}/02/05_Travail_pratique___Grille_devaluation_AFP_A_B_EXP_12.pdf` },
          ],
        },
        {
          id: 'afp-de', titre: 'Traiter le linge', duree: '80 min', max: 30,
          exemple: 'Trier le linge sale des clients, laver du linge délicat à 30 degrés avec la bonne lessive, décharger le sèche-linge et plier, ranger et noter sur l’inventaire, repasser un chemisier, recoudre un bouton.',
          entrainement: [
            'Triez un panier de linge : température, couleur, taches.',
            'Repassez un chemisier et suspendez-le correctement sur un cintre.',
            'Pliez du linge selon le modèle de la maison, puis notez-le sur une liste d’inventaire.',
            'Recousez un bouton à la main en 5 minutes.',
          ],
          docs: [{ label: 'Épreuve d’exemple (candidat)', url: `${HG}/02/04_Travail_pratique_-_Tache_1_2_DC__D_E_AFP_CAND.pdf` }],
        },
      ],
    },
    {
      n: 3, titre: 'Entretien professionnel', poids: 20, duree: '30 min',
      resume: 'Une discussion entre professionnels. Vous recevez la description d’une entreprise de référence, lisez 5 minutes, puis parlez de huit sujets, dans l’ordre que vous voulez.',
      epreuves: [
        {
          id: 'afp-ep', titre: 'Entretien sur les domaines A à E', duree: '30 min', max: 24,
          exemple: 'Dans la série zéro (une clinique de 300 lits) : présentation soignée, souhaits des hôtes, types de service, décorer une salle, nettoyer les locaux, trier le linge, gérer le stock, éliminer les déchets.',
          blocs: [
            { nom: 'Accueil (2 sujets)', d: 'A', points: 6 },
            { nom: 'Service (1 sujet)', d: 'B', points: 3 },
            { nom: 'Locaux (2 sujets)', d: 'C', points: 6 },
            { nom: 'Linge (1 sujet)', d: 'D', points: 3 },
            { nom: 'Organisation (2 sujets)', d: 'E', points: 6 },
          ],
          grosPoints: ['Chaque sujet vaut 3 points : réponse complète 3, majoritaire 2, partielle 1, pas de réponse 0. Ne laissez aucun sujet de côté.'],
          entrainement: ENTRETIEN_ENTRAINEMENT,
          docs: [
            { label: 'Document du candidat (série zéro)', url: `${HG}/02/001_AFP_Candidat_serie_zero_.pdf` },
            { label: 'Guide de l’entretien (PDF)', url: `${HG}/02/02_Guide_de_lentretien_professionnel.pdf` },
            { label: 'Grille de l’entretien (Excel)', url: `${HG}/02/003_AFP_Grille_devaluation_Entretien_professionnel_serie_zero.xlsx` },
          ],
        },
      ],
    },
  ],
};

/** Barème fédéral linéaire : la note de 1 à 6, arrondie au demi-point. Reproduit les tableaux des grilles. */
export const noteDePoints = (points: number, max: number) => Math.round(((points / max) * 5 + 1) * 2) / 2;
/** Points nécessaires pour obtenir 4 sur une grille (en points entiers, comme les tableaux officiels). */
export const pointsPour4 = (max: number) => {
  let p = 0;
  while (noteDePoints(p, max) < 4) p += 1;
  return p;
};
