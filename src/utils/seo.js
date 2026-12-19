// Central SEO metadata helper, <= 160 char meta limits, keywords & structured JSON-LD helpers

export const SITE_BASE_TITLE = 'RIS NextGen - Upgrade Your Skills. Build Your Next-Gen Career.';
export const SHORT_BRAND_TITLE = 'RIS NextGen';
export const DEFAULT_SITE_URL = 'https://ris-next-gen.vercel.app';
export const MAX_META_TITLE_LENGTH = 160;
export const MAX_META_DESCRIPTION_LENGTH = 160;

export const DEFAULT_META_DESCRIPTION =
  'Live online IT courses in Windows, Linux, Java, C++, MySQL, PowerShell, Cybersecurity & AI/ML with 33% OFF and dedicated placement support.';

export const DEFAULT_META_KEYWORDS =
  'RIS NextGen, online IT courses, Windows administration, Linux administration, Java Core to Advanced, C++ course, MySQL database, PowerShell automation, Cybersecurity, AI/ML, non-IT course, placement support';

export function clampSeoText(text = '', maxLength = MAX_META_DESCRIPTION_LENGTH) {
  const normalized = String(text || '').replace(/\s+/g, ' ').trim();
  if (normalized.length <= maxLength) return normalized;
  const slice = normalized.slice(0, maxLength - 3);
  const lastSpace = slice.lastIndexOf(' ');
  const cleanCut = lastSpace > Math.floor(maxLength * 0.6) ? slice.slice(0, lastSpace) : slice;
  return `${cleanCut.replace(/[,:;.\-–—&]+$/, '').trim()}...`;
}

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
  if (!pageTitle) return clampSeoText(SITE_BASE_TITLE, MAX_META_TITLE_LENGTH);
  const full = `${pageTitle} | ${SITE_BASE_TITLE}`;
  if (full.length <= MAX_META_TITLE_LENGTH) return full;
  const compact = `${pageTitle} | ${SHORT_BRAND_TITLE}`;
  return clampSeoText(compact, MAX_META_TITLE_LENGTH);
}

export function formatMetaDescription(description = DEFAULT_META_DESCRIPTION) {
  return clampSeoText(description || DEFAULT_META_DESCRIPTION, MAX_META_DESCRIPTION_LENGTH);
}

export function buildCourseKeywords(course) {
  if (!course) return DEFAULT_META_KEYWORDS;
  const baseKeywords = Array.isArray(course.seoKeywords) && course.seoKeywords.length > 0
    ? course.seoKeywords
    : [
        course.title,
        `${course.category} Online Course`,
        ...(course.toolsCovered || course.skills || []),
        'Live Mentor-Led Training',
        'Core to Advanced',
        'Placement Support',
        'RIS NextGen',
      ];
  return Array.from(new Set(baseKeywords.filter(Boolean))).join(', ');
}

export function buildCourseMetaDescription(course) {
  if (!course) return DEFAULT_META_DESCRIPTION;
  const safeTitle = String(course.title || '').replace(/\s+&\s+/g, ' and ');
  const topTools = (course.toolsCovered || course.skills || []).slice(0, 3).join(', ').replace(/\s+&\s+/g, ' and ');
  const summary = topTools
    ? `${safeTitle}: Learn ${topTools} in ${course.duration} live online classes with 33% OFF and placement support.`
    : `${String(course.description || '').replace(/\s+&\s+/g, ' and ')} ${course.duration} live online classes with placement support.`;
  return formatMetaDescription(summary);
}

export function buildCourseJsonLd(course, canonicalUrl) {
  if (!course) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.title,
    description: course.description,
    url: canonicalUrl,
    educationalLevel: course.level || 'Beginner to Advanced',
    timeRequired: course.duration,
    keywords: buildCourseKeywords(course),
    provider: {
      '@type': 'EducationalOrganization',
      name: 'RIS NextGen',
      url: getSiteUrl(),
    },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: course.price,
      availability: 'https://schema.org/InStock',
      url: canonicalUrl,
    },
  };
}

export function buildOrganizationJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'RIS NextGen',
    url: siteUrl,
    logo: `${siteUrl}/logo.jpg`,
    description: DEFAULT_META_DESCRIPTION,
    email: 'risnextgenpvtltd@gmail.com',
  };
}

export function buildCoursesCatalogJsonLd(courseList = [], canonicalUrl = `${getSiteUrl()}/courses`) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'RIS NextGen IT & Engineering Courses',
    url: canonicalUrl,
    numberOfItems: courseList.length,
    itemListElement: courseList.map((course, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      url: `${getSiteUrl()}/courses/${course.slug}`,
      name: course.title,
    })),
  };
}
