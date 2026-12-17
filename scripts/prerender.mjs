import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import { pathToFileURL } from 'url';
import { courses } from '../src/data/courses.js';
import { DEFAULT_META_DESCRIPTION, formatPageTitle } from '../src/utils/seo.js';

dotenv.config();

const siteUrl = String(process.env.NEXT_PUBLIC_SITE_URL || 'https://ris-next-gen.vercel.app').replace(/\/+$/, '');
const distDir = path.resolve('dist');
const distSsrDir = path.resolve('dist-ssr');
const publicDir = path.resolve('public');

const staticRoutes = [
  {
    path: '/',
    title: '',
    description: DEFAULT_META_DESCRIPTION,
    priority: '1.0',
    changefreq: 'weekly',
  },
  {
    path: '/courses',
    title: 'Explore Courses',
    description:
      'Browse industry-ready IT courses in Windows, Linux, Java, C++, MySQL, PowerShell, Cybersecurity & AI/ML with flat 33% discount, free demo, and dedicated placement support.',
    priority: '0.9',
    changefreq: 'weekly',
  },
  {
    path: '/non-it-zero-to-hero',
    title: 'Non-IT Course',
    description:
      'From zero tech background to job-ready IT professional. Step-by-step Non-IT Course roadmap in Basics, Windows, Linux, MySQL, Java/C++, PowerShell, projects, and dedicated placement support.',
    priority: '0.9',
    changefreq: 'weekly',
  },
  {
    path: '/mission-ris',
    title: 'Mission RIS - Empowering Job-Ready Tech Talent',
    description:
      'Discover Mission RIS at RIS NextGen: Learn, Practice, Build, and Get Hired with mentor-led practical training and dedicated placement support.',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    path: '/about',
    title: 'About Us & Mission RIS',
    description:
      'Learn about RIS NextGen, our 50+ industry experts, 100% online live training model, and Mission RIS empowering job-ready IT talent with dedicated placement support.',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    path: '/careers',
    title: 'Careers - Join Our Mentor & Faculty Team',
    description:
      'Apply to join RIS NextGen as a 100% Remote Tutor, Technical Mentor, or Career Guidance Expert and help shape job-ready IT talent.',
    priority: '0.7',
    changefreq: 'monthly',
  },
  {
    path: '/contact',
    title: 'Contact Admissions',
    description:
      'Reach out to RIS NextGen admissions for course counseling, live demo scheduling, and dedicated placement support details.',
    priority: '0.7',
    changefreq: 'monthly',
  },
  {
    path: '/database',
    title: 'Database Learning Hub',
    description:
      'Interactive SQL, MySQL, Oracle, PostgreSQL, and MongoDB architecture guide and query playground on RIS NextGen.',
    priority: '0.6',
    changefreq: 'monthly',
  },
  {
    path: '/architecture',
    title: 'Platform Architecture',
    description: 'Technical architecture overview of the RIS NextGen online learning platform.',
    priority: '0.5',
    changefreq: 'monthly',
  },
];

const courseRoutes = courses.map((course) => ({
  path: `/courses/${course.slug}`,
  title: course.title,
  description: `${course.description} Live online classes, hands-on labs, and dedicated placement support.`,
  priority: '0.8',
  changefreq: 'weekly',
}));

const allPublicRoutes = [...staticRoutes, ...courseRoutes];

function escapeHtmlAttr(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function injectHeadMetadata(templateHtml, route) {
  const fullTitle = escapeHtmlAttr(formatPageTitle(route.title));
  const desc = escapeHtmlAttr(route.description);
  const canonical = `${siteUrl}${route.path === '/' ? '/' : route.path}`;
  const ogImage = `${siteUrl}/og-banner.png`;

  return templateHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${fullTitle}</title>`)
    .replace(/<meta name="title" content="[^"]*"\s*\/?>/, `<meta name="title" content="${fullTitle}" />`)
    .replace(/<meta name="description"[\s\S]*?content="[^"]*"\s*\/?>/, `<meta name="description" content="${desc}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${canonical}" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${canonical}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${fullTitle}" />`)
    .replace(/<meta property="og:description"[\s\S]*?content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${desc}" />`)
    .replace(/<meta property="og:image" content="[^"]*"\s*\/?>/, `<meta property="og:image" content="${ogImage}" />`)
    .replace(/<meta property="twitter:url" content="[^"]*"\s*\/?>/, `<meta property="twitter:url" content="${canonical}" />`)
    .replace(/<meta property="twitter:title" content="[^"]*"\s*\/?>/, `<meta property="twitter:title" content="${fullTitle}" />`)
    .replace(/<meta property="twitter:description"[\s\S]*?content="[^"]*"\s*\/?>/, `<meta property="twitter:description" content="${desc}" />`)
    .replace(/<meta property="twitter:image" content="[^"]*"\s*\/?>/, `<meta property="twitter:image" content="${ogImage}" />`);
}

function generateSitemapXml() {
  const today = new Date().toISOString().split('T')[0];
  const urlsXml = allPublicRoutes
    .map(
      (route) => `  <url>
    <loc>${siteUrl}${route.path === '/' ? '/' : route.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>
`;
}

function generateRobotsTxt() {
  return `User-agent: *
Allow: /
Disallow: /cart
Disallow: /checkout
Disallow: /payment/
Disallow: /api/

Sitemap: ${siteUrl}/sitemap.xml
`;
}

async function run() {
  const templatePath = path.join(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error('dist/index.html not found. Run vite build first.');
  }
  const baseTemplate = fs.readFileSync(templatePath, 'utf-8');

  const ssrFiles = fs.readdirSync(distSsrDir);
  const entryFile = ssrFiles.find((f) => f.startsWith('entry-server'));
  if (!entryFile) {
    throw new Error('SSR entry bundle not found in dist-ssr/.');
  }
  const { render } = await import(pathToFileURL(path.join(distSsrDir, entryFile)).href);

  for (const route of allPublicRoutes) {
    const appHtml = render(route.path);
    const withMeta = injectHeadMetadata(baseTemplate, route);
    const finalHtml = withMeta.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

    const outPath =
      route.path === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, route.path.replace(/^\/+/, ''), 'index.html');

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, finalHtml, 'utf-8');
  }

  const sitemap = generateSitemapXml();
  const robots = generateRobotsTxt();

  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemap, 'utf-8');
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap, 'utf-8');
  fs.writeFileSync(path.join(publicDir, 'robots.txt'), robots, 'utf-8');
  fs.writeFileSync(path.join(distDir, 'robots.txt'), robots, 'utf-8');

  fs.rmSync(distSsrDir, { recursive: true, force: true });
  console.log(`Prerendered ${allPublicRoutes.length} routes + generated sitemap.xml & robots.txt for ${siteUrl}`);
}

run().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
