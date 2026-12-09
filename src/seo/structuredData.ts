import { FAQ_DATA, SITE_CONTACT } from '../data/catalogue';
import {
  APP_ROUTES,
  CATEGORY_TO_CATALOGUE_ROUTE,
  ROUTES_SEO,
  SITE_BASE_URL,
  getProgrammeRoute,
} from '../data/routesMeta';
import { ProgramItem } from '../types';

const ORG_ID = `${SITE_BASE_URL}/#organization`;
const WEBSITE_ID = `${SITE_BASE_URL}/#website`;

const buildOrganizationNode = () => ({
  '@type': 'EducationalOrganization',
  '@id': ORG_ID,
  name: 'DUO Formation & Technologie Plus',
  url: SITE_BASE_URL,
  email: SITE_CONTACT.email,
  telephone: ['+21654392445', '+21696336663', '+21692926663'],
  address: {
    '@type': 'PostalAddress',
    streetAddress: '86, Avenue Habib Bourguiba',
    addressLocality: 'Ariana',
    postalCode: '2080',
    addressCountry: 'TN',
  },
  areaServed: {
    '@type': 'Country',
    name: 'Tunisie',
  },
  sameAs: [SITE_CONTACT.instagramUrl, SITE_CONTACT.facebookUrl],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: '+21654392445',
      contactType: 'customer service',
      areaServed: 'TN',
      availableLanguage: ['fr', 'ar'],
    },
  ],
});

const buildWebsiteNode = () => ({
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: SITE_BASE_URL,
  name: 'DUO Formation & Technologie Plus',
  inLanguage: 'fr-TN',
  publisher: { '@id': ORG_ID },
});

const buildBreadcrumbList = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, idx) => ({
    '@type': 'ListItem',
    position: idx + 1,
    name: item.name,
    item: `${SITE_BASE_URL}${item.path === '/' ? '/' : item.path}`,
  })),
});

const buildCourseOrEventNode = (prog: ProgramItem) => {
  const url = `${SITE_BASE_URL}${getProgrammeRoute(prog.id)}`;
  if (prog.category === 'Séminaires & Colloques') {
    return {
      '@type': 'EducationEvent',
      name: prog.title,
      description: prog.description,
      url,
      ...(prog.startDateIso ? { startDate: prog.startDateIso } : {}),
      ...(prog.endDateIso ? { endDate: prog.endDateIso } : {}),
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      eventStatus: 'https://schema.org/EventScheduled',
      location: {
        '@type': 'Place',
        name: prog.locationLabel || 'Tunisie',
        address: {
          '@type': 'PostalAddress',
          addressCountry: 'TN',
        },
      },
      organizer: { '@id': ORG_ID },
    };
  }
  return {
    '@type': 'Course',
    name: prog.title,
    description: prog.description,
    url,
    provider: { '@id': ORG_ID },
    audience: {
      '@type': 'EducationalAudience',
      educationalRole: prog.publicCible,
    },
    timeRequired: prog.duration,
  };
};

export const buildStructuredDataGraph = (
  pathname: string,
  programs: ProgramItem[],
  activeProgram?: ProgramItem
): Record<string, unknown> | null => {
  if (pathname === APP_ROUTES.admin) {
    return null;
  }

  const graph: Record<string, unknown>[] = [buildOrganizationNode(), buildWebsiteNode()];

  if (activeProgram) {
    const categoryRoute = CATEGORY_TO_CATALOGUE_ROUTE[activeProgram.category] ?? APP_ROUTES.catalogue;
    graph.push(
      buildBreadcrumbList([
        { name: 'Accueil', path: APP_ROUTES.home },
        { name: 'Catalogue', path: APP_ROUTES.catalogue },
        { name: activeProgram.category, path: categoryRoute },
        { name: activeProgram.title, path: getProgrammeRoute(activeProgram.id) },
      ]),
      buildCourseOrEventNode(activeProgram)
    );
    if (activeProgram.faq?.length) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: activeProgram.faq.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      });
    }
    return { '@context': 'https://schema.org', '@graph': graph };
  }

  const meta = ROUTES_SEO[pathname];
  if (!meta) {
    return { '@context': 'https://schema.org', '@graph': graph };
  }

  // Fil d'Ariane structuré pour toutes les pages internes
  if (pathname !== APP_ROUTES.home) {
    const crumbs: { name: string; path: string }[] = [{ name: 'Accueil', path: APP_ROUTES.home }];
    if (
      pathname === APP_ROUTES.catalogueSeminaires ||
      pathname === APP_ROUTES.catalogueFormations ||
      pathname === APP_ROUTES.catalogueAssistance
    ) {
      crumbs.push({ name: 'Catalogue', path: APP_ROUTES.catalogue });
    }
    crumbs.push({ name: meta.breadcrumbLabel, path: pathname });
    graph.push(buildBreadcrumbList(crumbs));
  }

  // Page WebPage générique
  graph.push({
    '@type': 'WebPage',
    url: `${SITE_BASE_URL}${meta.canonicalPath}`,
    name: meta.title,
    description: meta.description,
    inLanguage: 'fr-TN',
    isPartOf: { '@id': WEBSITE_ID },
  });

  // FAQPage Schema sur /faq
  if (pathname === APP_ROUTES.faq) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: FAQ_DATA.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  // Liste des programmes sur /catalogue, /catalogue/* et /agenda
  if (
    pathname === APP_ROUTES.catalogue ||
    pathname === APP_ROUTES.catalogueSeminaires ||
    pathname === APP_ROUTES.catalogueFormations ||
    pathname === APP_ROUTES.catalogueAssistance ||
    pathname === APP_ROUTES.agenda
  ) {
    const subset =
      pathname === APP_ROUTES.agenda || pathname === APP_ROUTES.catalogueSeminaires
        ? programs.filter((p) => p.category === 'Séminaires & Colloques')
        : pathname === APP_ROUTES.catalogueFormations
          ? programs.filter((p) => p.category === 'Formations Courte Durée')
          : pathname === APP_ROUTES.catalogueAssistance
            ? programs.filter((p) => p.category === 'Assistance & Conseil')
            : programs;

    graph.push({
      '@type': 'ItemList',
      itemListElement: subset.map((prog, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `${SITE_BASE_URL}${getProgrammeRoute(prog.id)}`,
        name: prog.title,
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
};
