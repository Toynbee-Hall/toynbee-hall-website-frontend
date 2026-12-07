import type { Metadata } from 'next';
import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';
import SearchResults from '../../components/SearchResults';
import { search, searchGroups, type SearchGroup } from '../../content/search';

export const metadata: Metadata = { title: 'Search | Toynbee Hall', robots: { index: false, follow: true } };

const pageSize = 20;
const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value) ?? '';

/* Site search: /search/?q=…, with optional &type= (pages, news, reports, events) and &page= */
export default async function SearchPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const query = first(params.q).slice(0, 120);
  const type = searchGroups.some(group => group.id === first(params.type)) ? first(params.type) as SearchGroup : undefined;
  const all = query.trim() ? search(query) : [];
  const counts = Object.fromEntries(searchGroups.map(group => [group.id, all.filter(result => result.group === group.id).length])) as Record<SearchGroup, number>;
  const filtered = type ? all.filter(result => result.group === type) : all;
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const page = Math.min(pageCount, Math.max(1, Number.parseInt(first(params.page), 10) || 1));

  return <>
    <SiteHeader/>
    <SearchResults query={query} type={type} total={all.length} counts={counts} results={filtered.slice((page - 1) * pageSize, page * pageSize)} matching={filtered.length} page={page} pageCount={pageCount} pageSize={pageSize}/>
    <SiteFooter/>
  </>;
}
