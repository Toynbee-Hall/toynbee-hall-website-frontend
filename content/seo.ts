import type { Metadata } from 'next';
import site from './site.json';
import type { Media, PageContent } from './types';

/*
 * Search and link-preview details for every page: the page title, a short description, the canonical address, and the
 * Open Graph and X (Twitter) cards that chat apps, email and social media show when someone pastes a link.
 * The address of the live site comes from NEXT_PUBLIC_SITE_URL (default https://www.toynbeehall.org.uk).
 */

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.toynbeehall.org.uk').replace(/\/$/, '');

/* Shown when a page has no photograph of its own: the building and courtyard, as in the homepage video banner */
export const defaultShareImage: Media = { src: '/images/home/toynbee-hall-courtyard.jpg', alt: 'Toynbee Hall’s Victorian red-brick building and courtyard garden in East London.' };

/* Page addresses without the trailing slash, as the site serves them (the slash form redirects) */
export const canonicalPath = (route: string) => (route === '/' ? '/' : `/${route.split('/').filter(Boolean).join('/')}`);

/* About 160 characters, cut at a word, without the "… Read more" left over from imported excerpts */
export function describe(text?: string, max = 160) {
  if (!text) return undefined;
  const clean = text.replace(/\s+/g, ' ').replace(/\s*(?:\[?…\]?|\.\.\.)\s*Read more\s*$/i, '…').replace(/\s*Read more\s*$/i, '').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:–—-]+$/, '')}…`;
}

/* "About us | Toynbee Hall", without a full stop left at the end of a news headline */
const titleFor = (title: string) => (title === site.name ? site.metadata.title : `${title.replace(/\.$/, '')} | ${site.name}`);

/** The metadata for a page record. Images may be site paths; Next.js resolves them against `metadataBase` (set in app/layout.tsx). */
export function pageMetadata(page: PageContent): Metadata {
  const title = titleFor(page.title);
  const description = describe(page.intro) ?? site.metadata.description;
  const url = canonicalPath(page.route || `/${page.slug}/`);
  const image = 'image' in page && page.image?.src ? page.image : defaultShareImage;
  const images = [{ url: image.src, alt: image.alt || page.title }];
  const isArticle = page.template === 'article';

  return {
    title, description,
    alternates: { canonical: url },
    openGraph: {
      title: page.title, description, url, siteName: site.name, locale: 'en_GB', images,
      ...(isArticle
        ? { type: 'article', publishedTime: page.publishedAt, modifiedTime: page.updatedAt ?? undefined, section: page.category, authors: page.author ? [page.author] : undefined }
        : { type: 'website' }),
    },
    twitter: { card: 'summary_large_image', site: '@ToynbeeHall', title: page.title, description, images },
    ...(page.noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

/** Defaults for every page, including the homepage */
export const siteMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: site.metadata.title,
  description: site.metadata.description,
  applicationName: site.name,
  openGraph: {
    type: 'website', siteName: site.name, locale: 'en_GB', title: site.metadata.title, description: site.metadata.description,
    images: [{ url: defaultShareImage.src, alt: defaultShareImage.alt }],
  },
  twitter: { card: 'summary_large_image', site: '@ToynbeeHall', title: site.metadata.title, description: site.metadata.description, images: [{ url: defaultShareImage.src, alt: defaultShareImage.alt }] },
};

/** The homepage adds its address to the defaults */
export const homeMetadata: Metadata = { alternates: { canonical: '/' }, openGraph: { ...siteMetadata.openGraph, url: '/' } };

/* For internal reference pages, such as the style guide and the block inventories */
export const internalPage: Metadata['robots'] = { index: false, follow: false };

/** The charity, for search engines (schema.org), on the homepage */
export const organisationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'NGO',
  name: site.name,
  url: `${siteUrl}/`,
  logo: `${siteUrl}/brand/toynbee-hall-orange-badge.png`,
  description: site.metadata.description,
  foundingDate: '1884',
  address: { '@type': 'PostalAddress', streetAddress: '28 Commercial Street', addressLocality: 'London', postalCode: 'E1 6LS', addressCountry: 'GB' },
  identifier: { '@type': 'PropertyValue', propertyID: 'Charity Commission for England and Wales', value: '211850' },
  sameAs: site.footer.socialLinks.map(link => link.href),
};
