-- ============================================================================
-- DUO Formation & Technologie Plus — Données initiales (Catalogue par défaut)
-- Exécuter après database/schema.sql
-- ============================================================================

USE `duo_formation`;

INSERT INTO `programs` (
  `id`, `title`, `category`, `duration`, `format`, `next_date`, `badge`,
  `public_cible`, `description`, `objectifs_json`, `programme_json`, `sort_order`
) VALUES
(
  'sem-energie-froid',
  'Efficacité Énergétique, Froid Industriel & Nouveaux Fluides Frigorigènes',
  'Séminaires & Colloques',
  '2 Jours',
  'Séminaire (Hôtel / Centre de conférences)',
  '18 - 19 Janvier 2027 • Tunis',
  'Séminaire Phare',
  'Ingénieurs thermiciens, responsables maintenance, techniciens frigoristes et bureaux d''études.',
  'Faites le point sur les nouvelles réglementations environnementales, la transition vers les fluides à faible PRG et l''optimisation énergétique des installations frigorifiques.',
  JSON_ARRAY(
    'Maîtriser les enjeux réglementaires des nouveaux fluides frigorigènes',
    'Identifier les leviers d''économie d''énergie sur les centrales frigorifiques',
    'Échanger avec des experts techniques et constructeurs du secteur'
  ),
  JSON_ARRAY(
    'Transition énergétique et réglementation internationale sur les fluides',
    'Performance des installations de froid industriel et commercial',
    'Audit énergétique, récupération de chaleur et maintenance optimisée',
    'Table ronde, études de cas réels et remise des attestations'
  ),
  0
),
(
  'sem-leadership',
  'Leadership, Management d''Équipe & Performance en Entreprise',
  'Séminaires & Colloques',
  '2 Jours',
  'Séminaire Executive (Hôtel)',
  '25 - 26 Janvier 2027 • Hammamet',
  'Executive',
  'Dirigeants, directeurs de départements, chefs de services et managers opérationnels.',
  'Un séminaire immersif pour renforcer votre posture de leader, fédérer vos équipes autour d''objectifs communs et piloter la performance durablement.',
  JSON_ARRAY(
    'Adapter son style de management aux profils et situations d''équipe',
    'Développer la motivation, la délégation et l''intelligence collective',
    'Gérer efficacement les tensions et accompagner le changement'
  ),
  JSON_ARRAY(
    'Les fondamentaux du leadership moderne et agile',
    'Communication managériale, feedback constructif et délégation',
    'Pilotage par objectifs et indicateurs de performance (KPI)',
    'Ateliers de mise en situation et plan d''action individuel'
  ),
  1
),
(
  'sem-iso-hse',
  'Normes Qualité ISO 9001 & Santé-Sécurité au Travail (HSE)',
  'Séminaires & Colloques',
  '3 Jours',
  'Séminaire Technique & Réglementaire',
  '08 - 10 Février 2027 • Sousse',
  'Qualité & HSE',
  'Responsables Qualité, animateurs HSE, responsables production et chefs d''établissements.',
  'Intégrez les exigences de la norme ISO 9001 et déployez une culture prévention HSE performante pour sécuriser vos opérations et vos collaborateurs.',
  JSON_ARRAY(
    'Comprendre les exigences clés de l''ISO 9001 et de la prévention HSE',
    'Évaluer les risques professionnels et bâtir un plan d’action',
    'Préparer efficacement les audits internes et de certification'
  ),
  JSON_ARRAY(
    'Approche processus, gestion des risques et amélioration continue (ISO 9001)',
    'Identification des dangers et évaluation des risques professionnels (HSE)',
    'Gestion des incidents, plans d''urgence et conformité réglementaire',
    'Simulation d''audit et retours d''expérience industriels'
  ),
  2
),
(
  'form-vente-b2b',
  'Techniques de Vente B2B, Négociation & Relation Client',
  'Formations Courte Durée',
  '3 Jours',
  'Inter-entreprise ou Intra-entreprise',
  'Sessions Mensuelles',
  'Très Demandé',
  'Commerciaux B2B, chargés d''affaires, responsables grands comptes et conseillers clients.',
  'Une formation intensive 100% pratique pour structurer votre approche commerciale, convaincre vos interlocuteurs et conclure des ventes durables.',
  JSON_ARRAY(
    'Structurer un entretien de vente B2B à forte valeur ajoutée',
    'Maîtriser les techniques de négociation et le traitement des objections',
    'Fidéliser et développer son portefeuille clients'
  ),
  JSON_ARRAY(
    'Préparation commerciale, prospection ciblée et découverte des besoins',
    'Argumentation orientée valeur et présentation de l''offre',
    'Négociation gagnant-gagnant, défense des marges et closing',
    'Jeux de rôles filmés et débriefing personnalisé'
  ),
  3
),
(
  'form-maintenance-inverter',
  'Maintenance Industrielle Préventive & Technologie Inverter',
  'Formations Courte Durée',
  '4 Jours',
  'Inter-entreprise ou Intra-entreprise',
  'Sessions Mensuelles',
  '100% Pratique',
  'Techniciens de maintenance, électromécaniciens, chefs d''équipes techniques et installateurs.',
  'Perfectionnez vos compétences techniques sur le diagnostic des systèmes à variation de vitesse (Inverter) et la mise en place d''une maintenance préventive fiable.',
  JSON_ARRAY(
    'Comprendre l''architecture et le fonctionnement des systèmes Inverter',
    'Diagnostiquer rapidement les pannes électriques et électroniques',
    'Planifier et optimiser les opérations de maintenance préventive'
  ),
  JSON_ARRAY(
    'Principes de la maintenance préventive, corrective et conditionnelle',
    'Fonctionnement des cartes Inverter, variateurs et capteurs',
    'Méthodologie de diagnostic, mesures et lecture de schémas',
    'Ateliers pratiques sur équipements et sécurité d''intervention'
  ),
  4
),
(
  'form-gestion-projet',
  'Gestion de Projet Opérationnelle & Tableaux de Bord',
  'Formations Courte Durée',
  '3 Jours',
  'Inter-entreprise ou Intra-entreprise',
  'Sessions Mensuelles',
  'Opérationnel',
  'Chefs de projet, coordinateurs, ingénieurs et cadres amenés à piloter des projets transverses.',
  'Acquérez une méthodologie claire pour cadrer, planifier, budgétiser et suivre vos projets avec des tableaux de bord décisionnels efficaces.',
  JSON_ARRAY(
    'Définir le périmètre, les livrables et le planning réaliste d''un projet',
    'Anticiper les risques et maîtriser les délais et budgets',
    'Concevoir des tableaux de bord de suivi clairs pour la direction'
  ),
  JSON_ARRAY(
    'Cadrage du projet, cahier des charges et structuration (WBS)',
    'Planification, chemin critique et allocation des ressources',
    'Gestion des risques, conduite des réunions et reporting',
    'Construction d''un tableau de bord de pilotage opérationnel'
  ),
  5
),
(
  'form-comm-pro',
  'Communication Professionnelle & Prise de Parole en Public',
  'Formations Courte Durée',
  '2 Jours',
  'Inter-entreprise ou Intra-entreprise',
  'Sessions Mensuelles',
  'Impact Immédiat',
  'Cadres, managers, formateurs internes, commerciaux et tout collaborateur prenant la parole.',
  'Gagnez en aisance, structurez vos messages clés et captez l''attention de votre auditoire lors de vos réunions, présentations et conférences.',
  JSON_ARRAY(
    'Gérer son trac et renforcer sa présence vocale et corporelle',
    'Construire des présentations claires, synthétiques et persuasives',
    'Répondre avec assurance aux questions difficiles'
  ),
  JSON_ARRAY(
    'Préparation du discours et structuration des idées fortes',
    'Communication non verbale : posture, regard, gestuelle et voix',
    'Gestion du stress et interaction dynamique avec le public',
    'Mises en situation pratiques avec retours constructifs'
  ),
  6
),
(
  'assist-seminaire-cle-en-main',
  'Organisation Clé en Main de Séminaires & Journées d''Études Entreprise',
  'Assistance & Conseil',
  'Sur-mesure',
  'Prestation Complète (Hôtel / Site)',
  'À la demande',
  'Clé en Main',
  'Entreprises, fédérations professionnelles, institutions publiques et associations.',
  'Confiez-nous l''organisation intégrale de vos séminaires, conventions annuelles et journées d''études : conception, logistique hôtelière, intervenants et coordination.',
  JSON_ARRAY(
    'Garantir un événement professionnel fluide et à haute valeur ajoutée',
    'Déléguer l''ensemble de la logistique et de la gestion des participants',
    'Bénéficier de notre réseau d''experts, d''hôtels et de prestataires'
  ),
  JSON_ARRAY(
    'Définition du concept, du programme et sélection des intervenants',
    'Réservation hôtelière, salles équipées, restauration et accueil',
    'Gestion des invitations, badges, supports et couverture événementielle',
    'Coordination sur place le jour J et bilan post-événement'
  ),
  7
),
(
  'assist-ingenierie-tfp',
  'Ingénierie de Formation & Montage de Plan de Formation (TFP)',
  'Assistance & Conseil',
  'Sur-mesure',
  'Accompagnement & Conseil Entreprise',
  'Toute l''année',
  'Financement TFP',
  'Directions Générales, Directions RH et responsables formation d''entreprises tunisiennes.',
  'Optimisez votre budget formation grâce à notre assistance complète : diagnostic des compétences, élaboration du plan annuel et montage des dossiers TFP.',
  JSON_ARRAY(
    'Identifier avec précision les besoins en compétences de vos équipes',
    'Structurer un plan de formation aligné avec la stratégie de l''entreprise',
    'Optimiser la prise en charge financière via les mécanismes TFP'
  ),
  JSON_ARRAY(
    'Audit et recueil des besoins en formation par département',
    'Élaboration du cahier des charges et sélection des formateurs experts',
    'Montage administratif et suivi des dossiers de financement (TFP)',
    'Évaluation à chaud/à froid et mesure du retour sur investissement'
  ),
  8
)
ON DUPLICATE KEY UPDATE
  `title` = VALUES(`title`),
  `category` = VALUES(`category`),
  `duration` = VALUES(`duration`),
  `format` = VALUES(`format`),
  `next_date` = VALUES(`next_date`),
  `badge` = VALUES(`badge`),
  `public_cible` = VALUES(`public_cible`),
  `description` = VALUES(`description`),
  `objectifs_json` = VALUES(`objectifs_json`),
  `programme_json` = VALUES(`programme_json`),
  `sort_order` = VALUES(`sort_order`);

