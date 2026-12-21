import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { buildHeadModel, getRouteSeo, type MetaEntry } from '../lib/seo';

function upsertMeta({ attribute, key, content }: MetaEntry) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function removeMeta(attribute: MetaEntry['attribute'], key: string) {
  document.head.querySelector(`meta[${attribute}="${key}"]`)?.remove();
}

/**
 * Keeps document metadata in sync with the current route.
 * On first load the prerendered head already has the right tags; this effect
 * writes the same values and takes over for client-side navigation.
 */
export function SeoManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = getRouteSeo(pathname);
    const head = buildHeadModel(seo);

    document.title = head.title;

    upsertMeta({ attribute: 'name', key: 'description', content: head.description });
    upsertMeta({ attribute: 'name', key: 'robots', content: head.robots });
    for (const entry of head.socialMeta) upsertMeta(entry);
    if (!head.canonical) removeMeta('property', 'og:url');

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!head.canonical) {
      canonical?.remove();
    } else {
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        document.head.appendChild(canonical);
      }
      canonical.href = head.canonical;
    }

    const existing = document.getElementById('riefter-jsonld');
    if (!head.jsonLd) {
      existing?.remove();
    } else {
      const script = (existing as HTMLScriptElement | null) ?? document.createElement('script');
      script.id = 'riefter-jsonld';
      script.type = 'application/ld+json';
      script.textContent = head.jsonLd;
      if (!existing) document.head.appendChild(script);
    }
  }, [pathname]);

  return null;
}
