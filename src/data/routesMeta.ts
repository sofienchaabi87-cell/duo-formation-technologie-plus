import { ProgramCategory, ProgramItem } from '../types';

export interface RouteSeoMeta {
  title: string;
  description: string;
  keywords: string;
  robots: string;
  ogType?: 'website' | 'article';
  breadcrumbLabel: string;
  canonicalPath: string;
  h1: string;
}

export const SITE_BASE_URL = 'https://www.duoformationtechnologie.com.tn';

export const DEFAULT_ROBOTS =
  'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
export const NOINDEX_ROBOTS = 'noindex, nofollow';

export const APP_ROUTES = {
  home: '/',
  poles: '/poles-conseil',
  methode: '/methode-tfp',
  catalogue: '/catalogue',
  catalogueSeminaires: '/catalogue/seminaires',
  catalogueFormations: '/catalogue/formations-courtes',
  catalogueAssistance: '/catalogue/assistance-conseil',
  programmePrefix: '/programme/',
  agenda: '/agenda',
  galerie: '/galerie',
  faq: '/faq',
  inscription: '/devis-inscription',
  contact: '/contact',
  legal: '/mentions-legales',
  ressources: '/ressources',
  ressourcePrefix: '/ressources/',
  admin: '/admin',
} as const;

export interface ProgramSeoConfig {
  path: string;
  title: string;
  description: string;
  h1: string;
  keywords: string;
}

