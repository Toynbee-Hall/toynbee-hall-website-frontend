import type { MetadataRoute } from 'next';
import { pages } from '../content';

/* The sitemap search engines read (/sitemap.xml): every published page except those marked `noindex`. The visitor sitemap is the /sitemap/ page. */
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.toynbeehall.org.uk').replace(/\/$/, '');

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = Object.values(pages)
    .filter(page => !page.noindex)
    .map(page => (page.route || `/${page.slug}/`).replace(/\/+$/, ''));
  return ['', ...new Set(paths)].sort().map(path => ({ url: `${siteUrl}${path}` }));
}
