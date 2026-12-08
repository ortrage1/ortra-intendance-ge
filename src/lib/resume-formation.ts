// Textes des pages « La formation en résumé » (CFC et AFP). Les chiffres (semaines, mandats, jours de CIE)
// sont calculés à partir des repères ; ici, seulement ce que les repères ne contiennent pas.
// Les textes peuvent contenir du HTML simple (<strong>, <sup>, <a>).

type Secteur = { nom: string; texte: string; exemple: string };

export interface Resume {
  titre: string;
  lede: string;
  ans: number;
  examenHeures: string;
  temps: string;
  secteurs: Record<'A' | 'B' | 'C' | 'D', Secteur>;
  fil: string;
  annees: { n: string; titre: string; texte: string }[];
  /** Encadré sous les années (option du contrat pour le CFC, suite possible pour l'AFP). */
  encadre: { titre: string; texte: string };
  entreprise: string[];
  equipement?: string;
  examen: string[];
  evalue: { part: number; quoi: string; duree: string; d: 'A' | 'C' | 'E' }[];
  mots: [string, string][];
  sources: string;
}

const SECTEURS_COMMUNS: Resume['secteurs'] = {
  A: { nom: 'Accueil et communication', texte: 'Le contact avec les hôtes, résidents, patients et clients, et la réception.', exemple: 'accueillir un nouveau résident, prendre une réservation de salle, gérer une arrivée ou un départ, organiser un apéritif, réagir à une urgence.' },
  B: { nom: 'Service et restauration', texte: 'Servir les boissons et les repas, dresser tables et buffets, faire la vaisselle.', exemple: 'monter le buffet du petit-déjeuner, préparer les cafés, renseigner sur les allergènes, faire tourner le lave-vaisselle.' },
  C: { nom: 'Nettoyage et locaux', texte: 'Nettoyer chambres, bureaux, salles d’eau et sols, préparer et décorer les salles, soigner les plantes.', exemple: 'remettre une chambre en état après un départ, passer la monobrosse, contrôler avec une liste, décorer une salle de séminaire.' },
  D: { nom: 'Linge', texte: 'Tout le circuit du linge, du sale au propre, y compris avec une blanchisserie externe.', exemple: 'trier par couleur et saleté, doser la lessive, repasser, recoudre un bouton, contrôler une livraison de linge.' },
};

