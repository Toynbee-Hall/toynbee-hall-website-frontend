import type { MetadataRoute } from 'next';
import { siteUrl } from '../content/seo';

/* /robots.txt: everything may be crawled except search results; the sitemap is listed. Staging adds its own
   noindex header in nginx, so it stays out of search engines. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/search'] },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
