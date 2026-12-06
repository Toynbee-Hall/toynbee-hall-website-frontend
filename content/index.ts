import routes from './routes.json';
import { pages as allPages } from './generated-pages';
import type { PageContent } from './types';

/* Pages marked `hidden` are off the site while they are reviewed: they are not built, listed or included in the sitemap */
export const pages = Object.fromEntries(Object.entries(allPages).filter(([, page]) => !page.hidden)) as Record<string, PageContent>;
export const genericRoutes = routes as string[];
export type { PageContent } from './types';