export const RESUME_CFC: Resume = {
  titre: 'Gestionnaire en hôtellerie-intendance CFC : la formation en résumé',
  lede: 'Un apprentissage de 3 ans pour faire tourner <strong>la partie « maison » d’un établissement</strong> : hôpital, clinique, EMS ou hôtel. Le métier réunit quatre activités : accueillir les hôtes, servir les repas, nettoyer et aménager les locaux, et gérer le linge. L’hygiène, la sécurité et l’organisation du travail accompagnent les quatre.',
  ans: 3,
  examenHeures: '6 h',
  temps: 'Sur les 3 ans, plus d’un tiers du temps se passe au nettoyage et à l’aménagement des locaux. Le reste se répartit à peu près à parts égales entre l’accueil, le service et le linge.',
  secteurs: SECTEURS_COMMUNS,
  fil: 'Qualité, sécurité au travail, gestion du stock, tri des déchets, planification de son travail et, dès la 2<sup>e</sup> année, instruction des collègues. L’apprenti l’apprend en travaillant dans les quatre secteurs, sans semaines à part.',
  annees: [
    { n: '1<sup>re</sup>', titre: 'Les bases.', texte: 'Nettoyer chambres et locaux, trier et laver le linge, faire la vaisselle, utiliser les machines du service, tenir la caisse, ranger le stock.' },
    { n: '2<sup>e</sup>', titre: 'Les hôtes et les salles.', texte: 'Accueillir, monter un buffet, informer sur les allergènes, aménager et décorer une salle, faire les grands nettoyages, et commencer à montrer le travail à un collègue.' },
    { n: '3<sup>e</sup>', titre: 'Prendre en charge.', texte: 'Arrivées et départs des hôtes, réservations, petits événements, conseil, réclamations, linge infectieux. Dernier semestre : préparation de l’examen.' },
  ],
  encadre: { titre: 'Une option à choisir dès le contrat', texte: 'L’entreprise choisit l’un des deux <strong>domaines spécifiques</strong>, inscrit dans le contrat d’apprentissage. <strong>Hôtellerie</strong> : parler avec les hôtes dans une 2<sup>e</sup> langue nationale ou en anglais (le canton décide de la langue). <strong>Intendance</strong> : préparer des plats simples (œufs, sandwiches, salades, plats régénérés). L’option figure sur le certificat de fin d’apprentissage.' },
  entreprise: [
    'Nommer un <strong>formateur</strong> qui suit l’apprenti au quotidien.',
    'Lui confier les <strong>mandats pratiques</strong> (de 2 à 6 travaux guidés par semestre) et les évaluer.',
    'Contrôler son <strong>dossier de formation</strong>, un outil en ligne où l’apprenti documente son travail.',
    'Chaque semestre, remplir le <strong>rapport de formation</strong>, c’est-à-dire le bilan officiel.',
    'Au début : <strong>entretien de fin de période d’essai</strong>. À la fin : <strong>certificat de formation</strong> avec l’option choisie.',
  ],
  equipement: 'Un accueil ou une réception, un lieu de restauration avec caisse, une salle pour les événements, une plonge, des locaux à nettoyer (chambres, salles d’eau, bureau), des plantes, les machines de nettoyage et une blanchisserie avec zone sale et zone propre séparées. Une blanchisserie externe est aussi acceptée. Il faut aussi des concepts écrits pour l’hygiène (HACCP), le nettoyage, les déchets et la sécurité. Une machine manque ? L’apprenti peut l’apprendre au cours interentreprises ou lors d’un <a href="/former/repere-cfc/#t-ext">stage dans une autre entreprise</a>.',
  examen: [
    'Un <strong>travail pratique de 6 heures</strong> qui compte pour <strong>60 % de la note finale</strong>. S’il est insuffisant, l’apprenti n’obtient pas son diplôme, quelles que soient ses autres notes.',
    'L’apprenti reçoit plusieurs tâches qu’il planifie et exécute. Il doit aussi montrer une tâche de nettoyage ou de linge à quelqu’un. Il a droit à son dossier de formation pendant l’examen : bien tenu, c’est une vraie aide.',
  ],
  evalue: [
    { part: 30, quoi: 'Accueil et service', duree: '2 h 30', d: 'A' },
    { part: 50, quoi: 'Nettoyage, linge et organisation', duree: '3 h', d: 'C' },
    { part: 20, quoi: 'Entretien avec les experts', duree: '30 min', d: 'E' },
  ],
  mots: [
    ['CFC', 'Certificat fédéral de capacité : le diplôme d’apprentissage en 3 ans.'],
    ['Intendance', 'Tout ce qui fait qu’un lieu de vie fonctionne : propreté, linge, repas, accueil.'],
    ['École professionnelle', 'Les cours théoriques, 100 leçons par semestre.'],
    ['CIE', 'Cours interentreprises : quelques jours de pratique hors de l’entreprise, avec d’autres apprentis.'],
    ['Mandat pratique', 'Un travail réel donné par l’entreprise, documenté puis évalué.'],
    ['Domaine spécifique', 'L’option hôtellerie (langue) ou intendance (cuisine simple), fixée dans le contrat.'],
    ['TPP', 'Travail pratique prescrit : l’examen final de 6 heures sur le terrain.'],
    ['Linge infectieux', 'Linge contaminé (par exemple d’un malade), traité avec des règles d’hygiène strictes.'],
  ],
  sources: 'programme de formation pour les entreprises formatrices Gestionnaire en hôtellerie-intendance CFC (ordonnance SEFRI du 6 juillet 2023, version révisée en juillet 2025), factsheet CFC de l’OrTra intendance suisse et de Hotel &amp; Gastro formation, documents de référence et liste des équipements minimaux',
};