-- ----------------------------------------------------------------------------
-- Galerie Photos initiale (Activités issues de la page Facebook officielle)
-- ----------------------------------------------------------------------------
INSERT INTO `gallery_photos` (
  `id`, `title`, `caption`, `category`, `date_label`, `image_url`, `created_at_ms`
) VALUES
(
  1,
  'Formation Power BI — Session en Présentiel',
  'Retour en images sur notre formation pratique Power BI : maîtrise de l''analyse et de la visualisation des données en entreprise.',
  'Formations',
  'Avril 2026 • Tunis',
  '/images/gallery/power-bi-1.jpg',
  1775318400000
),
(
  2,
  'Photo de Groupe — Participants Formation Power BI',
  'Échanges et convivialité avec nos participants autour du roll-up DUO Formation & Technologie Plus à l’issue de la session.',
  'Événements',
  'Avril 2026 • Tunis',
  '/images/gallery/power-bi-5.jpg',
  1775314800000
),
(
  3,
  'Atelier Pratique Power BI sur Postes de Travail',
  'Mise en application directe sur ordinateurs portables et études de cas réels encadrées par notre formateur expert.',
  'Ateliers',
  'Avril 2026 • Tunis',
  '/images/gallery/power-bi-2.jpg',
  1775311200000
),
(
  4,
  'Présentation & Échanges Interactifs — Power BI',
  'Animation participative et résolution de problématiques métiers autour des tableaux de bord décisionnels.',
  'Ateliers',
  'Avril 2026 • Tunis',
  '/images/gallery/power-bi-3.jpg',
  1775307600000
),
(
  5,
  'Séance de Travail Collaboratif — Power BI',
  'Accompagnement personnalisé des participants lors de la construction des modèles de données.',
  'Formations',
  'Avril 2026 • Tunis',
  '/images/gallery/power-bi-4.jpg',
  1775304000000
),
(
  6,
  'Formation SEA & Paid Media Performance',
  'Approche 100% ROI & Data Driven sur Meta Ads, Google Ads et LinkedIn Ads (éligible au financement TFP).',
  'Formations',
  '9 - 10 Mai 2026 • Ariana',
  '/images/gallery/publicite-digitale.jpg',
  1776074400000
),
(
  7,
  'L''Intelligence Artificielle au Service de la Fonction RH',
  'Un levier stratégique de performance pour moderniser les processus RH (éligible au financement TFP).',
  'Séminaires',
  '1 - 3 Mai 2026 • Ariana',
  '/images/gallery/ia-rh.jpg',
  1775988000000
),
(
  8,
  'Gestion & Rationalisation du Parc Automobile',
  'Méthodes pratiques pour maîtriser les coûts et optimiser la performance opérationnelle du parc automobile (éligible TFP).',
  'Formations',
  '29 - 30 Avril 2026 • Tunis',
  '/images/gallery/parc-automobile.jpg',
  1775901600000
),
(
  9,
  'Techniques Avancées d''Analyse & Exploitation des Données',
  'Tableaux de bord décisionnels et pilotage par la data à l’Hôtel Radisson Blu – Mohamed V, Tunis.',
  'Séminaires',
  '22 - 24 Avril 2026 • Tunis',
  '/images/gallery/analyse-data.jpg',
  1775469600000
),
(
  10,
  'Devenir Agent Immobilier en Tunisie',
  'Formation 100% pratique sur le volet légal et opérationnel du secteur immobilier, animée par Mme Soumaya Trad.',
  'Formations',
  '2 - 4 Mai 2026 • Ariana',
  '/images/gallery/agent-immobilier.jpg',
  1775383200000
),
(
  11,
  'Formation Business Plan — Pilotage de la Performance Financière',
  'Structuration d’un Business Plan solide et stratégie financière mesurable à l’Hôtel Radisson Blu Tunis (éligible TFP).',
  'Séminaires',
  '22 - 24 Avril 2026 • Tunis',
  '/images/gallery/business-plan.jpg',
  1775210400000
),
(
  12,
  'Gestion des Engagements & Risques Professionnels (HSE)',
  'Maîtrise des dossiers accidents du travail et maladies professionnelles à l’Hôtel Radisson Blu Tunis (éligible TFP).',
  'Séminaires',
  '14 - 15 Avril 2026 • Tunis',
  '/images/gallery/risques-professionnels.jpg',
  1774605600000
)
ON DUPLICATE KEY UPDATE
  `title` = VALUES(`title`),
  `caption` = VALUES(`caption`),
  `category` = VALUES(`category`),
  `date_label` = VALUES(`date_label`),
  `image_url` = VALUES(`image_url`);
