import { ProgramItem } from '../types';

export const CATALOGUE_DATA: ProgramItem[] = [
  {
    id: 'sem-energie-froid',
    title: 'Efficacité Énergétique, Froid Industriel & Nouveaux Fluides Frigorigènes',
    h1: 'Séminaire : réglementation, fluides à faible PRG et efficacité énergétique du froid',
    seoPath: '/seminaires/froid-fluides-faible-prg',
    seoTitle: 'Séminaire fluides à faible PRG et froid, Tunis 2027',
    seoDescription:
      'Séminaire de 2 jours à Tunis, 18-19 janvier 2027 : nouvelles réglementations, transition vers les fluides à faible PRG et optimisation énergétique du froid.',
    category: 'Séminaires & Colloques',
    duration: '2 Jours',
    workloadIso: 'P2D',
    format: 'Séminaire (Hôtel / Centre de conférences)',
    nextDate: '18 - 19 Janvier 2027 • Tunis',
    locationLabel: 'Tunis (Hôtel & Centre de conférences)',
    startDateIso: '2027-01-18',
    endDateIso: '2027-01-19',
    badge: 'Séminaire Phare',
    publicCible:
      "Ingénieurs thermiciens, responsables maintenance industrielle, techniciens frigoristes confirmés, chefs de projets énergie et bureaux d'études fluides.",
    description:
      "Faites le point sur les nouvelles réglementations environnementales, la transition vers les fluides à faible PRG et l'optimisation énergétique des installations frigorifiques.",
    introSummary:
      "Ce séminaire technique de 2 jours à Tunis réunit des experts du froid industriel et de l'efficacité énergétique autour des exigences réglementaires liées à la réduction des HFC à fort PRG. Vous repartez avec des critères concrets de choix des fluides de remplacement (A2L, CO2, ammoniac, hydrocarbures) et des leviers mesurables pour réduire la consommation électrique de vos centrales frigorifiques.",
    prerequis:
      'Connaissances de base en thermodynamique appliquée au froid industriel ou commercial, ou expérience pratique en exploitation et maintenance des installations frigorifiques.',
    objectifs: [
      'Maîtriser les enjeux réglementaires des nouveaux fluides frigorigènes à faible PRG (Protocole de Montréal, Amendement de Kigali et normes applicables en Tunisie)',
      'Comparer les fluides alternatifs (HFO, mélanges A2L, R744 CO2, R717 NH3, R290) selon les contraintes de sécurité, de performance et de coût total de possession',
      "Identifier les leviers d'économie d'énergie sur les centrales frigorifiques : haute/basse pression flottante, variateurs de vitesse, dégivrage optimisé et récupération de chaleur",
      'Structurer un plan de rétrofit ou de renouvellement progressif des équipements existants sans interruption critique de production',
    ],
    programme: [
      'Transition énergétique et réglementation internationale sur les fluides',
      'Performance des installations de froid industriel et commercial',
      'Audit énergétique, récupération de chaleur et maintenance optimisée',
      'Table ronde, études de cas réels et remise des attestations',
    ],
    programmeDetaille: [
      {
        dayLabel: 'Jour 1 — Réglementation et choix des fluides à faible PRG',
        topics: [
          'Cadre réglementaire international et national : calendrier de réduction des HFC, traçabilité des fluides et obligations de contrôle d’étanchéité.',
          'Critères de sélection des fluides à faible PRG : propriétés thermodynamiques, classes de sécurité (A1, A2L, A3, B2L) et compatibilité lubrifiants/matériaux.',
          'Étude comparative entre solutions CO2 transcritique, ammoniac (NH3), HFO purs et mélanges A2L en froid commercial et agroalimentaire.',
          'Analyse de risques ATEX/sécurité et mise en conformité des salles des machines.',
        ],
      },
      {
        dayLabel: 'Jour 2 — Efficacité énergétique, rétrofit et retours d’expérience',
        topics: [
          'Diagnostic énergétique d’une installation frigorifique : indicateurs COP/EER, sous-refroidissement, surchauffe et impact des températures de condensation.',
          'Optimisation de la régulation : haute pression flottante, variation de vitesse sur compresseurs et ventilateurs, dégivrage intelligent.',
          'Récupération de chaleur sur condenseurs et valorisation pour l’eau chaude sanitaire ou les procédés industriels.',
          'Table ronde avec constructeurs et bureaux d’études, études de cas de rétrofit en Tunisie et remise des attestations.',
        ],
      },
    ],
    methodesPedagogiques: [
      'Exposés techniques illustrés par des schémas frigorifiques et données d’exploitation réelles en Tunisie',
      'Études de cas comparatives (rétrofit vs installation neuve) animées par des ingénieurs experts',
      'Table ronde interactive avec échanges directs entre participants, exploitants et fournisseurs de solutions',
      'Remise d’un dossier technique numérique complet (grilles de calcul, fiches fluides et check-lists audit)',
    ],
    evaluationAttestation:
      'Évaluation des acquis par étude de cas en fin de séminaire et questionnaire de satisfaction à chaud. Chaque participant reçoit une attestation nominative de participation délivrée par DUO Formation & Technologie Plus.',
    faq: [
      {
        question: 'Le séminaire froid et fluides à faible PRG est-il éligible au financement TFP ?',
        answer:
          "Oui. Ce séminaire de 2 jours peut être intégré dans votre plan de formation ou faire l'objet d'un dossier de prise en charge TFP. Notre équipe vous accompagne dans la préparation des pièces administratives.",
      },
      {
        question: 'Quel profil technique faut-il pour suivre ce séminaire efficacement ?',
        answer:
          'Le programme est conçu pour les ingénieurs énergie, responsables maintenance, chefs de projets et frigoristes disposant déjà d’une pratique des installations de froid industriel ou commercial.',
      },
      {
        question: 'La logistique hôtelière et les supports sont-ils inclus dans l’inscription ?',
        answer:
          'Oui, l’inscription en inter-entreprise à Tunis inclut l’accueil en hôtel ou centre de conférences, les pauses-café, les déjeuners, les supports techniques et l’attestation de participation.',
      },
    ],
    relatedIds: ['form-maintenance-inverter', 'assist-seminaire-cle-en-main'],
  },
  {
    id: 'sem-leadership',
    title: "Leadership, Management d'Équipe & Performance en Entreprise",
    h1: "Séminaire leadership et management d'équipe",
    seoPath: '/seminaires/leadership-management',
    seoTitle: 'Séminaire leadership et management en Tunisie | DUO',
    seoDescription:
      'Séminaire executive de 2 jours à Hammamet : posture de leader, management d’équipe, délégation et pilotage de la performance. Éligible TFP.',
    category: 'Séminaires & Colloques',
    duration: '2 Jours',
    workloadIso: 'P2D',
    format: 'Séminaire Executive (Hôtel)',
    nextDate: '25 - 26 Janvier 2027 • Hammamet',
    locationLabel: 'Hammamet (Hôtel 4* / 5*)',
    startDateIso: '2027-01-25',
    endDateIso: '2027-01-26',
    badge: 'Executive',
    publicCible:
      'Dirigeants, directeurs de départements, chefs de services, responsables d’unités de production et managers opérationnels.',
    description:
      "Un séminaire immersif pour renforcer votre posture de leader, fédérer vos équipes autour d'objectifs communs et piloter la performance durablement.",
    introSummary:
      "Ce séminaire executive de 2 jours à Hammamet aide les managers et dirigeants tunisiens à passer d'un management directif à un leadership mobilisateur et orienté résultats. À travers des mises en situation concrètes et des outils de pilotage directement exploitables, vous apprenez à déléguer avec confiance, recadrer sans démotiver et aligner vos équipes sur des objectifs mesurables.",
    prerequis:
      'Exercer une fonction d’encadrement, de coordination d’équipe ou de direction opérationnelle (aucun prérequis académique spécifique).',
    objectifs: [
      "Adapter son style de leadership et de management au niveau d'autonomie et d'engagement de chaque collaborateur",
      "Développer la motivation intrinsèque, la délégation structurée et l'intelligence collective au sein des services",
      'Conduire des entretiens de feedback constructif, gérer les tensions interpersonnelles et accompagner le changement',
      'Mettre en place des rituels de pilotage par objectifs et indicateurs de performance (KPI) clairs',
    ],
    programme: [
      'Les fondamentaux du leadership moderne et agile',
      'Communication managériale, feedback constructif et délégation',
      'Pilotage par objectifs et indicateurs de performance (KPI)',
      "Ateliers de mise en situation et plan d'action individuel",
    ],
    programmeDetaille: [
      {
        dayLabel: 'Jour 1 — Posture de leader, communication managériale et délégation',
        topics: [
          'Autodiagnostic de votre style de leadership et identification des leviers d’impact auprès des équipes tunisiennes.',
          'Management situationnel : adapter son accompagnement selon la compétence et la motivation du collaborateur.',
          'L’art de la délégation responsabilisante : définir le cadre, les jalons de suivi et les critères de réussite.',
          'Pratique du feedback positif et de recadrage factuel (méthode DESC) lors de jeux de rôles filmés ou guidés.',
        ],
      },
      {
        dayLabel: 'Jour 2 — Pilotage de la performance, gestion des tensions et plan d’action',
        topics: [
          'Traduire la stratégie d’entreprise en objectifs opérationnels SMART et indicateurs de suivi (KPI).',
          'Animer des réunions d’équipe courtes, rythmées et orientées décision.',
          'Prévenir et désamorcer les conflits : posture de médiateur, écoute active et recherche de solutions gagnant-gagnant.',
          'Élaboration de la feuille de route managériale individuelle à 90 jours et remise des attestations.',
        ],
      },
    ],
    methodesPedagogiques: [
      'Alternance de 30 % d’apports conceptuels ciblés et 70 % d’ateliers pratiques en sous-groupes',
      'Jeux de rôles managériaux sur des situations vécues (entretien difficile, annonce de changement, délégation)',
      'Grilles d’autodiagnostic et fiches réflexes directement réutilisables en entreprise',
      'Co-développement entre pairs managers issus de différents secteurs',
    ],
    evaluationAttestation:
      'Évaluation continue lors des mises en situation et formalisation d’un plan d’action managérial individuel. Remise d’une attestation nominative de participation en fin de séminaire.',
    faq: [
      {
        question: 'Peut-on organiser ce séminaire leadership en intra-entreprise pour notre comité de direction ?',
        answer:
          'Oui. Nous adaptons le contenu aux enjeux de votre comité de direction ou de vos chefs de services, dans vos locaux ou en hôtel à Tunis, Hammamet ou Sousse.',
      },
      {
        question: 'Combien de participants accueillez-vous par session pour préserver l’interactivité ?',
        answer:
          'Les groupes sont volontairement limités à 12 à 18 participants afin que chaque manager puisse pratiquer les entretiens et recevoir un retour personnalisé.',
      },
      {
        question: 'Cette action est-elle finançable via la TFP ?',
        answer:
          'Oui, ce séminaire répond aux critères de formation continue éligibles à la TFP. Nous fournissons le programme détaillé et les pièces nécessaires à votre dossier.',
      },
    ],
    relatedIds: ['form-comm-pro', 'form-gestion-projet'],
  },
  {
    id: 'sem-iso-hse',
    title: 'Normes Qualité ISO 9001 & Santé-Sécurité au Travail (HSE)',
    h1: 'Séminaire ISO, qualité, hygiène, sécurité et environnement',
    seoPath: '/seminaires/iso-qualite-hse',
    seoTitle: 'Séminaire ISO, qualité et HSE en Tunisie | DUO',
    seoDescription:
      'Séminaire technique de 3 jours : exigences ISO 9001, culture prévention santé-sécurité HSE, évaluation des risques et audits internes en Tunisie.',
    category: 'Séminaires & Colloques',
    duration: '3 Jours',
    workloadIso: 'P3D',
    format: 'Séminaire Technique & Réglementaire',
    nextDate: '08 - 10 Février 2027 • Sousse',
    locationLabel: 'Sousse (Hôtel & Centre de conférences)',
    startDateIso: '2027-02-08',
    endDateIso: '2027-02-10',
    badge: 'Qualité & HSE',
    publicCible:
      "Responsables Qualité (SMQ), animateurs et ingénieurs HSE, responsables de production, chargés de conformité et chefs d'établissements industriels ou de services.",
    description:
      "Intégrez les exigences de la norme ISO 9001 et déployez une culture prévention HSE performante pour sécuriser vos opérations et vos collaborateurs.",
    introSummary:
      "Ce séminaire intensif de 3 jours à Sousse associe la maîtrise des exigences du Système de Management de la Qualité (ISO 9001) au déploiement opérationnel d'une démarche Hygiène, Sécurité et Environnement (HSE / ISO 45001). Les participants apprennent à cartographier les processus et les risques professionnels, structurer les plans d'action et conduire des audits internes efficaces.",
    prerequis:
      'Notions de base sur l’organisation d’entreprise ou implication dans une démarche qualité, sécurité ou maintenance industrielle.',
    objectifs: [
      "Comprendre les exigences clés de l'ISO 9001 (approche processus, leadership, gestion des risques et amélioration continue)",
      'Identifier les dangers sur site, évaluer les risques professionnels (EVRP / Document Unique) et prioriser les actions préventives HSE',
      'Structurer la gestion des non-conformités, presqu’accidents, plans d’urgence et obligations réglementaires tunisiennes',
      'Préparer et simuler efficacement les audits internes qualité et HSE pour réussir la certification ou le suivi',
    ],
    programme: [
      'Approche processus, gestion des risques et amélioration continue (ISO 9001)',
      'Identification des dangers et évaluation des risques professionnels (HSE)',
      "Gestion des incidents, plans d'urgence et conformité réglementaire",
      "Simulation d'audit et retours d'expérience industriels",
    ],
    programmeDetaille: [
      {
        dayLabel: 'Jour 1 — Système de Management de la Qualité ISO 9001 et approche processus',
        topics: [
          'Structure HLS des normes ISO et contexte de l’organisme : parties intéressées, leadership et politique qualité.',
          'Cartographie des processus, fiches d’identité processus, indicateurs de performance et pilotage.',
          'Approche par les risques et opportunités dans la norme ISO 9001 et maîtrise documentaire.',
        ],
      },
      {
        dayLabel: 'Jour 2 — Prévention HSE, évaluation des risques et conformité',
        topics: [
          'Méthodologie d’identification des dangers et évaluation des risques professionnels (cotation gravité × fréquence × maîtrise).',
          'Réglementation tunisienne santé-sécurité au travail, équipements de protection (EPI/EPC) et permis de travail.',
          'Analyse des accidents et presqu’accidents (arbre des causes), plans d’intervention d’urgence et causeries sécurité.',
        ],
      },
      {
        dayLabel: 'Jour 3 — Synergie QHSE, audit interne et plan d’amélioration continue',
        topics: [
          'Intégration opérationnelle Qualité + HSE (système intégré QHSE) pour éviter la double documentation.',
          'Techniques d’audit interne selon ISO 19011 : préparation, questionnaire, observation terrain et rédaction des constats.',
          'Simulation d’audit sur étude de cas industrielle, traitement des actions correctives et remise des attestations.',
        ],
      },
    ],
    methodesPedagogiques: [
      'Ateliers pratiques de construction d’une grille d’évaluation des risques et d’une fiche processus',
      'Simulations d’entretiens d’audit interne avec grille de constats',
      'Partage de modèles de documents QHSE prêts à être adaptés à votre entreprise',
      'Retours d’expérience industriels en Tunisie',
    ],
    evaluationAttestation:
      'Validation des acquis via un cas pratique d’audit et d’analyse de risques en fin de Jour 3. Remise d’une attestation nominative de participation.',
    faq: [
      {
        question: 'Le séminaire couvre-t-il aussi les principes de l’ISO 45001 en plus de l’ISO 9001 ?',
        answer:
          'Oui, la partie HSE s’appuie sur l’architecture commune HLS (ISO 9001 et ISO 45001) afin de faciliter la mise en place d’un système intégré Qualité-Sécurité.',
      },
      {
        question: 'Fournissez-vous des modèles de grilles d’audit et d’évaluation des risques ?',
        answer:
          'Oui, chaque participant repart avec des trames modifiables (grille EVRP, check-list audit interne, fiche de non-conformité et suivi des actions correctives).',
      },
      {
        question: 'Ce séminaire peut-il être adapté au secteur agroalimentaire ou BTP en intra-entreprise ?',
        answer:
          'Tout à fait. En format intra-entreprise, nos intervenants adaptent les études de cas aux risques spécifiques de votre secteur (agroalimentaire, mécanique, chimie, BTP, services).',
      },
    ],
    relatedIds: ['sem-energie-froid', 'form-gestion-projet'],
  },
  {
    id: 'form-vente-b2b',
    title: 'Techniques de Vente B2B, Négociation & Relation Client',
    h1: 'Formation vente B2B : prospecter, convaincre, conclure',
    seoPath: '/formations/vente-b2b-negociation',
    seoTitle: 'Formation vente B2B et négociation, 3 jours, Tunisie',
    seoDescription:
      'Formation 100 % pratique de 3 jours : structurer votre approche commerciale, convaincre vos interlocuteurs et conclure des ventes B2B durables. Inter ou intra.',
    category: 'Formations Courte Durée',
    duration: '3 Jours',
    workloadIso: 'P3D',
    format: 'Inter-entreprise ou Intra-entreprise',
    nextDate: 'Sessions Mensuelles • Tunis',
    locationLabel: 'Tunis (Inter) ou Vos Locaux (Intra)',
    badge: 'Très Demandé',
    publicCible:
      "Commerciaux B2B, ingénieurs d'affaires, responsables grands comptes, technico-commerciaux, chefs des ventes et conseillers clients.",
    description:
      'Une formation intensive 100% pratique pour structurer votre approche commerciale, convaincre vos interlocuteurs et conclure des ventes durables.',
    introSummary:
      "Conçue pour les équipes commerciales évoluant sur le marché tunisien et à l'export, cette formation vente B2B de 3 jours structure chaque étape du cycle de vente : prospection ciblée, découverte approfondie des enjeux client, argumentation orientée valeur et négociation des marges. Les participants s'entraînent sur leurs propres offres grâce à des simulations filmées et un débriefing individualisé.",
    prerequis:
      'Exercer une activité commerciale, technico-commerciale ou de relation client en environnement B2B ou B2B2C.',
    objectifs: [
      'Structurer une démarche de prospection B2B multicanale (téléphone, LinkedIn, visites terrain) et qualifier les décideurs',
      'Conduire un entretien de découverte efficace pour faire émerger les besoins explicites et les enjeux financiers du client',
      'Construire une argumentation commerciale orientée ROI et différenciation plutôt que remise tarifaire',
      'Maîtriser les techniques de négociation gagnant-gagnant, traiter les objections prix et conclure (closing) sans pression inutile',
    ],
    programme: [
      'Préparation commerciale, prospection ciblée et découverte des besoins',
      "Argumentation orientée valeur et présentation de l'offre",
      'Négociation gagnant-gagnant, défense des marges et closing',
      'Jeux de rôles filmés et débriefing personnalisé',
    ],
    programmeDetaille: [
      {
        dayLabel: 'Jour 1 — Prospection ciblée, préparation et phase de découverte B2B',
        topics: [
          'Cartographie des comptes cibles, identification du circuit de décision (acheteur, prescripteur, décideur) et préparation d’appel.',
          'Accroche téléphonique et prise de rendez-vous qualifiés : franchir les barrages avec professionnalisme.',
          'Conduite de l’entretien de découverte : questionnement structuré (situation, problèmes, implications, valeur attendue) et reformulation.',
        ],
      },
      {
        dayLabel: 'Jour 2 — Argumentation orientée valeur et traitement des objections',
        topics: [
          'Transformer les caractéristiques techniques de votre offre en bénéfices mesurables (méthode CAB / SONCASE adaptée au B2B).',
          'Soutenir une proposition commerciale face à un comité ou un acheteur exigeant.',
          'Boîte à outils face aux 8 objections récurrentes (« c’est trop cher », « nous avons déjà un fournisseur », « envoyez un devis par mail »).',
        ],
      },
      {
        dayLabel: 'Jour 3 — Négociation des marges, closing et fidélisation grand compte',
        topics: [
          'Préparer ses marges de manœuvre et contreparties non tarifaires pour défendre la rentabilité.',
          'Signaux d’achat et techniques de conclusion naturelles, relance structurée des devis en attente.',
          'Jeux de rôles filmés sur les cas réels des participants, débriefing individuel et remise des attestations.',
        ],
      },
    ],
    methodesPedagogiques: [
      '70 % de mises en situation pratiques basées sur les produits et services réels des participants',
      'Simulations d’entretiens filmés avec grille d’analyse bienveillante et axes de progrès immédiats',
      'Élaboration d’un guide de prospection et d’argumentaire propre à chaque participant',
      'Support pédagogique complet et matrices de suivi commercial (pipeline)',
    ],
    evaluationAttestation:
      'Évaluation pratique lors des simulations finales de négociation et questionnaire de validation des acquis. Remise d’une attestation nominative de formation.',
    faq: [
      {
        question: 'Cette formation vente B2B peut-elle être personnalisée sur nos propres produits en intra-entreprise ?',
        answer:
          'Oui. En format intra-entreprise, nous préparons en amont des scénarios sur vos offres, vos concurrents et vos objections clients habituelles.',
      },
      {
        question: 'Convient-elle aux technico-commerciaux ou ingénieurs d’affaires ?',
        answer:
          'Tout à fait. Le programme aide justement les profils techniques à traduire la valeur de leurs solutions en arguments business compréhensibles par les directions générales et achats.',
      },
      {
        question: 'Peut-on financer cette formation de 3 jours via la TFP ?',
        answer:
          'Oui, cette session est éligible à la prise en charge TFP en inter comme en intra-entreprise. Nous vous assistons pour le dossier administratif.',
      },
    ],
    relatedIds: ['form-comm-pro', 'form-gestion-projet'],
  },
  {
    id: 'form-maintenance-inverter',
    title: 'Maintenance Industrielle Préventive & Technologie Inverter',
    h1: 'Formation maintenance des systèmes de climatisation inverter',
    seoPath: '/formations/maintenance-climatisation-inverter',
    seoTitle: 'Formation maintenance climatisation inverter, Tunisie',
    seoDescription:
      'Formation pratique de 4 jours : diagnostic des systèmes de climatisation inverter, variateurs de vitesse, cartes électroniques et maintenance préventive.',
    category: 'Formations Courte Durée',
    duration: '4 Jours',
    workloadIso: 'P4D',
    format: 'Inter-entreprise ou Intra-entreprise',
    nextDate: 'Sessions Mensuelles • Tunis',
    locationLabel: 'Tunis (Atelier / Inter) ou Sur Site (Intra)',
    badge: '100% Pratique',
    publicCible:
      "Techniciens de maintenance CVC, frigoristes, électromécaniciens, chefs d'équipes techniques, installateurs climatisation et responsables SAV.",
    description:
      "Perfectionnez vos compétences techniques sur le diagnostic des systèmes à variation de vitesse (Inverter) et la mise en place d'une maintenance préventive fiable.",
    introSummary:
      "Cette formation technique de 4 jours permet à vos techniciens de maîtriser le diagnostic des systèmes de climatisation et groupes à technologie Inverter (split, multi-split, VRV/VRF et variateurs). Grâce à des manipulations directes de mesures électriques, contrôle des cartes IPM/PFC, capteurs et vannes électroniques, vos équipes réduisent les temps d'arrêt et évitent les remplacements inutiles de composants.",
    prerequis:
      'Notions pratiques d’électricité et de climatisation ou expérience en maintenance électromécanique / CVC.',
    objectifs: [
      'Comprendre l’architecture complète d’un système Inverter : redressement AC/DC, bus continu, module IPM, compresseur DC et carte mère',
      'Diagnostiquer avec précision les pannes électriques, électroniques et frigorifiques à l’aide du multimètre, pince ampèremétrique et codes défauts',
      'Contrôler les sondes (CTN), détendeurs électroniques (EEV), ventilateurs DC et liaisons de communication unité intérieure/extérieure',
      'Déployer un programme de maintenance préventive fiable pour prolonger la durée de vie des cartes Inverter et compresseurs',
    ],
    programme: [
      'Principes de la maintenance préventive, corrective et conditionnelle',
      'Fonctionnement des cartes Inverter, variateurs et capteurs',
      'Méthodologie de diagnostic, mesures et lecture de schémas',
      "Ateliers pratiques sur équipements et sécurité d'intervention",
    ],
    programmeDetaille: [
      {
        dayLabel: 'Jour 1 — Principes de la régulation Inverter et sécurité d’intervention',
        topics: [
          'Comparaison systèmes tout-ou-rien vs Inverter : modulation de fréquence, économies d’énergie et contraintes électriques.',
          'Règles de sécurité électrique sur bus DC haute tension (décharge des condensateurs, consignation, équipements de protection).',
          'Structure d’un plan de maintenance préventive, corrective et conditionnelle sur parc CVC.',
        ],
      },
      {
        dayLabel: 'Jour 2 — Architecture électronique des cartes Inverter et mesures clés',
        topics: [
          'Étapes de conversion : filtre EMI, pont redresseur, circuit PFC, condensateurs de filtrage et module de puissance IPM/IGBT.',
          'Test statique et dynamique des ponts de diodes, IGBT/IPM et enroulements de compresseur Inverter (équilibrage des phases).',
          'Lecture de schémas électriques constructeurs et suivi des alimentations basse tension (12 V / 5 V / 15 V).',
        ],
      },
      {
        dayLabel: 'Jour 3 — Capteurs, détendeurs électroniques et diagnostic de pannes',
        topics: [
          'Contrôle des sondes thermistances (courbes R/T), pressostats, moteurs pas-à-pas de détendeur électronique (EEV) et moteurs DC.',
          'Diagnostic de la boucle de communication série entre unités intérieure et extérieure.',
          'Interprétation des codes erreurs courants et distinction entre panne électronique, défaut de charge fluide et encrassement.',
        ],
      },
      {
        dayLabel: 'Jour 4 — Ateliers pratiques, gammes de maintenance et validation',
        topics: [
          'Travaux pratiques dirigés de recherche de pannes simulées sur banc et unités réelles.',
          'Rédaction d’une gamme de maintenance préventive périodique (nettoyage échangeurs, serrage borniers, relevés d’intensité et surchauffe).',
          'Évaluation pratique sur poste de test, débriefing technique et remise des attestations.',
        ],
      },
    ],
    methodesPedagogiques: [
      'Ateliers pratiques sur équipements et cartes électroniques Inverter avec appareils de mesure',
      'Méthodologie pas-à-pas par arbre de diagnostic reproductible sur le terrain',
      'Remise de fiches de contrôle et protocoles de test IPM / sondes / communication',
      'Formateur ingénieur expert en génie climatique et maintenance industrielle',
    ],
    evaluationAttestation:
      'Évaluation pratique de diagnostic de panne en fin de Jour 4 et test de connaissances sécurité/mesures. Remise d’une attestation nominative de formation.',
    faq: [
      {
        question: 'La formation aborde-t-elle aussi les systèmes VRV / VRF et groupes d’eau glacée Inverter ?',
        answer:
          'Oui, la logique de conversion de puissance, de communication et de régulation des détendeurs électroniques est directement transposable des splits aux systèmes VRV/VRF et chillers Inverter.',
      },
      {
        question: 'Les participants manipulent-ils réellement les appareils de mesure pendant les 4 jours ?',
        answer:
          'Oui, la moitié du volume horaire est consacrée à la lecture de schémas et aux tests concrets au multimètre et à la pince ampèremétrique.',
      },
      {
        question: 'Peut-on réaliser cette formation directement sur nos installations en usine ou à l’hôtel ?',
        answer:
          'Oui, en intra-entreprise nos formateurs interviennent sur vos propres équipements techniques pour adapter la gamme de maintenance préventive à votre parc.',
      },
    ],
    relatedIds: ['sem-energie-froid', 'sem-iso-hse'],
  },
  {
    id: 'form-gestion-projet',
    title: 'Gestion de Projet Opérationnelle & Tableaux de Bord',
    h1: 'Formation gestion de projet : planifier, piloter, livrer',
    seoPath: '/formations/gestion-de-projet',
    seoTitle: 'Formation gestion de projet en Tunisie | DUO',
    seoDescription:
      'Formation opérationnelle de 3 jours en Tunisie : cadrage WBS, planification, gestion des risques, suivi budgétaire et tableaux de bord projet.',
    category: 'Formations Courte Durée',
    duration: '3 Jours',
    workloadIso: 'P3D',
    format: 'Inter-entreprise ou Intra-entreprise',
    nextDate: 'Sessions Mensuelles • Tunis',
    locationLabel: 'Tunis (Inter) ou Vos Locaux (Intra)',
    badge: 'Opérationnel',
    publicCible:
      'Chefs de projet, coordinateurs techniques ou organisationnels, ingénieurs, responsables SI, chefs de produit et cadres pilotant des projets transverses.',
    description:
      'Acquérez une méthodologie claire pour cadrer, planifier, budgétiser et suivre vos projets avec des tableaux de bord décisionnels efficaces.',
    introSummary:
      "Cette formation gestion de projet de 3 jours apporte une méthode structurée et directement opérationnelle pour mener vos projets dans le respect des délais, des budgets et de la qualité attendue. De la note de cadrage et du découpage WBS jusqu'à la construction de tableaux de bord de pilotage pour la direction, vous travaillez sur des cas concrets issus du contexte des entreprises tunisiennes.",
    prerequis:
      'Participer à la conduite ou à la coordination de projets opérationnels, techniques ou organisationnels.',
    objectifs: [
      'Formaliser le périmètre, les objectifs, les livrables et la gouvernance d’un projet via une charte de cadrage claire',
      'Découper le projet (WBS), estimer les charges, bâtir un planning Gantt et identifier le chemin critique',
      'Anticiper et maîtriser les risques, dérives budgétaires et demandes de modification en cours d’exécution',
      'Concevoir des tableaux de bord de suivi synthétiques (avancement, reste à faire, jalons, KPI) pour animer les comités de pilotage',
    ],
    programme: [
      'Cadrage du projet, cahier des charges et structuration (WBS)',
      'Planification, chemin critique et allocation des ressources',
      'Gestion des risques, conduite des réunions et reporting',
      "Construction d'un tableau de bord de pilotage opérationnel",
    ],
    programmeDetaille: [
      {
        dayLabel: 'Jour 1 — Cadrage stratégique, parties prenantes et découpage WBS',
        topics: [
          'Cycle de vie d’un projet : équilibrer le triangle Coût – Délai – Qualité/Périmètre.',
          'Rédaction de la note de cadrage / charte projet et cartographie des parties prenantes.',
          'Structuration par organigramme des tâches (WBS) et matrice des responsabilités (RACI).',
        ],
      },
      {
        dayLabel: 'Jour 2 — Planification, chemin critique et maîtrise des risques',
        topics: [
          'Estimation des durées et des charges, ordonnancement des tâches et construction du diagramme de Gantt.',
          'Identification du chemin critique, marges et nivellement des ressources.',
          'Registre des risques projet : probabilité, gravité, plans de prévention et budgets de contingence.',
        ],
      },
      {
        dayLabel: 'Jour 3 — Pilotage, conduite du changement et tableaux de bord',
        topics: [
          'Suivi de l’avancement physique et financier (reste à faire, écarts délais/coûts).',
          'Animation des comités de pilotage (COPIL), gestion des réunions d’avancement et conduite de clôture.',
          'Atelier pratique de construction d’un tableau de bord projet opérationnel et remise des attestations.',
        ],
      },
    ],
    methodesPedagogiques: [
      'Étude d’un projet fil rouge sur 3 jours ou travail direct sur les projets réels des participants',
      'Remise de modèles complets (charte projet, WBS, RACI, registre des risques, tableau de bord Excel)',
      'Alternance d’exercices pratiques en binômes et débriefings collectifs',
    ],
    evaluationAttestation:
      'Soutenance courte du tableau de bord et du plan projet élaborés en atelier. Remise d’une attestation nominative de formation.',
    faq: [
      {
        question: 'Utilise-t-on un logiciel spécifique ou des outils accessibles à toute l’équipe ?',
        answer:
          'La méthode est indépendante des outils : les ateliers utilisent des modèles structurés sur tableur (Excel) immédiatement réutilisables sans licence complexe, tout en abordant les bonnes pratiques applicables sur MS Project ou outils collaboratifs.',
      },
      {
        question: 'La formation convient-elle aux projets non informatiques (industrie, BTP, organisation) ?',
        answer:
          'Oui, le référentiel enseigné s’applique aussi bien aux projets industriels, d’investissement, d’ingénierie, RH qu’aux projets digitaux.',
      },
      {
        question: 'Peut-on inclure cette formation dans notre plan TFP annuel ?',
        answer:
          'Oui, elle est éligible au financement TFP et peut être déployée en intra-entreprise pour harmoniser les pratiques de tous vos chefs de projet.',
      },
    ],
    relatedIds: ['form-power-bi', 'sem-leadership'],
  },
  {
    id: 'form-comm-pro',
    title: 'Communication Professionnelle & Prise de Parole en Public',
    h1: 'Formation communication professionnelle en entreprise',
    seoPath: '/formations/communication-professionnelle',
    seoTitle: 'Formation communication professionnelle, Tunisie | DUO',
    seoDescription:
      'Formation pratique de 2 jours en Tunisie : structurer vos présentations, maîtriser la prise de parole en public et convaincre en réunion. Inter ou intra.',
    category: 'Formations Courte Durée',
    duration: '2 Jours',
    workloadIso: 'P2D',
    format: 'Inter-entreprise ou Intra-entreprise',
    nextDate: 'Sessions Mensuelles • Tunis',
    locationLabel: 'Tunis (Inter) ou Vos Locaux (Intra)',
    badge: 'Impact Immédiat',
    publicCible:
      'Cadres, managers, chefs de projets, formateurs internes, commerciaux et tout collaborateur amené à présenter devant un auditoire ou animer des réunions.',
    description:
      "Gagnez en aisance, structurez vos messages clés et captez l'attention de votre auditoire lors de vos réunions, présentations et conférences.",
    introSummary:
      "Cette formation intensive de 2 jours en communication professionnelle aide vos collaborateurs à s'exprimer avec clarté, assurance et impact en réunion, en comité de direction ou face aux clients. Grâce à des exercices progressifs de posture, de voix et de structuration de discours, chaque participant repart avec une aisance mesurable à l'oral.",
    prerequis:
      'Aucun prérequis particulier. Venir idéalement avec un sujet de présentation professionnelle de 3 à 5 minutes.',
    objectifs: [
      'Apprivoiser le trac et transformer la tension initiale en énergie positive avant une prise de parole',
      'Maîtriser les codes de la communication non verbale : posture, regard circulaire, gestuelle et placement de la voix',
      'Structurer des présentations synthétiques et persuasives adaptées au temps imparti et au profil de l’auditoire',
      'Gérer avec sérénité les questions imprévues, les objections et les participants difficiles en réunion',
    ],
    programme: [
      'Préparation du discours et structuration des idées fortes',
      'Communication non verbale : posture, regard, gestuelle et voix',
      'Gestion du stress et interaction dynamique avec le public',
      'Mises en situation pratiques avec retours constructifs',
    ],
    programmeDetaille: [
      {
        dayLabel: 'Jour 1 — Préparation du message et maîtrise de la communication non verbale',
        topics: [
          'Définir l’objectif de son intervention, le message central et les attentes de l’auditoire.',
          'Structurer son propos avec impact : accroche mémorable, fil conducteur en 3 points, conclusion et appel à l’action.',
          'Travail corporel et vocal : ancrage, respiration abdominale, articulation, débit, silences et gestion du regard.',
          'Conception de supports visuels sobres qui soutiennent l’orateur au lieu de l’éclipser.',
        ],
      },
      {
        dayLabel: 'Jour 2 — Prise de parole en situation, gestion du stress et questions-réponses',
        topics: [
          'Techniques rapides de régulation du trac avant et pendant l’intervention.',
          'Capter et relancer l’attention en réunion ou en conférence (storytelling, exemples chiffrés, interactions).',
          'Répondre aux questions déstabilisantes sans perdre le fil (technique du rebond et de la reformulation).',
          'Présentations finales devant le groupe avec feedback constructif et remise des attestations.',
        ],
      },
    ],
    methodesPedagogiques: [
      'Pédagogie très participative en petit groupe (maximum 12 participants) pour maximiser le temps de parole individuel',
      'Exercices pratiques filmés avec retour bienveillant et ciblé sur les points forts et axes d’amélioration',
      'Ateliers de respiration, pose de voix et structuration express de pitchs professionnels',
    ],
    evaluationAttestation:
      'Évaluation basée sur la progression observée entre la présentation d’ouverture et la présentation finale de 5 minutes. Remise d’une attestation nominative.',
    faq: [
      {
        question: 'Les participants très réservés ou anxieux à l’oral se sentent-ils à l’aise dans cette formation ?',
        answer:
          'Oui. La progression est graduelle et encadrée dans un climat bienveillant, permettant à chacun de gagner confiance étape par étape sans mise en difficulté.',
      },
      {
        question: 'Travaille-t-on uniquement la conférence ou aussi les réunions internes et présentations PowerPoint ?',
        answer:
          'Les deux : l’accent est mis sur les situations réelles d’entreprise (réunions d’équipe, présentations de projets devant la direction, soutenances commerciales).',
      },
      {
        question: 'Cette formation de 2 jours est-elle éligible TFP ?',
        answer:
          'Oui, elle est éligible au financement TFP en inter-entreprise comme en intra-entreprise.',
      },
    ],
    relatedIds: ['form-vente-b2b', 'sem-leadership'],
  },
  {
    id: 'form-power-bi',
    title: 'Formation Power BI : Analyse de Données & Tableaux de Bord Décisionnels',
    h1: 'Formation Power BI en Tunisie : analyse et tableaux de bord',
    seoPath: '/formations/power-bi-tunisie',
    seoTitle: 'Formation Power BI en Tunisie : reporting & KPI | DUO',
    seoDescription:
      'Formation pratique Power BI de 3 jours à Tunis : modélisation de données, DAX, tableaux de bord décisionnels et reporting financier. Inter ou intra, éligible TFP.',
    category: 'Formations Courte Durée',
    duration: '3 Jours',
    workloadIso: 'P3D',
    format: 'Inter-entreprise ou Intra-entreprise',
    nextDate: 'Sessions Mensuelles • Tunis',
    locationLabel: 'Tunis (Inter) ou Vos Locaux (Intra)',
    badge: 'Data & Reporting',
    publicCible:
      'Contrôleurs de gestion, responsables financiers, analystes reporting, responsables commerciaux, RH et cadres utilisant Excel au quotidien.',
    description:
      'Automatisez vos reportings et concevez des tableaux de bord interactifs sous Power BI Desktop : Power Query, modélisation en étoile, formules DAX et datavisualisation.',
    introSummary:
      "Cette formation Power BI de 3 jours en Tunisie transforme la façon dont vos équipes exploitent leurs fichiers Excel, exports ERP et bases de données. De la préparation automatisée dans Power Query jusqu'à la création d'indicateurs DAX et de tableaux de bord interactifs pour la direction, chaque participant construit pas à pas un reporting décisionnel complet sur poste de travail.",
    prerequis:
      'Maîtrise courante de Microsoft Excel (tableaux croisés dynamiques, formules de base). Apporter un ordinateur portable avec Power BI Desktop installé.',
    objectifs: [
      'Connecter, nettoyer et transformer automatiquement des sources hétérogènes (Excel, CSV, dossiers, bases) avec Power Query',
      'Construire un modèle de données relationnel performant (schéma en étoile, table de dates) évitant les doublons et erreurs de calcul',
      'Écrire des mesures calculées essentielles en langage DAX (CALCULATE, Time Intelligence, comparaisons N vs N-1, marges)',
      'Concevoir des rapports visuels clairs, interactifs et publiables pour le pilotage commercial, financier ou RH',
    ],
    programme: [
      'Connexion et préparation automatisée des données avec Power Query',
      'Modélisation relationnelle et bonnes pratiques (schéma en étoile)',
      'Calculs métiers et Time Intelligence avec les mesures DAX',
      'Datavisualisation, interactivité et publication de tableaux de bord',
    ],
    programmeDetaille: [
      {
        dayLabel: 'Jour 1 — Connexion aux données et automatisation avec Power Query',
        topics: [
          'Prise en main de l’écosystème Power BI Desktop et bonnes pratiques d’architecture reporting.',
          'Importation depuis classeurs Excel multi-feuilles, dossiers complets et exports ERP.',
          'Nettoyage automatisé dans Power Query : typage, fractionnement, dépivotage de tableaux et fusion/ajout de requêtes.',
        ],
      },
      {
        dayLabel: 'Jour 2 — Modélisation des données et fondamentaux du langage DAX',
        topics: [
          'Conception d’un modèle en étoile propre (tables de faits vs dimensions) et gestion des relations.',
          'Création d’une table calendrier dédiée pour l’analyse temporelle.',
          'Colonnes calculées vs mesures DAX : SUM, SUMX, CALCULATE et calculs de variation mensuelle/annuelle (YTD, N-1).',
        ],
      },
      {
        dayLabel: 'Jour 3 — Datavisualisation décisionnelle, partage et cas pratique complet',
        topics: [
          'Choisir les graphiques pertinents par indicateur (cartes KPI, courbes de tendance, matrices, segments, info-bulles).',
          'Ergonomie visuelle, mise en forme conditionnelle et filtres croisés pour la direction.',
          'Publication sur Power BI Service, actualisation planifiée et soutenance du tableau de bord final.',
        ],
      },
    ],
    methodesPedagogiques: [
      '100 % pratique sur ordinateur portable avec jeux de données réels (ventes, finance, stocks, RH)',
      'Accompagnement pas-à-pas en présentiel à Tunis (voir nos sessions Power BI dans la galerie)',
      'Remise des fichiers modèles Power BI (.pbix) et aide-mémoire DAX',
    ],
    evaluationAttestation:
      'Réalisation d’un tableau de bord interactif complet en autonomie accompagnée le Jour 3. Remise d’une attestation nominative de formation.',
    faq: [
      {
        question: 'Faut-il savoir programmer pour suivre cette formation Power BI ?',
        answer:
          'Non. Si vous savez utiliser des formules simples et des tableaux croisés dynamiques sous Excel, vous maîtriserez Power Query et les mesures DAX essentielles en 3 jours.',
      },
      {
        question: 'Pouvons-nous travailler sur nos propres fichiers Excel ou exports ERP en intra-entreprise ?',
        answer:
          'Oui, en intra-entreprise nous travaillons directement sur vos fichiers anonymisés ou réels afin que vos équipes repartent avec un premier tableau de bord opérationnel.',
      },
      {
        question: 'Cette formation Power BI est-elle éligible au financement TFP ?',
        answer:
          'Oui, la formation est éligible à la prise en charge TFP en Tunisie pour vos équipes finance, contrôle de gestion, commercial ou RH.',
      },
    ],
    relatedIds: ['form-gestion-projet', 'form-vente-b2b'],
  },
  {
    id: 'assist-seminaire-cle-en-main',
    title: "Organisation Clé en Main de Séminaires & Journées d'Études Entreprise",
    h1: 'Organisation de séminaires et conventions clé en main',
    seoPath: '/services/organisation-seminaire-cle-en-main',
    seoTitle: 'Organisation de séminaire clé en main à Tunis | DUO',
    seoDescription:
      "Confiez-nous l'organisation complète de vos séminaires et conventions à Tunis : conception, intervenants, réservation hôtelière et coordination jour J.",
    category: 'Assistance & Conseil',
    duration: 'Sur-mesure',
    workloadIso: 'P2D',
    format: 'Prestation Complète (Hôtel / Site)',
    nextDate: 'À la demande • Tunis, Hammamet, Sousse',
    locationLabel: 'Tunis, Hammamet, Sousse (Hôtels partenaires)',
    badge: 'Clé en Main',
    publicCible:
      'Entreprises privées, groupes industriels, fédérations professionnelles, institutions publiques et associations.',
    description:
      "Confiez-nous l'organisation intégrale de vos séminaires, conventions annuelles et journées d'études : conception, logistique hôtelière, intervenants et coordination.",
    introSummary:
      "DUO Formation & Technologie Plus prend en charge l'organisation intégrale de vos séminaires d'entreprise, conventions annuelles et journées d'études à Tunis, Hammamet et Sousse. D'un interlocuteur unique, vous bénéficiez à la fois de notre ingénierie pédagogique (thématique, conférenciers experts, ateliers) et d'une logistique hôtelière irréprochable de la convocation jusqu'au bilan.",
    prerequis:
      'Expression de votre besoin (nombre estimatif de participants, ville souhaitée, période et objectifs de l’événement).',
    objectifs: [
      'Garantir un événement professionnel fluide, ponctuel et aligné avec les messages stratégiques de votre direction',
      "Déléguer l'ensemble de la logistique hôtelière, technique et de la gestion des participants à un prestataire unique",
      "Mobiliser des intervenants experts, modérateurs et formateurs adaptés à votre secteur d'activité",
      'Maîtriser votre budget global grâce à nos accords hôteliers et l’intégration éventuelle du volet formation dans un dossier TFP',
    ],
    programme: [
      'Définition du concept, du programme et sélection des intervenants',
      'Réservation hôtelière, salles équipées, restauration et accueil',
      'Gestion des invitations, badges, supports et couverture événementielle',
      'Coordination sur place le jour J et bilan post-événement',
    ],
    programmeDetaille: [
      {
        dayLabel: 'Phase 1 — Conception du programme et mobilisation des intervenants',
        topics: [
          'Cadrage des objectifs (convention commerciale, séminaire technique, team building managérial, journée réglementaire).',
          'Structuration du programme horaire et sélection des conférenciers, experts métiers ou animateurs.',
        ],
      },
      {
        dayLabel: 'Phase 2 — Logistique hôtelière et technique',
        topics: [
          'Sélection et réservation d’hôtels ou centres de conférences à Tunis, Hammamet ou Sousse.',
          'Aménagement des salles (plénière, sous-commissions), sonorisation, vidéoprojection, pauses-café et déjeuners.',
        ],
      },
      {
        dayLabel: 'Phase 3 — Gestion des participants et coordination Jour J',
        topics: [
          'Édition des convocations, badges nominatifs, pochettes, supports imprimés et attestations.',
          'Accueil sur site, coordination permanente des intervenants et couverture photographique.',
          'Évaluation à chaud des participants et remise du bilan post-événement.',
        ],
      },
    ],
    methodesPedagogiques: [
      'Un chef de projet dédié unique avant, pendant et après votre événement',
      'Réseau vérifié d’hôtels d’affaires et de salles équipées sur le Grand Tunis, Hammamet et Sousse',
      'Possibilité d’intégrer les séquences formatives dans un dossier de financement TFP conforme',
    ],
    evaluationAttestation:
      'Bilan quantitatif et qualitatif post-événement (taux de présence, synthèse des fiches d’évaluation, attestations nominatives pour les participants).',
    faq: [
      {
        question: 'Pour combien de participants organisez-vous des séminaires clé en main ?',
        answer:
          'Nous organisons aussi bien des comités de direction de 12 personnes que des conventions et colloques techniques de 30 à 200+ participants.',
      },
      {
        question: 'Dans quelles villes intervenez-vous pour la logistique hôtelière ?',
        answer:
          'Principalement à Tunis (Les Berges du Lac, centre-ville, Gammarth), Hammamet et Sousse, ainsi que partout en Tunisie selon votre cahier des charges.',
      },
      {
        question: 'Quel est le délai idéal pour réserver un séminaire d’entreprise ?',
        answer:
          'Nous recommandons 3 à 6 semaines à l’avance pour garantir les meilleurs créneaux hôteliers et la disponibilité des intervenants, tout en restant réactifs sur les demandes urgentes.',
      },
    ],
    relatedIds: ['assist-ingenierie-tfp', 'sem-leadership'],
  },
  {
    id: 'assist-ingenierie-tfp',
    title: 'Ingénierie de Formation & Montage de Plan de Formation (TFP)',
    h1: 'Ingénierie de formation et montage de dossiers TFP',
    seoPath: '/services/ingenierie-formation-dossier-tfp',
    seoTitle: 'Ingénierie de formation et dossier TFP | DUO',
    seoDescription:
      'Diagnostic des compétences, élaboration du plan de formation annuel et montage administratif des dossiers TFP pour entreprises tunisiennes.',
    category: 'Assistance & Conseil',
    duration: 'Sur-mesure',
    workloadIso: 'P1M',
    format: 'Accompagnement & Conseil Entreprise',
    nextDate: "Toute l'année • Tunisie",
    locationLabel: 'Sur site entreprise ou à distance (Tunisie)',
    badge: 'Financement TFP',
    publicCible:
      "Directions Générales, Directions RH, responsables formation et directions financières d'entreprises tunisiennes assujetties à la TFP.",
    description:
      'Optimisez votre budget formation grâce à notre assistance complète : diagnostic des compétences, élaboration du plan annuel et montage des dossiers TFP.',
    introSummary:
      "Notre pôle Ingénierie de Formation et dossiers TFP accompagne les entreprises tunisiennes de A à Z pour transformer la Taxe à la Formation Professionnelle en un véritable levier de montée en compétences. De l'audit des besoins par département jusqu'au montage administratif du dossier TFP et au suivi des justificatifs de réalisation, vous sécurisez vos financements sans alourdir votre équipe RH.",
    prerequis:
      'Entreprise établie en Tunisie souhaitant structurer son plan de formation annuel ou mobiliser ses mécanismes de financement TFP.',
    objectifs: [
      'Réaliser un diagnostic précis des écarts de compétences par direction, atelier ou service',
      'Construire un plan de formation annuel cohérent avec les objectifs stratégiques et budgétaires de l’entreprise',
      'Monter des dossiers administratifs conformes (programmes, devis, conventions, fiches de présence) pour la prise en charge TFP',
      'Mesurer l’efficacité des actions réalisées (évaluations à chaud et à froid) et archiver les preuves pour tout contrôle',
    ],
    programme: [
      'Audit et recueil des besoins en formation par département',
      'Élaboration du cahier des charges et sélection des formateurs experts',
      'Montage administratif et suivi des dossiers de financement (TFP)',
      "Évaluation à chaud/à froid et mesure du retour sur investissement",
    ],
    programmeDetaille: [
      {
        dayLabel: 'Étape 1 — Diagnostic des compétences et recueil des besoins',
        topics: [
          'Entretiens avec la direction générale et les responsables opérationnels (production, maintenance, commercial, finance, RH).',
          'Priorisation des actions urgentes vs actions structurantes de montée en compétences.',
        ],
      },
      {
        dayLabel: 'Étape 2 — Ingénierie pédagogique et budgétisation',
        topics: [
          'Rédaction des cahiers des charges détaillés (objectifs, prérequis, contenu jour par jour, modalités d’évaluation).',
          'Arbitrage entre sessions inter-entreprises, intra-entreprise sur site et séminaires dédiés.',
        ],
      },
      {
        dayLabel: 'Étape 3 — Montage administratif des dossiers TFP',
        topics: [
          'Constitution des pièces administratives et pédagogiques requises selon les procédures TFP / CNFCPP en vigueur.',
          'Suivi des conventions, convocations, feuilles d’émargement et attestations de présence.',
        ],
      },
      {
        dayLabel: 'Étape 4 — Évaluation des acquis et bilan annuel',
        topics: [
          'Consolidation des évaluations à chaud et suivi du transfert des compétences sur poste (à froid).',
          'Remise du bilan annuel de formation prêt pour la direction et les instances concernées.',
        ],
      },
    ],
    methodesPedagogiques: [
      'Accompagnement sur mesure assuré par des consultants experts en ingénierie de formation en Tunisie',
      'Outils structurés de recueil des besoins et de suivi budgétaire du plan de formation',
      'Vérification rigoureuse de la complétude documentaire avant dépôt',
    ],
    evaluationAttestation:
      'Livrables remis à chaque jalon : matrice des besoins, plan de formation annuel chiffré, dossiers administratifs complets et bilan de réalisation annuel.',
    faq: [
      {
        question: 'Prenez-vous en charge uniquement le montage du dossier ou aussi l’animation des formations ?',
        answer:
          'Nous pouvons intervenir soit sur l’ensemble du cycle (ingénierie + montage TFP + déploiement des formations par nos experts), soit en appui spécifique sur la structuration du plan et du dossier.',
      },
      {
        question: 'Quels documents principaux faut-il préparer pour un dossier de prise en charge TFP ?',
        answer:
          'Les pièces clés comprennent généralement le programme détaillé, les objectifs pédagogiques, la liste nominative des participants, la convention ou le devis, les feuilles de présence signées et les attestations de fin de formation.',
      },
      {
        question: 'À quel moment de l’année faut-il démarrer l’élaboration du plan de formation ?',
        answer:
          'Idéalement en fin d’exercice pour l’année suivante, mais nous accompagnons également des actions ponctuelles et réajustements tout au long de l’année.',
      },
    ],
    relatedIds: ['assist-seminaire-cle-en-main', 'form-gestion-projet'],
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
      "Oui. Nous accompagnons les entreprises tunisiennes dans l'élaboration de leur plan de formation et le montage administratif des dossiers de prise en charge TFP (avance TFP et droits de tirage), afin d'optimiser leur budget formation.",
  },
  {
    id: 'faq-inter-intra',
    question: 'Quelle est la différence entre le format Inter-entreprise et Intra-entreprise ?',
    answer:
      "En Inter-entreprise (ou séminaire ouvert), vos collaborateurs rejoignent nos sessions planifiées à Tunis, Hammamet ou Sousse. En Intra-entreprise, nos formateurs interviennent exclusivement pour vos équipes, dans vos locaux ou en hôtel, avec un contenu adapté à vos équipements et objectifs.",
  },
  {
    id: 'faq-attestation',
    question: 'Les participants reçoivent-ils une attestation à l’issue de la session ?',
    answer:
      'Oui, chaque participant reçoit une attestation nominative de participation (ou certificat selon le programme) ainsi que les supports techniques et pédagogiques de la session.',
  },
  {
    id: 'faq-duree-tarif',
    question: 'Quelle est la durée habituelle des formations et comment sont établis les tarifs ?',
    answer:
      'Nos formations courtes durent généralement de 2 à 5 jours et nos séminaires de 2 à 3 jours. Les tarifs dépendent du format choisi (inscription individuelle en inter-entreprise ou forfait groupe en intra-entreprise avec ou sans logistique hôtelière) : vous recevez un devis chiffré sous 24h ouvrées.',
  },
  {
    id: 'faq-tfp-etapes-documents',
    question: 'Quelles sont les étapes et les documents nécessaires pour un dossier d’avance TFP ?',
    answer:
      "Le parcours comprend 4 étapes : 1) recueil des besoins et choix des programmes ; 2) établissement des fiches pédagogiques, conventions et devis ; 3) dépôt administratif préalable selon le calendrier réglementaire en vigueur auprès de l'organisme compétent ; 4) réalisation des sessions avec feuilles d'émargement signées, factures et attestations pour le suivi et le bilan.",
  },
  {
    id: 'faq-cle-en-main',
    question: 'Que comprend votre service d’organisation clé en main de séminaires ?',
    answer:
      "Nous prenons en charge l'ensemble du projet : définition du thème et mobilisation d'intervenants experts, réservation hôtelière et salles équipées, pauses-café/déjeuners, gestion des invitations, badges, supports de cours et coordination sur place le jour J.",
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
