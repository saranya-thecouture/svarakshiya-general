import seoManifest from './seo-routes.json';

export type SeoRouteKey = keyof typeof seoManifest.routes;

export interface RouteSeoEntry {
  title: string;
  description: string;
  canonicalPath: string;
}

export const SITE_ORIGIN = seoManifest.siteOrigin;
export const DEFAULT_OG_IMAGE = seoManifest.ogImage;

export function getRouteSeo(path: string): RouteSeoEntry {
  const routes = seoManifest.routes as Record<string, RouteSeoEntry>;
  return routes[path] ?? routes['/'];
}

function upsertMeta(selector: string, attrName: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function applyRouteSeo(path: string): RouteSeoEntry {
  const seo = getRouteSeo(path);
  const canonicalUrl = `${SITE_ORIGIN}${seo.canonicalPath}`;

  document.title = seo.title;
  upsertCanonical(canonicalUrl);
  upsertMeta('meta[name="description"]', 'name', 'description', seo.description);
  upsertMeta('meta[property="og:title"]', 'property', 'og:title', seo.title);
  upsertMeta('meta[property="og:description"]', 'property', 'og:description', seo.description);
  upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', seo.title);
  upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', seo.description);

  return seo;
}
