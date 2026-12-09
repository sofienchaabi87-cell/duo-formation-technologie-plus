import { useEffect } from 'react';
import {
  DEFAULT_ROBOTS,
  NOT_FOUND_SEO,
  ROUTES_SEO,
  SITE_BASE_URL,
  getProgrammeRoute,
} from '../data/routesMeta';
import { buildStructuredDataGraph } from '../seo/structuredData';
import { ProgramItem } from '../types';

const DEFAULT_OG_IMAGE = `${SITE_BASE_URL}/og-cover.svg`;

const setMetaTag = (
  selector: string,
  attrName: 'name' | 'property',
  attrValue: string,
  content: string
) => {
  let tag = document.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
};

export const useDocumentMeta = (
  pathname: string,
  programs: ProgramItem[],
  activeProgram?: ProgramItem,
  isUnknownProgrammeRoute = false
) => {
  useEffect(() => {
    const seo = activeProgram
      ? {
          title: activeProgram.seoTitle || `${activeProgram.title} — DUO Formation & Technologie Plus`,
          description:
            activeProgram.seoDescription ||
            `${activeProgram.description} (${activeProgram.category} • ${activeProgram.duration} • ${activeProgram.format}).`,
          keywords: `${activeProgram.category}, ${activeProgram.title}, formation tunisie, TFP, DUO Formation`,
          robots: DEFAULT_ROBOTS,
          ogType: 'article' as const,
          canonicalPath: getProgrammeRoute(activeProgram.id),
        }
      : isUnknownProgrammeRoute
        ? NOT_FOUND_SEO
        : ROUTES_SEO[pathname] ?? NOT_FOUND_SEO;

    const canonicalHref = `${SITE_BASE_URL}${seo.canonicalPath === '/' ? '/' : seo.canonicalPath}`;

    document.title = seo.title;
    setMetaTag('meta[name="description"]', 'name', 'description', seo.description);
    setMetaTag('meta[name="keywords"]', 'name', 'keywords', seo.keywords);
    setMetaTag('meta[name="robots"]', 'name', 'robots', seo.robots);
    setMetaTag('meta[property="og:type"]', 'property', 'og:type', seo.ogType ?? 'website');
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', seo.title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', seo.description);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalHref);
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', DEFAULT_OG_IMAGE);
    setMetaTag(
      'meta[property="og:image:alt"]',
      'property',
      'og:image:alt',
      'DUO Formation & Technologie Plus — Séminaires, Formations Courtes & Conseil TFP en Tunisie'
    );
    setMetaTag('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', seo.title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', seo.description);
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', DEFAULT_OG_IMAGE);

    const canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.setAttribute('href', canonicalHref);
    }

    const jsonLdId = 'duo-jsonld-dynamic';
    const existingScript = document.getElementById(jsonLdId);
    const graphData = buildStructuredDataGraph(pathname, programs, activeProgram);

    if (graphData) {
      let script = existingScript as HTMLScriptElement | null;
      if (!script) {
        script = document.createElement('script');
        script.id = jsonLdId;
        script.type = 'application/ld+json';
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(graphData);
    } else if (existingScript) {
      existingScript.remove();
    }
  }, [pathname, programs, activeProgram, isUnknownProgrammeRoute]);
};
