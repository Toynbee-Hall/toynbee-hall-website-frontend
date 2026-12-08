# Search engines and link previews (8 December 2026)

## What the site does

Every page sets its own details from its page record, in `content/seo.ts`:

- **Title:** "Page title | Toynbee Hall". The homepage keeps "Toynbee Hall | For a fairer future since 1884".
- **Description:** the page intro, cut to about 160 characters, without the "… Read more" left from imported excerpts.
- **Canonical address:** the page's own address, without a trailing slash, as the site serves it. Old addresses ending in a slash redirect permanently to it.
- **Link-preview cards (Open Graph and X):** the title, description and page photograph, which chat apps, email and social media show when someone pastes a link. Pages without a photograph use the building and courtyard photo from the homepage. News and blog posts are marked as articles, with their date and category.
- **Pages kept out of search:** pages marked `noindex`, the 404 page and search results. The style guide and block inventories are internal references, so they aren't listed either, and the footer doesn't link to them. Their addresses still work: `/style-guide/` and `/brand-content-block-inventory/`.
- **Icons:** the orange badge as the browser tab icon (`app/icon.png`) and the iPhone home-screen icon (`app/apple-icon.tsx`, on white).
- **The charity (schema.org):** the homepage gives search engines Toynbee Hall's name, address, logo, charity number and social media accounts.
- **`/robots.txt`:** lets search engines read everything except search results, and points to the sitemap.
- **`/sitemap.xml`:** lists every published page, with dates for news and blog posts.

The live address comes from `NEXT_PUBLIC_SITE_URL` (default `https://www.toynbeehall.org.uk`). Staging keeps its own noindex header in nginx.

## On the day of the switch

1. **Google Search Console:**
   - The `toynbeehall.org.uk` property is verified by a DNS TXT record, so it stays verified after the switch (see `docs/go-live-server-switch.md`).
   - Submit `https://www.toynbeehall.org.uk/sitemap.xml`.
   - Use URL inspection on the homepage and a few key pages, and request indexing.
2. **Google Analytics (GA4, `G-4YEMFBFJ39`, the property the old site used through ExactMetrics):**
   - It loads only after a visitor accepts analytics cookies in the banner. Rejecting is one click and deletes any `_ga` cookies.
   - It only runs on www.toynbeehall.org.uk and toynbeehall.org.uk, so staging and local copies send nothing. It can't be tested end to end until the switch.
   - After the switch, accept cookies on the live site and check Reports, then Realtime, in GA.
   - Settings are in `site.analytics` in `content/site.json`; the code is `components/CookieConsent.tsx`.
   - Expect lower visitor numbers than the old site recorded, because only people who accept are counted.
3. **Link previews:**
   - Paste a few links into Teams, WhatsApp or Slack to check them.
   - Previews are cached. To refresh an old one, use the Facebook Sharing Debugger (also used by WhatsApp) and the LinkedIn Post Inspector.
4. **Over the next few weeks:** watch Search Console's Pages and Not found reports for old addresses that need a redirect in `content/redirects.json`.

## Known

- Three pairs of news posts share a title (Rent-Move-Repeat, the 2019 London Legal Walk, and "Could you change the way 1000's of Londoners fight debt?"). Search engines prefer unique titles; rename or merge them in the later page review.
