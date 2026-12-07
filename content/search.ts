import { pages } from './index';
import homepage from './homepage.json';
import type { PageContent } from './types';

/*
 * Site search, run on the server for /search/. Every published page (not hidden, not noindex) is indexed once,
 * from its title, section label, introduction and the text in its blocks. A result must contain every word of
 * the query; matches in the title count most, then the section label and introduction, then the page text.
 */

export type SearchGroup = 'pages' | 'news' | 'reports' | 'events';
export type SearchResult = { title: string; href: string; label: string; group: SearchGroup; date?: string; snippet: string; terms: string[] };

type Entry = { title: string; href: string; label: string; group: SearchGroup; date?: string; intro: string; body: string; haystack: { title: string; label: string; intro: string; headings: string; body: string } };

export const searchGroups: Array<{ id: SearchGroup; label: string }> = [
  { id: 'pages', label: 'Pages' },
  { id: 'news', label: 'News and blogs' },
  { id: 'reports', label: 'Reports and resources' },
  { id: 'events', label: 'Events' },
];

/* Keys that hold addresses, ids or settings rather than readable text */
const skipKeys = new Set(['src', 'href', 'id', 'type', 'theme', 'icon', 'variant', 'layout', 'align', 'imageStyle', 'imagePosition', 'banner', 'template', 'slug', 'route', 'aliases', 'action', 'focalPoint', 'alt', 'credit', 'format', 'number', 'columns', 'tone', 'style', 'video', 'embed', 'url', 'value']);

/* Section headings and card titles are also kept apart, as they say what a part of the page is about */
const headingKeys = new Set(['heading', 'headingAccent', 'title', 'label', 'eyebrow', 'meta']);

function collectText(value: unknown, out: string[], headings?: string[], key = ''): void {
  if (skipKeys.has(key)) return;
  if (typeof value === 'string') {
    if (/^(\/|https?:|mailto:|tel:|#)/.test(value)) return;
    out.push(value);
    if (headings && headingKeys.has(key)) headings.push(value);
  } else if (Array.isArray(value)) {
    value.forEach(item => collectText(item, out, headings));
  } else if (value && typeof value === 'object') {
    Object.entries(value).forEach(([k, v]) => collectText(v, out, headings, k));
  }
}

const normalise = (text: string) => text.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[’‘]/g, "'");
const clean = (text: string) => text.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

function groupOf(page: PageContent): SearchGroup {
  if (page.template === 'article') return 'news';
  if (page.template === 'resource') return 'reports';
  if (page.template === 'event') return 'events';
  return 'pages';
}

function labelOf(page: PageContent): string {
  if (page.template === 'brand' && page.eyebrow) return page.eyebrow;
  if ((page.template === 'article' || page.template === 'resource') && page.category && page.category !== 'Uncategorized') return page.category;
  return { pages: 'Page', news: 'News', reports: 'Report', events: 'Event' }[groupOf(page)];
}

function entryFor(page: PageContent): Entry {
  const text: string[] = [], headings: string[] = [];
  collectText(page.blocks ?? [], text, headings);
  if (page.template === 'listing') collectText(page.items.map(item => [item.title, item.summary]), text);
  if (page.template === 'resource') collectText(page.downloads, text);
  const title = clean(page.title);
  const label = labelOf(page);
  const intro = clean(page.intro ?? '');
  const body = clean(text.join(' '));
  const date = page.template === 'article' || page.template === 'resource' ? page.publishedAt : page.template === 'event' ? page.startsAt : undefined;
  return { title, href: page.route || `/${page.slug}/`, label, group: groupOf(page), date, intro, body, haystack: { title: normalise(title), label: normalise(label), intro: normalise(intro), headings: normalise(clean(headings.join(' | '))), body: normalise(body) } };
}

let index: Entry[] | undefined;
function getIndex() {
  if (!index) {
    const home: Entry = (() => {
      const text: string[] = [];
      collectText(homepage.blocks, text);
      const body = clean(text.join(' '));
      const intro = 'Toynbee Hall works alongside people facing poverty and injustice to build a fairer future.';
      return { title: 'Home', href: '/', label: 'Toynbee Hall', group: 'pages', intro, body, haystack: { title: 'home toynbee hall', label: 'toynbee hall', intro: normalise(intro), headings: '', body: normalise(body) } };
    })();
    const seen = new Set<string>();
    /* The visitor sitemap is only a list of links to other pages, so it is left out */
    index = [home, ...Object.values(pages).filter(page => !page.noindex && page.route !== '/sitemap/').map(entryFor)].filter(entry => !seen.has(entry.href) && seen.add(entry.href));
  }
  return index;
}

const count = (text: string, term: string) => {
  let n = 0, i = text.indexOf(term);
  while (i !== -1 && n < 10) { n += 1; i = text.indexOf(term, i + term.length); }
  return n;
};

export const queryTerms = (query: string) => [...new Set(normalise(query).split(/[^a-z0-9£'-]+/).map(term => term.replace(/^'+|'+$/g, '')).filter(term => term.length > 1 || /\d/.test(term)))].slice(0, 8);

/* A sentence-sized piece of the text around the first matching word, or the introduction */
function snippetFor(entry: Entry, terms: string[]) {
  const source = [entry.intro, entry.body].find(text => terms.some(term => normalise(text).includes(term))) ?? (entry.intro || entry.body);
  const lower = normalise(source);
  const at = Math.min(...terms.map(term => lower.indexOf(term)).filter(i => i >= 0), Infinity);
  if (!Number.isFinite(at) || at < 80) return source.length > 220 ? `${source.slice(0, 220).replace(/\s+\S*$/, '')}…` : source;
  const start = source.lastIndexOf(' ', at - 60) + 1;
  const piece = source.slice(start, start + 220).replace(/\s+\S*$/, '');
  return `…${piece}${start + 220 < source.length ? '…' : ''}`;
}

export function search(query: string): SearchResult[] {
  const terms = queryTerms(query);
  if (!terms.length) return [];
  const phrase = normalise(query.trim());
  /* A simple plural matches its singular too: "trustees" finds "Trustee" */
  const stems = terms.map(word => (word.length > 4 && word.endsWith('s') && !word.endsWith('ss') ? word.slice(0, -1) : word));
  const now = Date.now(), year = 365 * 24 * 60 * 60 * 1000;
  return getIndex()
    .map(entry => {
      const { title, label, intro, headings, body } = entry.haystack;
      let score = 0;
      for (const term of stems) {
        const t = count(title, term), l = count(label, term), i = count(intro, term), h = count(headings, term), b = count(body, term);
        if (!t && !l && !i && !b) return null;
        score += t * 12 + l * 5 + i * 4 + Math.min(h, 3) * 4 + Math.min(b, 6);
        if (new RegExp(`(^|[^a-z0-9])${term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`).test(title)) score += 6;
      }
      if (terms.length > 1 && title.includes(phrase)) score += 20;
      else if (terms.length > 1 && (intro.includes(phrase) || body.includes(phrase))) score += 6;
      /* Service and information pages come before news; recent news before old news */
      if (entry.group === 'pages') score *= 2;
      else if (entry.date) score *= .7 + .3 * Math.max(0, 1 - (now - Date.parse(entry.date)) / (6 * year));
      return { entry, score };
    })
    .filter((hit): hit is { entry: Entry; score: number } => hit !== null)
    .sort((a, b) => b.score - a.score || (b.entry.date ?? '').localeCompare(a.entry.date ?? ''))
    .map(({ entry }) => ({ title: entry.title, href: entry.href, label: entry.label, group: entry.group, date: entry.date, snippet: snippetFor(entry, stems), terms: stems }));
}
