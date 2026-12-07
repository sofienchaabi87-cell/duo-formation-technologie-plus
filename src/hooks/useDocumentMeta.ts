import { useEffect } from 'react';
import { NOT_FOUND_SEO, ROUTES_SEO } from '../data/routesMeta';

const BASE_SITE_URL = 'https://www.duoformationtechnologie.com.tn';

const setMetaTag = (selector: string, attrName: 'name' | 'property', attrValue: string, content: string) => {
  let tag = document.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
};

export const useDocumentMeta = (pathname: string, customMeta?: { title?: string; description?: string }) => {
  useEffect(() => {
    const seo = ROUTES_SEO[pathname] ?? NOT_FOUND_SEO;
    const title = customMeta?.title ?? seo.title;
    const description = customMeta?.description ?? seo.description;
    const canonicalHref = `${BASE_SITE_URL}${seo.canonicalPath === '/' ? '/' : seo.canonicalPath}`;

    document.title = title;
    setMetaTag('meta[name="description"]', 'name', 'description', description);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalHref);
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    const canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.setAttribute('href', canonicalHref);
    }
  }, [pathname, customMeta?.title, customMeta?.description]);
};
