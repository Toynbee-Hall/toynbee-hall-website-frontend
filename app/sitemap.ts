import type { MetadataRoute } from 'next';
import { pages } from '../content';
import { canonicalPath, siteUrl } from '../content/seo';

/* The sitemap search engines read (/sitemap.xml): every published page except those marked `noindex`, at the address
   the site serves (no trailing slash), with the date for news and blog posts. The visitor sitemap is the /sitemap/ page. */
export default function sitemap(): MetadataRoute.Sitemap {
  const entries = new Map<string, MetadataRoute.Sitemap[number]>([['/', { url: `${siteUrl}/` }]]);
  for (const page of Object.values(pages)) {
    if (page.noindex) continue;
    const path = canonicalPath(page.route || `/${page.slug}/`);
    const date = 'publishedAt' in page ? (('updatedAt' in page && page.updatedAt) || page.publishedAt) : undefined;
    const lastModified = date && !Number.isNaN(Date.parse(date)) ? new Date(date) : undefined;
    if (!entries.has(path)) entries.set(path, { url: `${siteUrl}${path === '/' ? '/' : path}`, ...(lastModified ? { lastModified } : {}) });
  }
  return [...entries.values()].sort((a, b) => a.url.localeCompare(b.url));
}
