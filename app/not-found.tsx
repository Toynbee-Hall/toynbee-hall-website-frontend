import type { Metadata } from 'next';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import BrandBlockRenderer, { BrandPageBanner } from '../components/BrandBlockRenderer';
import { brandFont } from './brand-font';
import content from '../content/not-found.json';
import homepage from '../content/homepage.json';
import type { CardGridBlock } from '../content/types';
import './brand-inventory.css';

export const metadata: Metadata = { robots: { index: false, follow: true } };

/* The homepage's "I am looking for…" pathways, shown as pathway cards */
const pathways = (homepage.blocks.find(block => block.type === 'hero') as { pathways?: { items: CardGridBlock['items'] } } | undefined)?.pathways?.items ?? [];

/*
 * The 404 page: a cream split banner with a search form, the homepage pathways and a few useful links.
 * Wording is in content/not-found.json. Styles: `.bi-search-form`, `.bi-search-suggestions` in app/brand-inventory.css.
 */
export default function NotFound() {
  return <>
    {/* Set here rather than in `metadata`, which Next.js replaces with the site title on the client for not-found pages */}
    <title>{content.pageTitle}</title>
    <SiteHeader/>
    <main id="main" className={`bi bi-brand-page bi-not-found ${brandFont.variable}`}>
      <div className="bi-section bi-section-pageBanner">
        <BrandPageBanner eyebrow={content.eyebrow} title={content.title} intro={content.intro} image={content.image} tone="cream">
          <form className="bi-search-form" action="/search/" method="get" role="search">
            <label className="bi-visually-hidden" htmlFor="not-found-query">{content.searchLabel}</label>
            <input id="not-found-query" type="search" name="q" placeholder={content.searchPlaceholder} autoComplete="off" enterKeyHint="search"/>
            <button type="submit">Search</button>
          </form>
        </BrandPageBanner>
      </div>
      <div className="bi-section bi-section-cardGrid bi-wrap">
        <BrandBlockRenderer block={{ type: 'cardGrid', variant: 'pathways', imageStyle: 'icon', heading: content.pathwaysHeading, items: pathways }}/>
        <div className="bi-search-suggestions">
          <h2>{content.helpHeading}</h2>
          <ul>{content.links.map(link => <li key={link.href}><a href={link.href}>{link.label}</a></li>)}</ul>
        </div>
      </div>
    </main>
    <SiteFooter/>
  </>;
}
