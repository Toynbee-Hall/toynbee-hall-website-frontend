# Image catalogue

`content/image-catalogue.json` lists every banner-sized photograph in `public/`: landscape images at least 1200px wide, with near-duplicates grouped together. Choose images from the catalogue instead of opening each file.

## Fields

| Field | Meaning |
| --- | --- |
| `src` | Path to use in page JSON |
| `alt` | A ready-made description; use it as alt text or adapt it to the page |
| `tags` | What the photo shows (see below) |
| `banner` | `true` if it works as a page banner. `false` marks graphics with text, logos, stock filler, and empty or awkward shots |
| `width`, `height` | Pixel size |
| `variants` | Other files that are crops of the same photo. Avoid using two of them on related pages |

## Tags

- **Who:** `people`, `staff`, `team`, `young-people`, `children`, `older-people`, `partners`
- **What's happening:** `event`, `talk`, `panel`, `workshop`, `conversation`, `celebration`, `reception`, `activity`, `volunteering`, `fundraising`, `awards`, `group-photo`
- **Venue:** `venue`, `venue-in-use` (an event happening), `venue-empty`, `lecture-hall` (wood-panelled), `ashbee-hall` (pink walls with crests), `meeting-rooms`, `community-centre`, `building`, `courtyard`
- **Topic:** `advice`, `debt`, `money`, `housing`, `research`, `policy`, `heritage`, `archive`, `art`, `play`, `east-london`, `place`
- **Kind of image:** `stock`, `detail` (close-up), `graphic`, `text`, `black-and-white`, `night`

## Choosing a banner

1. Filter to `banner: true`, then by tags. For example, `venue-in-use` with `lecture-hall` for a Lecture Hall page.
2. Don't reuse a banner, or one of its `variants`, on another page. Check with:
   `grep -rh '"src"' content/pages | sort | uniq -c | sort -rn`
3. Prefer real Toynbee Hall people and places over `stock`.
4. Venue pages show an event happening (`venue-in-use`) where a photo exists. The new meeting rooms only have empty photos so far.

## Adding images

When you add a photo to `public/` that could be a banner, add an entry: `src`, `alt`, `tags` from the lists above, `banner`, `width` and `height`. Look at the photo once, when you add it, so nobody has to open it again. WordPress media files live in `public/wp-content/uploads/` and are uploaded to the server separately (see `docs/wordpress-uploads.md`).