export const RESUME_AFP: Resume = {
  titre: 'Employé·e en hôtellerie-intendance AFP : la formation en résumé',
  lede: 'Un apprentissage de 2 ans, plus pratique et plus court que le CFC, pour travailler dans <strong>la partie « maison » d’un établissement</strong> : hôpital, clinique, EMS, foyer ou hôtel. L’employé·e accueille les hôtes, sert les repas, nettoie et aménage les locaux et s’occupe du linge, en suivant les directives de la maison. L’hygiène et la sécurité accompagnent chaque tâche.',
  ans: 2,
  examenHeures: '4 h 30',
  temps: 'Sur les 2 ans, le nettoyage et le linge occupent la première année ; le service et l’accueil prennent le relais en deuxième année. Au total, environ un tiers du temps au nettoyage, un peu plus d’un quart au service et au linge, le reste à l’accueil.',
  secteurs: {
    A: { nom: 'Accueil et communication', texte: 'Le contact avec les hôtes, résidents, patients et clients : accueillir, renseigner, transmettre.', exemple: 'accueillir un hôte et lui demander ce qu’il souhaite, noter une remarque et la transmettre, aider une personne qui a des besoins particuliers, réagir à une urgence.' },
    B: { nom: 'Service et restauration', texte: 'Préparer et servir les boissons et les repas, dresser tables et buffets, faire la vaisselle.', exemple: 'dresser le buffet, préparer les cafés, servir à l’assiette, faire tourner le lave-vaisselle, signaler une machine en panne.' },
    C: SECTEURS_COMMUNS.C,
    D: { nom: 'Linge', texte: 'Le circuit du linge, du sale au propre : trier, laver, sécher, repasser, ranger.', exemple: 'trier par couleur et saleté, doser la lessive, plier et ranger, recoudre un bouton, préparer le linge infectieux sous supervision.' },
  },
  fil: 'Sécurité au travail, qualité, stock, tri des déchets, documents de la maison et travail avec les autres services. L’apprenti l’apprend en travaillant dans les quatre secteurs, sans semaines à part.',
  annees: [
    { n: '1<sup>re</sup>', titre: 'Les bases.', texte: 'Nettoyer chambres et locaux, aménager les salles et soigner les plantes, trier, laver et ranger le linge, faire la vaisselle, utiliser et nettoyer les machines.' },
    { n: '2<sup>e</sup>', titre: 'Les hôtes et le service.', texte: 'Accueillir, monter un buffet, servir, noter un avis, aider les hôtes qui ont des besoins particuliers, gérer le stock, linge infectieux. Dernier semestre : préparation de l’examen.' },
  ],
  encadre: { titre: 'Et après l’AFP ?', texte: 'L’AFP donne un titre fédéral. On peut ensuite continuer vers le <strong>CFC de gestionnaire en hôtellerie-intendance</strong> : une année de formation est prise en compte. Voir <a href="/reponses/cfc-ou-afp/">CFC ou AFP : quelle différence ?</a>' },
  entreprise: [
    'Nommer un <strong>formateur</strong> qui suit l’apprenti au quotidien.',
    'Lui confier les <strong>mandats pratiques</strong> (de 3 à 5 travaux guidés par semestre) et les évaluer.',
    'Contrôler son <strong>dossier de formation</strong>, un outil en ligne où l’apprenti documente son travail.',
    'Chaque semestre, remplir le <strong>rapport de formation</strong>, c’est-à-dire le bilan officiel.',
    'Au début : <strong>entretien de fin de période d’essai</strong>. À la fin : <strong>certificat de formation</strong>.',
  ],
  examen: [
    'Un <strong>travail pratique de 4 h 30</strong> qui compte pour <strong>60 % de la note finale</strong>. S’il est insuffisant, l’apprenti n’obtient pas son attestation, quelles que soient ses autres notes.',
    'L’apprenti reçoit plusieurs tâches qu’il planifie et exécute, puis il explique sa façon de travailler lors d’un entretien. Il a droit à son dossier de formation pendant l’examen : bien tenu, c’est une vraie aide.',
  ],
  evalue: [
    { part: 30, quoi: 'Accueil et service', duree: '80 min', d: 'A' },
    { part: 50, quoi: 'Nettoyage, linge et organisation', duree: '160 min', d: 'C' },
    { part: 20, quoi: 'Entretien avec les experts', duree: '30 min', d: 'E' },
  ],
  mots: [
    ['AFP', 'Attestation fédérale de formation professionnelle : le diplôme d’apprentissage en 2 ans.'],
    ['Intendance', 'Tout ce qui fait qu’un lieu de vie fonctionne : propreté, linge, repas, accueil.'],
    ['École professionnelle', 'Les cours théoriques, 100 leçons par semestre.'],
    ['CIE', 'Cours interentreprises : quelques jours de pratique hors de l’entreprise, avec d’autres apprentis.'],
    ['Mandat pratique', 'Un travail réel donné par l’entreprise, documenté puis évalué.'],
    ['TPP', 'Travail pratique prescrit : l’examen final de 4 h 30 sur le terrain.'],
    ['Linge infectieux', 'Linge contaminé (par exemple d’un malade), traité avec des règles d’hygiène strictes.'],
  ],
  sources: 'programme de formation pour les entreprises formatrices Employé·e en hôtellerie-intendance AFP (ordonnance SEFRI du 10 juillet 2023, version révisée en juillet 2025), plan de formation AFP, factsheet AFP de l’OrTra intendance suisse et de Hotel &amp; Gastro formation, documents de référence',
};
