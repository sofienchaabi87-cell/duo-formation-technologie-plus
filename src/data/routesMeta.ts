import { ProgramCategory } from '../types';

export interface RouteSeoMeta {
  title: string;
  description: string;
  keywords: string;
  robots: string;
  ogType?: 'website' | 'article';
  breadcrumbLabel: string;
  canonicalPath: string;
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
  admin: '/admin',
} as const;

export const getProgrammeRoute = (id: string): string =>
  `${APP_ROUTES.programmePrefix}${encodeURIComponent(id)}`;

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
  '#admin': APP_ROUTES.admin,
};

export const ROUTES_SEO: Record<string, RouteSeoMeta> = {
  [APP_ROUTES.home]: {
    title: 'DUO Formation & Technologie Plus — Séminaires, Formations Courtes & Assistance TFP en Tunisie',
    description:
      'Organisme tunisien spécialisé dans les séminaires et colloques professionnels, formations de courte durée (2 à 5 jours) inter et intra-entreprise, ingénierie de formation et montage de dossiers TFP.',
    keywords:
      'formation tunisie, séminaire tunisie, formation courte durée tunisie, dossier TFP, ingénierie de formation, DUO Formation Technologie Plus',
    robots: DEFAULT_ROBOTS,
    ogType: 'website',
    breadcrumbLabel: 'Accueil',
    canonicalPath: '/',
  },
  [APP_ROUTES.poles]: {
    title: "Pôles d'Activité & Conseil Entreprises — DUO Formation & Technologie Plus",
    description:
      "Découvrez nos 3 pôles d'expertise en Tunisie : organisation clé en main de séminaires et colloques, formations courtes opérationnelles (2 à 5 jours) et ingénierie de formation / dossiers TFP.",
    keywords:
      'organisation séminaires tunisie, formation inter entreprise, formation intra entreprise, conseil RH TFP tunisie, colloques professionnels',
    robots: DEFAULT_ROBOTS,
    ogType: 'website',
    breadcrumbLabel: 'Pôles & Conseil',
    canonicalPath: '/poles-conseil',
  },
  [APP_ROUTES.methode]: {
    title: 'Méthodologie, Financement TFP & Orientateur Express — DUO Formation',
    description:
      "De l'audit des besoins au montage des dossiers TFP et à l'évaluation des acquis : découvrez notre méthodologie en 4 étapes et trouvez votre programme avec l'Orientateur Express.",
    keywords:
      'financement TFP tunisie, plan de formation entreprise, audit compétences, ingénierie pédagogique, orientateur formation',
    robots: DEFAULT_ROBOTS,
    ogType: 'website',
    breadcrumbLabel: 'Méthode & TFP',
    canonicalPath: '/methode-tfp',
  },
  [APP_ROUTES.catalogue]: {
    title: 'Catalogue des Séminaires & Formations — DUO Formation & Technologie Plus',
    description:
      'Consultez notre catalogue complet en Tunisie : séminaires techniques et executive, formations courtes pratiques (2 à 5 jours) et missions de conseil & ingénierie TFP.',
    keywords:
      'catalogue formation tunisie, séminaire froid industriel, leadership tunisie, ISO 9001 HSE, vente B2B, maintenance inverter',
    robots: DEFAULT_ROBOTS,
    ogType: 'website',
    breadcrumbLabel: 'Catalogue',
    canonicalPath: '/catalogue',
  },
  [APP_ROUTES.catalogueSeminaires]: {
    title: 'Séminaires & Colloques Professionnels en Tunisie — Catalogue DUO Formation',
    description:
      'Séminaires techniques, énergie et froid industriel, leadership executive, ISO 9001 et HSE organisés en Tunisie avec logistique hôtelière et attestations incluses.',
    keywords:
      'séminaire tunis hammamet sousse, efficacité énergétique froid industriel, séminaire leadership, séminaire ISO 9001 HSE',
    robots: DEFAULT_ROBOTS,
    ogType: 'website',
    breadcrumbLabel: 'Séminaires & Colloques',
    canonicalPath: '/catalogue/seminaires',
  },
  [APP_ROUTES.catalogueFormations]: {
    title: 'Formations Courte Durée (2 à 5 jours) Inter & Intra — Catalogue DUO Formation',
    description:
      'Sessions intensives de 2 à 5 jours en Tunisie : vente B2B, maintenance industrielle Inverter, gestion de projet et communication professionnelle.',
    keywords:
      'formation courte durée tunisie, formation vente B2B, maintenance inverter, gestion de projet, prise de parole en public',
    robots: DEFAULT_ROBOTS,
    ogType: 'website',
    breadcrumbLabel: 'Formations Courte Durée',
    canonicalPath: '/catalogue/formations-courtes',
  },
  [APP_ROUTES.catalogueAssistance]: {
    title: 'Assistance Entreprises, Plan de Formation & Dossiers TFP — DUO Formation',
    description:
      "Ingénierie de formation, audit des compétences, montage de dossiers de financement TFP et organisation clé en main de journées d'études en Tunisie.",
    keywords:
      'montage dossier TFP tunisie, plan de formation annuel, organisation séminaire clé en main, conseil formation entreprise',
    robots: DEFAULT_ROBOTS,
    ogType: 'website',
    breadcrumbLabel: 'Assistance & Conseil',
    canonicalPath: '/catalogue/assistance-conseil',
  },
  [APP_ROUTES.agenda]: {
    title: 'Agenda des Prochains Séminaires en Tunisie — DUO Formation & Technologie Plus',
    description:
      'Consultez le calendrier des prochains séminaires et colloques professionnels à Tunis, Hammamet et Sousse et réservez vos places en ligne.',
    keywords:
      'agenda séminaires tunisie, calendrier formations tunis hammamet sousse, inscription séminaire professionnel',
    robots: DEFAULT_ROBOTS,
    ogType: 'website',
    breadcrumbLabel: 'Agenda',
    canonicalPath: '/agenda',
  },
  [APP_ROUTES.galerie]: {
    title: 'Galerie Photos : Séminaires, Ateliers & Événements — DUO Formation',
    description:
      'Explorez en images les temps forts de nos séminaires professionnels, ateliers pratiques, conférences et remises d’attestations en Tunisie.',
    keywords:
      'photos séminaires tunisie, ateliers formation professionnelle, événements DUO Formation',
    robots: DEFAULT_ROBOTS,
    ogType: 'website',
    breadcrumbLabel: 'Galerie',
    canonicalPath: '/galerie',
  },
  [APP_ROUTES.faq]: {
    title: 'Questions Fréquentes (FAQ) : TFP, Inter/Intra & Logistique — DUO Formation',
    description:
      "Toutes les réponses sur l'éligibilité au financement TFP en Tunisie, les formats inter et intra-entreprise, les attestations et les délais de devis.",
    keywords:
      'FAQ financement TFP, différence inter intra entreprise, attestation formation tunisie, délai devis formation',
    robots: DEFAULT_ROBOTS,
    ogType: 'website',
    breadcrumbLabel: 'FAQ',
    canonicalPath: '/faq',
  },
  [APP_ROUTES.inscription]: {
    title: 'Inscription & Demande de Devis Sur-Mesure — DUO Formation & Technologie Plus',
    description:
      'Entreprise ou particulier : inscrivez-vous à un séminaire ou demandez un devis de formation intra-entreprise / dossier TFP avec numéro de dossier immédiat.',
    keywords:
      'devis formation tunisie, inscription séminaire, demande devis intra entreprise, dossier TFP tunisie',
    robots: DEFAULT_ROBOTS,
    ogType: 'website',
    breadcrumbLabel: 'Devis & Inscription',
    canonicalPath: '/devis-inscription',
  },
  [APP_ROUTES.contact]: {
    title: 'Contact & Assistance — DUO Formation & Technologie Plus Tunisie',
    description:
      'Contactez notre équipe pédagogique et commerciale par téléphone, WhatsApp, email ou formulaire rapide pour vos projets de séminaires et formations.',
    keywords:
      'contact DUO Formation Tunisie, téléphone WhatsApp formation, email organisme formation tunisie',
    robots: DEFAULT_ROBOTS,
    ogType: 'website',
    breadcrumbLabel: 'Contact',
    canonicalPath: '/contact',
  },
  [APP_ROUTES.legal]: {
    title: 'Mentions Légales & Confidentialité — DUO Formation & Technologie Plus',
    description:
      'Informations légales, éditeur du site et politique de protection des données personnelles de DUO Formation - Technologie Plus en Tunisie.',
    keywords: 'mentions légales, confidentialité données personnelles, DUO Formation Technologie Plus',
    robots: DEFAULT_ROBOTS,
    ogType: 'website',
    breadcrumbLabel: 'Mentions légales',
    canonicalPath: '/mentions-legales',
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
  },
};

export const NOT_FOUND_SEO: RouteSeoMeta = {
  title: 'Page introuvable (404) — DUO Formation & Technologie Plus',
  description:
    "La page demandée n'existe pas ou a été déplacée. Retournez à l'accueil ou explorez notre catalogue de séminaires et formations.",
  keywords: 'DUO Formation Technologie Plus',
  robots: NOINDEX_ROBOTS,
  ogType: 'website',
  breadcrumbLabel: 'Page introuvable',
  canonicalPath: '/404',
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
    matchPrefixes: [APP_ROUTES.poles, APP_ROUTES.methode, APP_ROUTES.faq],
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
    matchPrefixes: [APP_ROUTES.catalogue, '/programme'],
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
