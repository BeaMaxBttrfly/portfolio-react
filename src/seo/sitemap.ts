import { PortfolioData } from '../data/portfolioData';
import { getCanonicalUrl } from './metadata';

const escapeXml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

export const buildSitemap = (data: PortfolioData): string => {
  const paths = new Set([
    '/',
    '/blog',
    '/case-studies',
    ...data.blogPosts.map((post) => `/blog/${post.routerId}`),
    ...data.caseStudies.map((study) => `/${study.routerId}`),
  ]);
  const urls = Array.from(paths)
    .map(
      (path) =>
        `  <url><loc>${escapeXml(getCanonicalUrl(path))}</loc></url>`,
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;
};
