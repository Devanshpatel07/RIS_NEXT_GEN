import { useEffect } from 'react';
import {
  buildCanonicalUrl,
  buildOgImageUrl,
  DEFAULT_META_DESCRIPTION,
  formatPageTitle,
} from '../utils/seo';

function upsertMetaTag(attrName, attrValue, content) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLinkTag(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export default function SeoHead({
  title,
  description = DEFAULT_META_DESCRIPTION,
  path = '/',
  noIndex = false,
}) {
  const fullTitle = formatPageTitle(title);
  const canonicalUrl = buildCanonicalUrl(path);
  const ogImageUrl = buildOgImageUrl();

  useEffect(() => {
    document.title = fullTitle;
    upsertMetaTag('name', 'title', fullTitle);
    upsertMetaTag('name', 'description', description);
    upsertMetaTag('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');

    upsertLinkTag('canonical', canonicalUrl);

    upsertMetaTag('property', 'og:type', 'website');
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:title', fullTitle);
    upsertMetaTag('property', 'og:description', description);
    upsertMetaTag('property', 'og:image', ogImageUrl);

    upsertMetaTag('property', 'twitter:card', 'summary_large_image');
    upsertMetaTag('property', 'twitter:url', canonicalUrl);
    upsertMetaTag('property', 'twitter:title', fullTitle);
    upsertMetaTag('property', 'twitter:description', description);
    upsertMetaTag('property', 'twitter:image', ogImageUrl);
  }, [fullTitle, description, canonicalUrl, ogImageUrl, noIndex]);

  return null;
}