export const PROGRAM_SEO_META: Record<string, ProgramSeoConfig> = {
  'sem-energie-froid': {
    path: '/seminaires/froid-fluides-faible-prg',
    title: 'Séminaire fluides à faible PRG et froid, Tunis 2027',
    description:
      'Séminaire de 2 jours à Tunis, 18-19 janvier 2027 : nouvelles réglementations, transition vers les fluides à faible PRG et optimisation énergétique du froid.',
    h1: 'Séminaire : réglementation, fluides à faible PRG et efficacité énergétique du froid',
    keywords:
      'séminaire fluides faible PRG Tunisie, réglementation fluides frigorigènes Tunisie, efficacité énergétique froid industriel, Tunis 2027',
  },
  'sem-leadership': {
    path: '/seminaires/leadership-management',
    title: 'Séminaire leadership et management en Tunisie | DUO',
    description:
      'Séminaire executive de 2 jours à Hammamet : posture de leader, management d’équipe, délégation et pilotage de la performance. Éligible TFP.',
    h1: "Séminaire leadership et management d'équipe",
    keywords:
      'séminaire leadership Tunisie, management équipe entreprise, formation manager Hammamet, TFP',
  },
  'sem-iso-hse': {
    path: '/seminaires/iso-qualite-hse',
    title: 'Séminaire ISO, qualité et HSE en Tunisie | DUO',
    description:
      'Séminaire technique de 3 jours : exigences ISO 9001, culture prévention santé-sécurité HSE, évaluation des risques et audits internes en Tunisie.',
    h1: 'Séminaire ISO, qualité, hygiène, sécurité et environnement',
    keywords:
      'formation ISO HSE Tunisie, séminaire ISO 9001 Sousse, santé sécurité au travail Tunisie, audit HSE',
  },
  'form-vente-b2b': {
    path: '/formations/vente-b2b-negociation',
    title: 'Formation vente B2B et négociation, 3 jours, Tunisie',
    description:
      'Formation 100 % pratique de 3 jours : structurer votre approche commerciale, convaincre vos interlocuteurs et conclure des ventes B2B durables. Inter ou intra.',
    h1: 'Formation vente B2B : prospecter, convaincre, conclure',
    keywords:
      'formation vente B2B Tunisie, formation négociation commerciale, techniques de vente inter intra, Tunis',
  },
  'form-maintenance-inverter': {
    path: '/formations/maintenance-climatisation-inverter',
    title: 'Formation maintenance climatisation inverter, Tunisie',
    description:
      'Formation pratique de 4 jours : diagnostic des systèmes de climatisation inverter, variateurs de vitesse, cartes électroniques et maintenance préventive.',
    h1: 'Formation maintenance des systèmes de climatisation inverter',
    keywords:
      'formation maintenance inverter Tunisie, formation climatisation inverter, dépannage carte inverter, maintenance préventive',
  },
  'form-gestion-projet': {
    path: '/formations/gestion-de-projet',
    title: 'Formation gestion de projet en Tunisie | DUO',
    description:
      'Formation opérationnelle de 3 jours en Tunisie : cadrage WBS, planification, gestion des risques, suivi budgétaire et tableaux de bord projet.',
    h1: 'Formation gestion de projet : planifier, piloter, livrer',
    keywords:
      'formation gestion de projet Tunis, pilotage projet tableau de bord, formation chef de projet Tunisie, TFP',
  },
  'form-comm-pro': {
    path: '/formations/communication-professionnelle',
    title: 'Formation communication professionnelle, Tunisie | DUO',
    description:
      'Formation pratique de 2 jours en Tunisie : structurer vos présentations, maîtriser la prise de parole en public et convaincre en réunion. Inter ou intra.',
    h1: 'Formation communication professionnelle en entreprise',
    keywords:
      'formation communication professionnelle Tunisie, prise de parole en public Tunis, communication entreprise TFP',
  },
  'form-power-bi': {
    path: '/formations/power-bi-tunisie',
    title: 'Formation Power BI en Tunisie : reporting & KPI | DUO',
    description:
      'Formation pratique Power BI de 3 jours à Tunis : modélisation de données, DAX, tableaux de bord décisionnels et reporting financier. Inter ou intra, éligible TFP.',
    h1: 'Formation Power BI en Tunisie : analyse et tableaux de bord',
    keywords:
      'formation Power BI Tunisie, Power BI contrôle de gestion Tunis, tableau de bord DAX Tunisie, formation reporting TFP',
  },
  'assist-seminaire-cle-en-main': {
    path: '/services/organisation-seminaire-cle-en-main',
    title: 'Organisation de séminaire clé en main à Tunis | DUO',
    description:
      "Confiez-nous l'organisation complète de vos séminaires et conventions à Tunis : conception, intervenants, réservation hôtelière et coordination jour J.",
    h1: 'Organisation de séminaires et conventions clé en main',
    keywords:
      'organisation séminaire Tunis, séminaire entreprise hôtel Tunisie, convention annuelle entreprise, logistique séminaire',
  },
  'assist-ingenierie-tfp': {
    path: '/services/ingenierie-formation-dossier-tfp',
    title: 'Ingénierie de formation et dossier TFP | DUO',
    description:
      'Diagnostic des compétences, élaboration du plan de formation annuel et montage administratif des dossiers TFP pour entreprises tunisiennes.',
    h1: 'Ingénierie de formation et montage de dossiers TFP',
    keywords:
      'ingénierie de formation Tunisie, montage dossier TFP, plan de formation annuel entreprise, droits de tirage CNFCPP',
  },
};

export const PROGRAM_PATH_TO_ID: Record<string, string> = Object.fromEntries(
  Object.entries(PROGRAM_SEO_META).map(([id, meta]) => [meta.path, id])
);

export const getProgrammeRoute = (programOrId: string | ProgramItem): string => {
  if (typeof programOrId === 'string') {
    return PROGRAM_SEO_META[programOrId]?.path ?? `${APP_ROUTES.programmePrefix}${encodeURIComponent(programOrId)}`;
  }
  return (
    programOrId.seoPath ??
    PROGRAM_SEO_META[programOrId.id]?.path ??
    `${APP_ROUTES.programmePrefix}${encodeURIComponent(programOrId.id)}`
  );
};

