import { useEffect } from 'react';
import { buildCanonicalUrl } from '../utils/seo';

function upsertMeta(selector, attrName, attrValue, content) {
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function SeoHead({ title, description, path, type = 'website' }) {
  useEffect(() => {
    if (title) {
      document.title = title;
      upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
    }
    if (description) {
      upsertMeta('meta[name="description"]', 'name', 'description', description);
      upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    }
    if (path) {
      const canonicalHref = buildCanonicalUrl(path);
      let link = document.querySelector('link[rel="canonical"]');
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        document.head.appendChild(link);
      }
      link.setAttribute('href', canonicalHref);
      upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalHref);
    }
    if (type) {
      upsertMeta('meta[property="og:type"]', 'property', 'og:type', type);
    }
  }, [title, description, path, type]);

  return null;
}
