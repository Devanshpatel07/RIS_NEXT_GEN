// Central SEO metadata helper & site URL configuration

export const SITE_BASE_TITLE = 'RIS NextGen - Upgrade Your Skills. Build Your Next-Gen Career.';
export const DEFAULT_SITE_URL = 'https://ris-next-gen.vercel.app';

export function getSiteUrl() {
  const envUrl =
    (typeof import.meta !== 'undefined' && import.meta.env?.NEXT_PUBLIC_SITE_URL) ||
    (typeof process !== 'undefined' && process.env?.NEXT_PUBLIC_SITE_URL) ||
    DEFAULT_SITE_URL;
  return String(envUrl).replace(/\/+$/, '');
}

export function buildCanonicalUrl(pathname = '/') {
  const cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${getSiteUrl()}${cleanPath === '/' ? '/' : cleanPath}`;
}

export function buildOgImageUrl() {
  return `${getSiteUrl()}/og-banner.png`;
}

export function formatPageTitle(pageTitle) {
  if (!pageTitle) return SITE_BASE_TITLE;
  return `${pageTitle} | ${SITE_BASE_TITLE}`;
}

export const DEFAULT_META_DESCRIPTION =
  'RIS NextGen delivers industry-ready, practical, mentor-led tech courses in Windows, Linux, Java, C++, MySQL, PowerShell, Cybersecurity, AI/ML & Cloud with live sessions and dedicated placement support.';