export const findProgramByPath = (
  pathname: string,
  programs: ProgramItem[]
): { program?: ProgramItem; isLegacyPath: boolean; isUnknownProgrammeRoute: boolean } => {
  const mappedId = PROGRAM_PATH_TO_ID[pathname];
  if (mappedId) {
    const found = programs.find((p) => p.id === mappedId);
    return { program: found, isLegacyPath: false, isUnknownProgrammeRoute: !found };
  }

  const bySeoPath = programs.find((p) => p.seoPath === pathname);
  if (bySeoPath) {
    return { program: bySeoPath, isLegacyPath: false, isUnknownProgrammeRoute: false };
  }

  if (pathname.startsWith(APP_ROUTES.programmePrefix)) {
    const rawId = decodeURIComponent(pathname.slice(APP_ROUTES.programmePrefix.length));
    const found = programs.find((p) => p.id === rawId);
    return {
      program: found,
      isLegacyPath: Boolean(found && PROGRAM_SEO_META[found.id]),
      isUnknownProgrammeRoute: !found,
    };
  }

  return { program: undefined, isLegacyPath: false, isUnknownProgrammeRoute: false };
};

export const CATALOGUE_SLUG_TO_CATEGORY: Record<string, ProgramCategory> = {
  seminaires: 'Séminaires & Colloques',
  'formations-courtes': 'Formations Courte Durée',
  'assistance-conseil': 'Assistance & Conseil',
};

export const CATEGORY_TO_CATALOGUE_ROUTE: Record<string, string> = {
  Tous: APP_ROUTES.catalogue,
  'Séminaires & Colloques': APP_ROUTES.catalogueSeminaires,
  'Formations Courte Durée': APP_ROUTES.catalogueFormations,
  'Assistance & Conseil': APP_ROUTES.catalogueAssistance,
};

export const LEGACY_HASH_TO_ROUTE: Record<string, string> = {
  '#accueil': APP_ROUTES.home,
  '#services': APP_ROUTES.poles,
  '#poles': APP_ROUTES.poles,
  '#methode': APP_ROUTES.methode,
  '#catalogue': APP_ROUTES.catalogue,
  '#agenda': APP_ROUTES.agenda,
  '#galerie': APP_ROUTES.galerie,
  '#faq': APP_ROUTES.faq,
  '#inscription': APP_ROUTES.inscription,
  '#contact': APP_ROUTES.contact,
  '#mentions-legales': APP_ROUTES.legal,
  '#ressources': APP_ROUTES.ressources,
  '#admin': APP_ROUTES.admin,
};

