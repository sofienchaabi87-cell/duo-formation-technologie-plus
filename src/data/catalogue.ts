import { ProgramItem } from '../types';

export const CATALOGUE_DATA: ProgramItem[] = [
  {
    id: 'sem-energie-froid',
    title: 'Efficacité Énergétique, Froid Industriel & Nouveaux Fluides Frigorigènes',
    category: 'Séminaires & Colloques',
    duration: '2 Jours',
    format: 'Séminaire (Hôtel / Centre de conférences)',
    nextDate: '18 - 19 Janvier 2027 • Tunis',
    badge: 'Séminaire Phare',
    publicCible: "Ingénieurs thermiciens, responsables maintenance, techniciens frigoristes et bureaux d'études.",
    description:
      "Faites le point sur les nouvelles réglementations environnementales, la transition vers les fluides à faible PRG et l'optimisation énergétique des installations frigorifiques.",
    objectifs: [
      'Maîtriser les enjeux réglementaires des nouveaux fluides frigorigènes',
      "Identifier les leviers d'économie d'énergie sur les centrales frigorifiques",
      'Échanger avec des experts techniques et constructeurs du secteur',
    ],
    programme: [
      'Transition énergétique et réglementation internationale sur les fluides',
      'Performance des installations de froid industriel et commercial',
      'Audit énergétique, récupération de chaleur et maintenance optimisée',
      'Table ronde, études de cas réels et remise des attestations',
    ],
  },
  {
    id: 'sem-leadership',
    title: "Leadership, Management d'Équipe & Performance en Entreprise",
    category: 'Séminaires & Colloques',
    duration: '2 Jours',
    format: 'Séminaire Executive (Hôtel)',
    nextDate: '25 - 26 Janvier 2027 • Hammamet',
    badge: 'Executive',
    publicCible: 'Dirigeants, directeurs de départements, chefs de services et managers opérationnels.',
    description:
      "Un séminaire immersif pour renforcer votre posture de leader, fédérer vos équipes autour d'objectifs communs et piloter la performance durablement.",
    objectifs: [
      "Adapter son style de management aux profils et situations d'équipe",
      "Développer la motivation, la délégation et l'intelligence collective",
      'Gérer efficacement les tensions et accompagner le changement',
    ],
    programme: [
      'Les fondamentaux du leadership moderne et agile',
      'Communication managériale, feedback constructif et délégation',
      'Pilotage par objectifs et indicateurs de performance (KPI)',
      "Ateliers de mise en situation et plan d'action individuel",
    ],
  },
  {
    id: 'sem-iso-hse',
    title: 'Normes Qualité ISO 9001 & Santé-Sécurité au Travail (HSE)',
    category: 'Séminaires & Colloques',
    duration: '3 Jours',
    format: 'Séminaire Technique & Réglementaire',
    nextDate: '08 - 10 Février 2027 • Sousse',
    badge: 'Qualité & HSE',
    publicCible: "Responsables Qualité, animateurs HSE, responsables production et chefs d'établissements.",
    description:
      "Intégrez les exigences de la norme ISO 9001 et déployez une culture prévention HSE performante pour sécuriser vos opérations et vos collaborateurs.",
    objectifs: [
      "Comprendre les exigences clés de l'ISO 9001 et de la prévention HSE",
      'Évaluer les risques professionnels et bâtir un plan d’action',
      'Préparer efficacement les audits internes et de certification',
    ],
    programme: [
      'Approche processus, gestion des risques et amélioration continue (ISO 9001)',
      'Identification des dangers et évaluation des risques professionnels (HSE)',
      "Gestion des incidents, plans d'urgence et conformité réglementaire",
      "Simulation d'audit et retours d'expérience industriels",
    ],
  },
  {
    id: 'form-vente-b2b',
    title: 'Techniques de Vente B2B, Négociation & Relation Client',
    category: 'Formations Courte Durée',
    duration: '3 Jours',
    format: 'Inter-entreprise ou Intra-entreprise',
    nextDate: 'Sessions Mensuelles',
    badge: 'Très Demandé',
    publicCible: "Commerciaux B2B, chargés d'affaires, responsables grands comptes et conseillers clients.",
    description:
      'Une formation intensive 100% pratique pour structurer votre approche commerciale, convaincre vos interlocuteurs et conclure des ventes durables.',
    objectifs: [
      'Structurer un entretien de vente B2B à forte valeur ajoutée',
      'Maîtriser les techniques de négociation et le traitement des objections',
      'Fidéliser et développer son portefeuille clients',
    ],
    programme: [
      'Préparation commerciale, prospection ciblée et découverte des besoins',
      "Argumentation orientée valeur et présentation de l'offre",
      'Négociation gagnant-gagnant, défense des marges et closing',
      'Jeux de rôles filmés et débriefing personnalisé',
    ],
  },
  {
    id: 'form-maintenance-inverter',
    title: 'Maintenance Industrielle Préventive & Technologie Inverter',
    category: 'Formations Courte Durée',
    duration: '4 Jours',
    format: 'Inter-entreprise ou Intra-entreprise',
    nextDate: 'Sessions Mensuelles',
    badge: '100% Pratique',
    publicCible: "Techniciens de maintenance, électromécaniciens, chefs d'équipes techniques et installateurs.",
    description:
      "Perfectionnez vos compétences techniques sur le diagnostic des systèmes à variation de vitesse (Inverter) et la mise en place d'une maintenance préventive fiable.",
    objectifs: [
      "Comprendre l'architecture et le fonctionnement des systèmes Inverter",
      'Diagnostiquer rapidement les pannes électriques et électroniques',
      'Planifier et optimiser les opérations de maintenance préventive',
    ],
    programme: [
      'Principes de la maintenance préventive, corrective et conditionnelle',
      'Fonctionnement des cartes Inverter, variateurs et capteurs',
      'Méthodologie de diagnostic, mesures et lecture de schémas',
      "Ateliers pratiques sur équipements et sécurité d'intervention",
    ],
  },
  {
    id: 'form-gestion-projet',
    title: 'Gestion de Projet Opérationnelle & Tableaux de Bord',
    category: 'Formations Courte Durée',
    duration: '3 Jours',
    format: 'Inter-entreprise ou Intra-entreprise',
    nextDate: 'Sessions Mensuelles',
    badge: 'Opérationnel',
    publicCible: 'Chefs de projet, coordinateurs, ingénieurs et cadres amenés à piloter des projets transverses.',
    description:
      'Acquérez une méthodologie claire pour cadrer, planifier, budgétiser et suivre vos projets avec des tableaux de bord décisionnels efficaces.',
    objectifs: [
      "Définir le périmètre, les livrables et le planning réaliste d'un projet",
      'Anticiper les risques et maîtriser les délais et budgets',
      'Concevoir des tableaux de bord de suivi clairs pour la direction',
    ],
    programme: [
      'Cadrage du projet, cahier des charges et structuration (WBS)',
      'Planification, chemin critique et allocation des ressources',
      'Gestion des risques, conduite des réunions et reporting',
      "Construction d'un tableau de bord de pilotage opérationnel",
    ],
  },
  {
    id: 'form-comm-pro',
    title: 'Communication Professionnelle & Prise de Parole en Public',
    category: 'Formations Courte Durée',
    duration: '2 Jours',
    format: 'Inter-entreprise ou Intra-entreprise',
    nextDate: 'Sessions Mensuelles',
    badge: 'Impact Immédiat',
    publicCible: 'Cadres, managers, formateurs internes, commerciaux et tout collaborateur prenant la parole.',
    description:
      "Gagnez en aisance, structurez vos messages clés et captez l'attention de votre auditoire lors de vos réunions, présentations et conférences.",
    objectifs: [
      'Gérer son trac et renforcer sa présence vocale et corporelle',
      'Construire des présentations claires, synthétiques et persuasives',
      'Répondre avec assurance aux questions difficiles',
    ],
    programme: [
      'Préparation du discours et structuration des idées fortes',
      'Communication non verbale : posture, regard, gestuelle et voix',
      'Gestion du stress et interaction dynamique avec le public',
      'Mises en situation pratiques avec retours constructifs',
    ],
  },
  {
    id: 'assist-seminaire-cle-en-main',
    title: "Organisation Clé en Main de Séminaires & Journées d'Études Entreprise",
    category: 'Assistance & Conseil',
    duration: 'Sur-mesure',
    format: 'Prestation Complète (Hôtel / Site)',
    nextDate: 'À la demande',
    badge: 'Clé en Main',
    publicCible: 'Entreprises, fédérations professionnelles, institutions publiques et associations.',
    description:
      "Confiez-nous l'organisation intégrale de vos séminaires, conventions annuelles et journées d'études : conception, logistique hôtelière, intervenants et coordination.",
    objectifs: [
      'Garantir un événement professionnel fluide et à haute valeur ajoutée',
      "Déléguer l'ensemble de la logistique et de la gestion des participants",
      "Bénéficier de notre réseau d'experts, d'hôtels et de prestataires",
    ],
    programme: [
      'Définition du concept, du programme et sélection des intervenants',
      'Réservation hôtelière, salles équipées, restauration et accueil',
      'Gestion des invitations, badges, supports et couverture événementielle',
      'Coordination sur place le jour J et bilan post-événement',
    ],
  },
  {
    id: 'assist-ingenierie-tfp',
    title: 'Ingénierie de Formation & Montage de Plan de Formation (TFP)',
    category: 'Assistance & Conseil',
    duration: 'Sur-mesure',
    format: 'Accompagnement & Conseil Entreprise',
    nextDate: "Toute l'année",
    badge: 'Financement TFP',
    publicCible: "Directions Générales, Directions RH et responsables formation d'entreprises tunisiennes.",
    description:
      'Optimisez votre budget formation grâce à notre assistance complète : diagnostic des compétences, élaboration du plan annuel et montage des dossiers TFP.',
    objectifs: [
      'Identifier avec précision les besoins en compétences de vos équipes',
      "Structurer un plan de formation aligné avec la stratégie de l'entreprise",
      'Optimiser la prise en charge financière via les mécanismes TFP',
    ],
    programme: [
      'Audit et recueil des besoins en formation par département',
      'Élaboration du cahier des charges et sélection des formateurs experts',
      'Montage administratif et suivi des dossiers de financement (TFP)',
      "Évaluation à chaud/à froid et mesure du retour sur investissement",
    ],
  },
];

