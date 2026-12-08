# Live content check (7 December 2026)

A check that the content of every live page has been carried over, and that every page uses the brand design and content blocks.

## How it was checked

The live site now shows a "One moment, please…" bot check to scripts, including its WordPress API, so it can't be crawled again. The check used the copy of the live content saved by the 9 November import (commit `6f90858`, 569 pages). Each live page was matched to its current page by address, alias or redirect. Then its sentences, headings, contact details, prices, links and images were compared with the current page. Changes made on the live site after 9 November are not covered.

## Results

| Pages | Result |
|---|---|
| 368 news and blog posts, 22 events, 29 listings, 2 reports | Complete. The only differences are the "— Toynbee Hall" title suffix and images converted from PNG to JPG. |
| 82 designed pages (brand template) | Rewritten in the page review, so most wording differs on purpose. The facts, headings, links and images were checked one by one. Everything is covered or was left out on purpose (see `page-review-follow-ups.md`), except the two gaps fixed below. |
| 24 live addresses with no page | Test, login, membership and sample pages, plus four pages merged elsewhere, which redirect. None need carrying over. |
| 34 training resources (`/training-resources/…`) | **Not complete.** The live pages hold a document or video that was never captured, and the files aren't in the media backup. Each page shows only its title, a thumbnail and a "View the original resource" button that links to the same address on the live site. After launch that address will be this page, so the button will loop. |

## Fixed in this check

- **Accessibility statement:** added the Recite Me section from the live page (translation into 103 languages, text to speech, colour and text size, text-only view and reading ruler), as the toolbar is back on the site.
- **Summer evening receptions:** added the "Trusted by organisations in every sector" logo strip from the live page, as on the other venue pages.
- **Event and resource pages:** these 58 pages still used the old orange header and the older renderer. They now use the brand split banner, breadcrumbs, brand content blocks and a white side panel for event details or downloads, like the news stories.
- **Event titles:** removed " - Toynbee Hall" from four event titles.

## Hidden for now (8 December 2026)

- **Training resources:** the 34 pages are set to `"hidden": true`, and their addresses redirect temporarily to `/free-advice/` (reason `hidden` in `content/redirects.json`), and they are removed from the `/training-resources/`, `/resource-cat/…` and `/resource-types/…` listings. To bring one back, add its file as a download (or a video embed for the interviews and panel discussion), remove `"hidden"` and its redirect, and add it back to the listings.
