import type { ReactNode } from 'react';
import { brandFont } from '../app/brand-font';
import { BrandPageBanner } from './BrandBlockRenderer';
import { searchGroups, type SearchGroup, type SearchResult } from '../content/search';
import '../app/brand-inventory.css';

/*
 * The /search/ page: a search form in the page banner, filters by type of result, and a numbered list of results
 * with the matching words highlighted. It works as a plain GET form, so it needs no JavaScript.
 * Styles: `.bi-search` in app/brand-inventory.css.
 */

const suggestions = [
  { label: 'Free advice', href: '/free-advice/' },
  { label: 'Our Community Centre', href: '/whats-on/' },
  { label: 'Venue hire', href: '/events/' },
  { label: 'Donate', href: '/donate/' },
  { label: 'Contact us', href: '/contact-us/' },
  { label: 'Sitemap', href: '/sitemap/' },
];

const escape = (term: string) => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/* Wraps each matching word in <mark> */
function highlight(text: string, terms: string[]): ReactNode {
  if (!terms.length) return text;
  /* The whole word is marked, so "benefit" marks all of "benefits" */
  const pattern = new RegExp(`((?:${terms.map(escape).sort((a, b) => b.length - a.length).join('|')})[\\p{L}\\p{N}'’]*)`, 'giu');
  return text.split(pattern).map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part));
}

const formatDate = (date: string) => new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

function searchHref(query: string, type?: SearchGroup, page?: number) {
  const params = new URLSearchParams({ q: query });
  if (type) params.set('type', type);
  if (page && page > 1) params.set('page', String(page));
  return `/search/?${params}`;
}

export default function SearchResults({ query, type, total, counts, results, matching, page, pageCount, pageSize }: {
  query: string; type?: SearchGroup; total: number; counts: Record<SearchGroup, number>;
  results: SearchResult[]; matching: number; page: number; pageCount: number; pageSize: number;
}) {
  const hasQuery = query.trim() !== '';
  const plural = (n: number) => `${n} ${n === 1 ? 'result' : 'results'}`;

  return <main id="main" className={`bi bi-brand-page ${brandFont.variable}`}>
    <div className="bi-section bi-section-pageBanner">
      <BrandPageBanner eyebrow="Search" title={hasQuery ? `Search results for “${query}”` : 'Search our website'} variant="text">
        <form className="bi-search-form" action="/search/" method="get" role="search">
          <label className="bi-visually-hidden" htmlFor="search-page-query">Search the Toynbee Hall website</label>
          <input id="search-page-query" type="search" name="q" defaultValue={query} placeholder="Search for advice, activities, research…" autoComplete="off" enterKeyHint="search"/>
          <button type="submit">Search</button>
        </form>
      </BrandPageBanner>
    </div>

    <div className="bi-section bi-wrap bi-search">
      {hasQuery && <>
        <h2 className="bi-search-summary">{total ? plural(total) : 'No results'} for “{query}”</h2>

        {total > 0 && <nav className="bi-search-filters" aria-label="Filter results">
          <a href={searchHref(query)} aria-current={!type ? 'page' : undefined}>All <span>{total}</span></a>
          {searchGroups.filter(group => counts[group.id] > 0).map(group =>
            <a key={group.id} href={searchHref(query, group.id)} aria-current={type === group.id ? 'page' : undefined}>{group.label} <span>{counts[group.id]}</span></a>)}
        </nav>}

        {results.length > 0 && <ol className="bi-search-results" start={(page - 1) * pageSize + 1}>
          {results.map(result => <li key={result.href}>
            <p className="bi-search-meta">
              <span>{result.label}</span>
              {result.date && <time dateTime={result.date}>{formatDate(result.date)}</time>}
            </p>
            <h3><a href={result.href}>{highlight(result.title, result.terms)}</a></h3>
            {result.snippet && <p className="bi-search-snippet">{highlight(result.snippet, result.terms)}</p>}
          </li>)}
        </ol>}

        {pageCount > 1 && <nav className="bi-search-pages" aria-label="Results pages">
          {page > 1 ? <a href={searchHref(query, type, page - 1)} rel="prev">Previous</a> : <span/>}
          <p>Page {page} of {pageCount} <span className="bi-visually-hidden">({plural(matching)})</span></p>
          {page < pageCount ? <a href={searchHref(query, type, page + 1)} rel="next">Next</a> : <span/>}
        </nav>}

        {total === 0 && <p className="bi-search-help">Check the spelling, or try fewer or different words.</p>}
      </>}

      <div className="bi-search-suggestions">
        <h2>{hasQuery && total === 0 ? 'You might be looking for' : 'Popular pages'}</h2>
        <ul>{suggestions.map(link => <li key={link.href}><a href={link.href}>{link.label}</a></li>)}</ul>
      </div>
    </div>
  </main>;
}