export interface MethodologyStep {
  num: string;
  title: string;
  subtitle: string;
  description: string;
}

export const METHODOLOGY_STEPS: MethodologyStep[] = [
  {
    num: '01',
    title: 'Audit & Recueil des Besoins',
    subtitle: 'Cadrage stratégique',
    description:
      'Analyse de vos enjeux métiers, du niveau de vos équipes et des objectifs opérationnels visés.',
  },
  {
    num: '02',
    title: 'Ingénierie & Dossier TFP',
    subtitle: 'Programme & financement',
    description:
      'Conception du programme sur-mesure, sélection des formateurs experts et montage administratif TFP.',
  },
  {
    num: '03',
    title: 'Déploiement Clé en Main',
    subtitle: 'Intra, Inter ou Hôtel',
    description:
      'Animation pratique, logistique complète (salles, restauration, supports, badges) sur site ou en hôtel.',
  },
  {
    num: '04',
    title: 'Évaluation & Attestations',
    subtitle: 'Impact mesurable',
    description:
      'Bilan pédagogique à chaud et à froid, remise des attestations et plan de consolidation des acquis.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_DATA: FaqItem[] = [
  {
    id: 'faq-tfp',
    question: 'Vos formations et séminaires sont-ils éligibles au financement TFP en Tunisie ?',
    answer:
      "Oui. Nous accompagnons les entreprises tunisiennes dans l'élaboration de leur plan de formation et le montage administratif des dossiers de prise en charge TFP, afin d'optimiser leur budget formation.",
  },
  {
    id: 'faq-inter-intra',
    question: 'Quelle est la différence entre le format Inter-entreprise et Intra-entreprise ?',
    answer:
      "En Inter-entreprise (ou séminaire ouvert), vos collaborateurs rejoignent nos sessions planifiées à Tunis, Hammamet ou Sousse. En Intra-entreprise, nos formateurs interviennent exclusivement pour vos équipes, dans vos locaux ou en hôtel, avec un contenu adapté à vos équipements et objectifs.",
  },
  {
    id: 'faq-cle-en-main',
    question: 'Que comprend votre service d’organisation clé en main de séminaires ?',
    answer:
      "Nous prenons en charge l'ensemble du projet : définition du thème et mobilisation d'intervenants experts, réservation hôtelière et salles équipées, pauses-café/déjeuners, gestion des invitations, badges, supports de cours et coordination sur place le jour J.",
  },
  {
    id: 'faq-attestation',
    question: 'Les participants reçoivent-ils une attestation à l’issue de la session ?',
    answer:
      'Oui, chaque participant reçoit une attestation de participation (ou certificat selon le programme) ainsi que les supports techniques et pédagogiques de la session.',
  },
  {
    id: 'faq-delai',
    question: 'Sous quel délai recevons-nous un devis ou un programme détaillé ?',
    answer:
      "Dès l'envoi de votre demande via le formulaire, un numéro de dossier vous est attribué immédiatement et notre équipe commerciale vous transmet le programme détaillé ainsi qu'une proposition chiffrée sous 24 heures ouvrées.",
  },
];

export const SITE_CONTACT = {
  phones: [
    { display: '54 392 445', href: 'tel:+21654392445' },
    { display: '96 336 663', href: 'tel:+21696336663' },
    { display: '92 926 663', href: 'tel:+21692926663' },
  ],
  email: 'duoformation@duoformationtechnologie.com.tn',
  address: '86, Avenue Habib Bourguiba, Ariana 2080, Tunisie',
  website: 'https://www.duoformationtechnologie.com.tn',
  websiteDisplay: 'www.duoformationtechnologie.com.tn',
  whatsappNumber: '21654392445',
  facebookLabel: 'Duo Formation Technologie Plus',
  facebookUrl: 'https://www.facebook.com/p/Duo-Formation-Technologie-Plus-61576421511708/',
  instagramLabel: '@duoformationtech',
  instagramUrl: 'https://www.instagram.com/duoformationtech/',
};
