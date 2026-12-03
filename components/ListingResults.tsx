'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { ListingPageContent } from '../content/types';
import ListingCard from './ListingCard';

/*
 * Search box and category buttons above the listing cards. A `?category=` link (from a post's sidebar, for example)
 * opens the listing on that category. Changing page moves focus to the results count, so keyboard and screen reader
 * users start reading from the top of the new page.
 */
export default function ListingResults({ data }: { data: ListingPageContent }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [page, setPage] = useState(1);
  const count = useRef<HTMLParagraphElement>(null);
  const pageSize = Math.max(1, data.pageSize ?? 9);
  const categories = data.categories?.length ? data.categories : Array.from(new Set(data.items.map(x => x.category).filter((x): x is string => Boolean(x))));
  const filtered = useMemo(() => data.items.filter(item => {
    const matchesCategory = category === 'all' || item.category === category;
    const haystack = `${item.title} ${item.summary ?? ''} ${item.category ?? ''}`.toLocaleLowerCase();
    return matchesCategory && haystack.includes(query.trim().toLocaleLowerCase());
  }), [data.items, category, query]);
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const visibleItems = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const heading = data.listingType === 'events' ? 'Events' : data.listingType === 'resources' ? 'Resources' : 'Stories';
  const linkLabel = data.listingType === 'events' ? 'View event' : data.listingType === 'resources' ? 'View resource' : 'Read more';

  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get('category');
    const match = wanted && categories.find(value => value.toLocaleLowerCase() === wanted.toLocaleLowerCase());
    if (match) setCategory(match);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function changeQuery(value: string) { setQuery(value); setPage(1); }
  function changeCategory(value: string) { setCategory(value); setPage(1); }
  function goToPage(next: number) {
    setPage(next);
    count.current?.focus();
    count.current?.scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }

  return <div className="listing-results">
    <div className="listing-controls">
      <div className="listing-search">
        <label htmlFor="listing-search">Search {heading.toLocaleLowerCase()}</label>
        <div className="listing-search-field">
          <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>
          <input id="listing-search" type="search" value={query} onChange={event => changeQuery(event.target.value)} placeholder="Search by title or topic"/>
        </div>
      </div>
      {categories.length > 0 && <div className="listing-filter" role="group" aria-labelledby="listing-filter-label">
        <p id="listing-filter-label" className="listing-filter-label">Filter by category</p>
        <ul>
          {['all', ...categories].map(value => <li key={value}>
            <button type="button" aria-pressed={category === value} onClick={() => changeCategory(value)}>{value === 'all' ? 'All' : value}</button>
          </li>)}
        </ul>
      </div>}
    </div>
    <p className="listing-count" aria-live="polite" tabIndex={-1} ref={count}>{filtered.length} {filtered.length === 1 ? 'result' : 'results'}{pageCount > 1 ? `, page ${currentPage} of ${pageCount}` : ''}</p>
    {visibleItems.length ? <ul className="listing-grid">{visibleItems.map((item, i) => <li key={`${item.href}-${i}`}><ListingCard item={item} linkLabel={linkLabel}/></li>)}</ul> : <p className="listing-empty">No results match your search. Try a different word or category.</p>}
    {pageCount > 1 && <nav className="pagination" aria-label="Listing pages"><button type="button" onClick={() => goToPage(Math.max(1, currentPage - 1))} disabled={currentPage === 1}>Previous</button><span>Page {currentPage} of {pageCount}</span><button type="button" onClick={() => goToPage(Math.min(pageCount, currentPage + 1))} disabled={currentPage === pageCount}>Next</button></nav>}
  </div>;
}