export const ROUTES_SEO: Record<string, RouteSeoMeta> = {
  [APP_ROUTES.home]: {
    title: 'Formations courtes, séminaires & TFP en Tunisie | DUO',
    description:
      'Organisme de formation en Tunisie : formations courtes de 2 à 5 jours, séminaires clé en main et assistance TFP, en inter ou intra-entreprise. Demandez un devis.',
    keywords:
      'formation professionnelle Tunisie, organisme de formation Tunisie, séminaire Tunisie, formation courte durée, dossier TFP, DUO Formation Technologie Plus',
    robots: DEFAULT_ROBOTS,
    ogType: 'website',
    breadcrumbLabel: 'Accueil',
    canonicalPath: '/',
    h1: 'Formations professionnelles, séminaires et assistance TFP en Tunisie',
  },
  [APP_ROUTES.poles]: {
    title: 'Séminaires, formation et conseil TFP en Tunisie | DUO',
    description:
      'Découvrez nos 3 pôles en Tunisie : organisation clé en main de séminaires, formations courtes (2 à 5 jours) inter/intra-entreprise et ingénierie de dossiers TFP.',
    keywords:
      'organisation séminaires Tunisie, formation inter entreprise, formation intra entreprise, conseil RH TFP Tunisie, colloques professionnels',
    robots: DEFAULT_ROBOTS,
    ogType: 'website',
    breadcrumbLabel: 'Pôles & Conseil',
    canonicalPath: '/poles-conseil',
    h1: 'Trois pôles pour développer les compétences de vos équipes',
  },
  [APP_ROUTES.methode]: {
    title: 'Avance TFP : financer vos formations en Tunisie | DUO',
    description:
      "Optimisez votre avance TFP : diagnostic des besoins, ingénierie de formation, montage du dossier et suivi jusqu'aux attestations. Accompagnement complet à Tunis.",
    keywords:
      'avance TFP, financement formation TFP, droits de tirage CNFCPP, dossier TFP entreprise, ingénierie pédagogique Tunisie',
    robots: DEFAULT_ROBOTS,
    ogType: 'website',
    breadcrumbLabel: 'Méthode & TFP',
    canonicalPath: '/methode-tfp',
    h1: 'Financer vos formations avec la TFP en 4 étapes',
  },
  [APP_ROUTES.catalogue]: {
    title: 'Catalogue formations professionnelles Tunisie 2027 | DUO',
    description:
      'Découvrez nos formations et séminaires 2027 : vente B2B, gestion de projet, ISO HSE, leadership, froid et énergie. Sessions inter et intra-entreprise en Tunisie.',
    keywords:
      'catalogue formation Tunisie 2027, séminaire froid fluides PRG, formation vente B2B, maintenance inverter, Power BI Tunisie, ISO HSE',
    robots: DEFAULT_ROBOTS,
    ogType: 'website',
    breadcrumbLabel: 'Catalogue',
    canonicalPath: '/catalogue',
    h1: 'Catalogue des formations et séminaires 2027',
  },
  [APP_ROUTES.catalogueSeminaires]: {
    title: 'Séminaires professionnels en Tunisie : programme 2027',
    description:
      'Séminaires professionnels à Tunis : énergie et froid, leadership, ISO et HSE. Intervenants experts, logistique hôtelière et attestations de participation.',
    keywords:
      'séminaires professionnels Tunis 2027, séminaire froid fluides faible PRG, séminaire leadership, séminaire ISO HSE',
    robots: DEFAULT_ROBOTS,
    ogType: 'website',
    breadcrumbLabel: 'Séminaires & Colloques',
    canonicalPath: '/catalogue/seminaires',
    h1: 'Séminaires professionnels à Tunis',
  },
  [APP_ROUTES.catalogueFormations]: {
    title: 'Formations courtes inter et intra-entreprise en Tunisie',
    description:
      'Formations pratiques de 2 à 5 jours pour vos équipes : vente, communication, gestion de projet, maintenance. En inter ou dans vos locaux, partout en Tunisie.',
    keywords:
      'formation courte Tunisie, formation intra-entreprise Tunisie, formation inter-entreprise Tunis, vente B2B, maintenance inverter, Power BI',
    robots: DEFAULT_ROBOTS,
    ogType: 'website',
    breadcrumbLabel: 'Formations Courte Durée',
    canonicalPath: '/catalogue/formations-courtes',
    h1: 'Formations courtes de 2 à 5 jours, inter et intra-entreprise',
  },
  [APP_ROUTES.catalogueAssistance]: {
    title: 'Ingénierie de formation et conseil RH en Tunisie | DUO',
    description:
      'Diagnostic des compétences, plan de formation, ingénierie pédagogique et dossiers TFP. Un accompagnement de A à Z pour les entreprises tunisiennes.',
    keywords:
      'ingénierie de formation Tunisie, conseil RH TFP, montage dossier TFP, organisation séminaire clé en main Tunis',
    robots: DEFAULT_ROBOTS,
    ogType: 'website',
    breadcrumbLabel: 'Assistance & Conseil',
    canonicalPath: '/catalogue/assistance-conseil',
    h1: 'Assistance, ingénierie de formation et conseil',
  },
  [APP_ROUTES.agenda]: {
    title: 'Agenda des formations et séminaires 2027 à Tunis | DUO',
    description:
      'Consultez les prochaines sessions à Tunis : dates, durées et formats des formations et séminaires 2027. Réservez votre place ou demandez une session intra.',
    keywords:
      'agenda séminaires Tunis 2027, calendrier formations Tunisie, prochaines sessions formation Tunis Hammamet Sousse',
    robots: DEFAULT_ROBOTS,
    ogType: 'website',
    breadcrumbLabel: 'Agenda',
    canonicalPath: '/agenda',
    h1: 'Prochaines sessions de formation et séminaires',
  },
  [APP_ROUTES.galerie]: {
    title: 'Nos séminaires et formations en images | DUO Formation',
    description:
      'Découvrez en images nos sessions de formation Power BI, ateliers pratiques, séminaires professionnels et remises d’attestations organisés en Tunisie.',
    keywords:
      'photos séminaires Tunisie, formation Power BI Tunis photos, ateliers pratiques DUO Formation',
    robots: DEFAULT_ROBOTS,
    ogType: 'website',
    breadcrumbLabel: 'Galerie',
    canonicalPath: '/galerie',
    h1: 'Nos sessions en images',
  },
  [APP_ROUTES.faq]: {
    title: 'FAQ formation professionnelle et financement TFP | DUO',
    description:
      "Durée, tarifs, attestations, formation intra-entreprise, avance TFP : toutes les réponses à vos questions avant d'inscrire vos collaborateurs.",
    keywords:
      'FAQ financement TFP, différence inter intra entreprise, attestation formation Tunisie, avance TFP documents',
    robots: DEFAULT_ROBOTS,
    ogType: 'website',
    breadcrumbLabel: 'FAQ',
    canonicalPath: '/faq',
    h1: 'Questions fréquentes : formation, inscription et TFP',
  },
  [APP_ROUTES.inscription]: {
    title: 'Demande de devis ou inscription formation | DUO',
    description:
      'Demandez un devis pour une formation, un séminaire ou une assistance TFP, ou inscrivez vos collaborateurs. Réponse rapide et programme adapté à votre besoin.',
    keywords:
      'devis formation Tunisie, inscription séminaire Tunis, demande devis intra-entreprise, dossier TFP',
    robots: DEFAULT_ROBOTS,
    ogType: 'website',
    breadcrumbLabel: 'Devis & Inscription',
    canonicalPath: '/devis-inscription',
    h1: 'Demander un devis ou inscrire un collaborateur',
  },
  [APP_ROUTES.contact]: {
    title: 'Contact DUO Formation & Technologie Plus, Tunis',
    description:
      'Contactez DUO Formation & Technologie Plus à Tunis : téléphone, email, adresse et formulaire. Formation, séminaires et accompagnement TFP pour entreprises.',
    keywords:
      'contact DUO Formation Tunis, adresse Ariana formation professionnelle, téléphone WhatsApp DUO Formation',
    robots: DEFAULT_ROBOTS,
    ogType: 'website',
    breadcrumbLabel: 'Contact',
    canonicalPath: '/contact',
    h1: 'Contactez DUO Formation & Technologie Plus',
  },
  [APP_ROUTES.legal]: {
    title: 'Mentions légales | DUO Formation & Technologie Plus',
    description:
      'Informations légales, éditeur du site et politique de protection des données personnelles de DUO Formation & Technologie Plus en Tunisie.',
    keywords: 'mentions légales, confidentialité données personnelles, DUO Formation Technologie Plus',
    robots: DEFAULT_ROBOTS,
    ogType: 'website',
    breadcrumbLabel: 'Mentions légales',
    canonicalPath: '/mentions-legales',
    h1: 'Mentions légales',
  },
  [APP_ROUTES.ressources]: {
    title: 'Ressources & guides formation TFP en Tunisie | DUO',
    description:
      'Guides pratiques pour DRH, managers et techniciens en Tunisie : avance TFP, fluides faible PRG, formation intra-entreprise, séminaires et maintenance inverter.',
    keywords:
      'ressources formation Tunisie, guide avance TFP 2027, fluides faible PRG, plan de formation annuel RH, organisation séminaire Tunis',
    robots: DEFAULT_ROBOTS,
    ogType: 'website',
    breadcrumbLabel: 'Ressources',
    canonicalPath: '/ressources',
    h1: 'Ressources et guides pratiques pour les entreprises',
  },
  [APP_ROUTES.admin]: {
    title: 'Espace Administration — DUO Formation & Technologie Plus',
    description:
      'Interface de gestion des inscriptions, demandes de devis, messages, catalogue des formations et galerie photos.',
    keywords: 'administration DUO Formation',
    robots: NOINDEX_ROBOTS,
    ogType: 'website',
    breadcrumbLabel: 'Administration',
    canonicalPath: '/admin',
    h1: 'Espace Administration',
  },
};

