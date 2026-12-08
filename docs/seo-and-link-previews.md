# Search engines and link previews (8 December 2026)

## What the site does

Every page sets its own details from its page record, in `content/seo.ts`:

- **Title:** "Page title | Toynbee Hall". The homepage keeps "Toynbee Hall | For a fairer future since 1884".
- **Description:** the page intro, cut to about 160 characters, without the "… Read more" left from imported excerpts.
- **Canonical address:** the page's own address, without a trailing slash, as the site serves it. Old addresses ending in a slash redirect permanently to it.
- **Link-preview cards (Open Graph and X):** the title, description and page photograph, which chat apps, email and social media show when someone pastes a link. Pages without a photograph use the building and courtyard photo from the homepage. News and blog posts are marked as articles, with their date and category.
- **Pages kept out of search:** pages marked `noindex`, the 404 page and search results. The style guide and block inventories are internal references, so they aren't listed either, although the footer still links to them.
- **Icons:** the orange badge as the browser tab icon (`app/icon.png`) and the iPhone home-screen icon (`app/apple-icon.tsx`, on white).
- **The charity (schema.org):** the homepage gives search engines Toynbee Hall's name, address, logo, charity number and social media accounts.
- **`/robots.txt`:** lets search engines read everything except search results, and points to the sitemap.
- **`/sitemap.xml`:** lists every published page, with dates for news and blog posts.

The live address comes from `NEXT_PUBLIC_SITE_URL` (default `https://www.toynbeehall.org.uk`). Staging keeps its own noindex header in nginx.

## On the day of the switch

1. **Google Search Console:**
   - Check the `toynbeehall.org.uk` property is verified. Domain verification by DNS carries over; an HTML-file or meta-tag check from the old site does not.
   - Submit `https://www.toynbeehall.org.uk/sitemap.xml`.
   - Use URL inspection on the homepage and a few key pages, and request indexing.
2. **Google Analytics:** the new site doesn't include the tracking tag yet. It needs the GA4 measurement ID (`G-…`), and a cookie consent banner before it can load, because analytics cookies need consent under UK rules (PECR).
3. **Link previews:**
   - Paste a few links into Teams, WhatsApp or Slack to check them.
   - Previews are cached. To refresh an old one, use the Facebook Sharing Debugger (also used by WhatsApp) and the LinkedIn Post Inspector.
4. **Over the next few weeks:** watch Search Console's Pages and Not found reports for old addresses that need a redirect in `content/redirects.json`.

## Known

- Three pairs of news posts share a title (Rent-Move-Repeat, the 2019 London Legal Walk, and "Could you change the way 1000's of Londoners fight debt?"). Search engines prefer unique titles; rename or merge them in the later page review.
