import { useEffect } from 'react';
import {
  buildCanonicalUrl,
  buildOgImageUrl,
  DEFAULT_META_DESCRIPTION,
  DEFAULT_META_KEYWORDS,
  formatMetaDescription,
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

function upsertJsonLdScript(jsonLd) {
  const existing = document.head.querySelector('script[data-seo-jsonld="true"]');
  if (!jsonLd) {
    if (existing) existing.remove();
    return;
  }
  const script = existing || document.createElement('script');
  script.setAttribute('type', 'application/ld+json');
  script.setAttribute('data-seo-jsonld', 'true');
  script.textContent = JSON.stringify(jsonLd);
  if (!existing) {
    document.head.appendChild(script);
  }
}

export default function SeoHead({
  title,
  description = DEFAULT_META_DESCRIPTION,
  keywords = DEFAULT_META_KEYWORDS,
  path = '/',
  noIndex = false,
  jsonLd = null,
}) {
  const fullTitle = formatPageTitle(title);
  const metaDescription = formatMetaDescription(description);
  const canonicalUrl = buildCanonicalUrl(path);
  const ogImageUrl = buildOgImageUrl();

  useEffect(() => {
    document.title = fullTitle;
    upsertMetaTag('name', 'title', fullTitle);
    upsertMetaTag('name', 'description', metaDescription);
    upsertMetaTag('name', 'keywords', keywords);
    upsertMetaTag('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');

    upsertLinkTag('canonical', canonicalUrl);

    upsertMetaTag('property', 'og:type', 'website');
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:title', fullTitle);
    upsertMetaTag('property', 'og:description', metaDescription);
    upsertMetaTag('property', 'og:image', ogImageUrl);

    upsertMetaTag('property', 'twitter:card', 'summary_large_image');
    upsertMetaTag('property', 'twitter:url', canonicalUrl);
    upsertMetaTag('property', 'twitter:title', fullTitle);
    upsertMetaTag('property', 'twitter:description', metaDescription);
    upsertMetaTag('property', 'twitter:image', ogImageUrl);

    upsertJsonLdScript(jsonLd);
  }, [fullTitle, metaDescription, keywords, canonicalUrl, ogImageUrl, noIndex, jsonLd]);

  return null;
}