export const NOT_FOUND_SEO: RouteSeoMeta = {
  title: 'Page introuvable (404) | DUO Formation & Technologie Plus',
  description:
    "La page demandée n'existe pas ou a été déplacée. Retournez à l'accueil ou explorez notre catalogue de séminaires et formations.",
  keywords: 'DUO Formation Technologie Plus',
  robots: NOINDEX_ROBOTS,
  ogType: 'website',
  breadcrumbLabel: 'Page introuvable',
  canonicalPath: '/404',
  h1: 'Page introuvable',
};

export interface NavDropdownItem {
  to: string;
  label: string;
  description?: string;
}

export interface NavItemConfig {
  id: string;
  label: string;
  to: string;
  matchPrefixes?: string[];
  children?: NavDropdownItem[];
}

export const MAIN_NAV_ITEMS: NavItemConfig[] = [
  {
    id: 'accueil',
    label: 'Accueil',
    to: APP_ROUTES.home,
  },
  {
    id: 'expertise',
    label: 'Expertise',
    to: APP_ROUTES.poles,
    matchPrefixes: [APP_ROUTES.poles, APP_ROUTES.methode, APP_ROUTES.faq, APP_ROUTES.ressources],
    children: [
      {
        to: APP_ROUTES.poles,
        label: 'Pôles & Conseil',
        description: 'Séminaires, formations courtes & accompagnement entreprise',
      },
      {
        to: APP_ROUTES.methode,
        label: 'Méthode & TFP',
        description: 'Démarche en 4 étapes, dossiers TFP & Orientateur Express',
      },
      {
        to: APP_ROUTES.ressources,
        label: 'Ressources & Guides',
        description: 'Articles pratiques : avance TFP, fluides PRG, plan de formation',
      },
      {
        to: APP_ROUTES.faq,
        label: 'Questions Fréquentes',
        description: 'Réponses sur le financement TFP, formats et attestations',
      },
    ],
  },
  {
    id: 'catalogue',
    label: 'Catalogue',
    to: APP_ROUTES.catalogue,
    matchPrefixes: [APP_ROUTES.catalogue, '/seminaires', '/formations', '/services', '/programme'],
    children: [
      {
        to: APP_ROUTES.catalogue,
        label: 'Tous les programmes',
        description: "L'ensemble de notre offre séminaires, formations & conseil",
      },
      {
        to: APP_ROUTES.catalogueSeminaires,
        label: 'Séminaires & Colloques',
        description: 'Événements techniques, leadership & normes ISO/HSE',
      },
      {
        to: APP_ROUTES.catalogueFormations,
        label: 'Formations Courte Durée',
        description: 'Sessions intensives de 2 à 5 jours en inter ou intra',
      },
      {
        to: APP_ROUTES.catalogueAssistance,
        label: 'Assistance & Conseil TFP',
        description: 'Plan de formation, dossiers TFP et événements clé en main',
      },
    ],
  },
  {
    id: 'agenda',
    label: 'Agenda',
    to: APP_ROUTES.agenda,
  },
  {
    id: 'galerie',
    label: 'Galerie',
    to: APP_ROUTES.galerie,
  },
  {
    id: 'contact',
    label: 'Contact',
    to: APP_ROUTES.contact,
  },
];
