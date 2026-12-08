import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';
import ContentPageTemplate from '../../components/ContentPageTemplate';
import { genericRoutes, pages } from '../../content';
import type { ContentBlock, PageContent } from '../../content/types';
import site from '../../content/site.json';
import { pageMetadata } from '../../content/seo';

export function generateStaticParams() {
  const pagePaths = Object.values(pages).flatMap(page => [page.route || `/${page.slug}/`, ...(page.aliases ?? [])].map(route => route.split('/').filter(Boolean)));
  const uniquePaths = new Map([...pagePaths, ...genericRoutes.map(slug => [slug])].map(path => [path.join('/'), path]));
  return Array.from(uniquePaths.values(), slug => ({ slug }));
}

/* Next.js passes non-ASCII address segments (such as an emoji) still percent-encoded, so decode them before comparing with page routes */
const decode = (segment: string) => { try { return decodeURIComponent(segment); } catch { return segment; } };
const normalize = (path: string) => `/${path.split('/').filter(Boolean).map(decode).join('/')}/`;

function findPage(slug: string[]) {
  const requestedPath = normalize(slug.join('/'));
  return Object.values(pages).find(page => [page.route || `/${page.slug}/`, ...(page.aliases ?? [])].some(route => normalize(route) === requestedPath));
}

/* Fallback pages for generic routes, titled from the address */
function genericPage(key: string): PageContent | undefined {
  return genericRoutes.includes(key) ? {
    slug: key,
    title: key.split('-').map(word => word === 'and' ? '&' : word[0]?.toUpperCase() + word.slice(1)).join(' '),
    intro: site.shared.genericPageIntro,
    blocks: site.shared.genericPageBlocks as ContentBlock[],
  } : undefined;
}

/* Title, description, canonical address and link-preview cards (content/seo.ts). Pages marked `noindex` stay out of search results. */
export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const { slug } = await params;
  const key = slug.at(-1) || '';
  const page = findPage(slug) ?? pages[key] ?? genericPage(key);
  return page ? pageMetadata(page) : {};
}

export default async function ContentPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const key = slug.at(-1) || '';
  const routedPage = findPage(slug);
  const data = routedPage ?? pages[key] ?? genericPage(key);
  if (!data) notFound();
  return <><SiteHeader/><ContentPageTemplate data={data}/><SiteFooter/></>;
}
