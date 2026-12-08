# Brand guidelines content block inventory

`/brand-content-block-inventory/` shows the same example content as `/content-block-inventory/`, styled only with the *Toynbee Hall Brand Guidelines* (2024). It is a comparison page; the main site and the original inventory are unchanged.

- Page route: `app/brand-content-block-inventory/page.tsx`
- Page layout: `components/BrandBlockInventory.tsx`
- Block renderer: `components/BrandBlockRenderer.tsx` (supports every `ContentBlock` type; long-form paragraph links use `components/InlineLinks.tsx`)
- Live pages built with these blocks use `template: "brand"` (`components/BrandPageTemplate.tsx`). Since the page review, every reviewed page uses it.
- Styles: `app/brand-inventory.css`, scoped to `.bi` and loaded only on this route
- Example content: `content/inventory-examples.ts`, shared with the original inventory
- Examples are read from the live page data in `content/inventory-examples.ts` wherever a page uses the pattern (for example, the heritage introduction is the homepage history section, and the timeline and heritage cards come from About us), so editing a block on its page updates the style guide and both inventories. Only patterns no page uses yet (connected steps, captioned photographs, donation appeal, schedule, the orange split banner) keep sample content in that file.

## Rules taken from the guidelines

**Colour.** Orange `#F16E00`, Grey `#636466`, Navy `#175984`, Jade `#20A790`, Light Blue `#96B4DE` and Yellow `#EEB736`, plus black and white. Use them as solids or tints.

**Text colour.**

- Grey text on white or on pastel backgrounds, to reduce glare.
- Black text on orange, light blue, yellow and jade.
- White text on black and navy.
- White text on orange and jade only at 18pt (24px) or larger. Exceptions: the orange split banner uses white for all its copy, including labels and supporting text, and the full-bleed page banner sets all its copy in white on a navy shade over the photograph.

**Type.**

- Outfit throughout, with Arial as the fallback.
- Headings and subheads in Outfit Medium (500), set by `--bi-heading-weight`. The 2024 guidelines specify Light; this has since been updated.
- Subheads in navy, and small subheads and labels in navy Outfit SemiBold.
- Body copy in grey Outfit Light.
- Use bold for emphasis. Avoid italics, underlining and blocks of capital letters.
- Left-align text, turn hyphenation off, and keep names, phone numbers and dates on one line.

**Layout motifs.**

- Page banner: rendered by `BrandPageBanner` in `components/BrandBlockRenderer.tsx`, because it is page furniture, not a content block. Three styles, chosen per page with the brand page `banner` field (see `/banner-options/`), all with left-aligned text:
  - `split` (default): a short orange rule above a navy label, headline and intro on the orange tint, beside a full-height photograph running to the window edge. The copy lines up with the left edge of the page content, and its column takes 58% of the page width, leaving a little under half for the photograph.
  - `full-bleed`: for top-level pages (About us, Help and Advice, What’s on, Our Community Centre, Our research, Support us, Venue hire). The photograph fills the window and the banner is tall (88% of the window height, 560–900px), so most of the photograph shows; a navy shade behind the copy only, fading out about 480px up from the bottom, keeps the white label, headline and intro readable, with a short orange rule above.
  - `text`: for informational pages (policies, accessibility, the sitemap, consent and confirmation pages). The orange tint with no photograph.
- Client quotes (`quoteGrid`): light blue tint cards with a 4px orange top rule, an orange opening quotation mark, grey 18px quote text, and the name in navy SemiBold after a short orange rule. Three across on desktop, one per row below 900px.
- Section headings in a single colour, orange. A heading accent is joined to the heading, not set in a second colour.
- Mission statement: a white section, with an orange headline, grey text and a navy button. Solid orange was too bold and bright at this size.
- News: the lead story in a landscape card (photo beside the copy). With `"theme": "blue"`, as on the homepage, it matches the other cards: white with a fine grey line and a 4px orange top rule, a navy title and grey text; otherwise it is navy with white text, with the other stories in a sideways-scrolling row of white cards (a fine grey line and a 4px orange top rule) underneath (`HorizontalScroller`): three in view on desktop with the edge of the next showing, two on tablets and one on phones, snapping to each card, with round previous and next buttons below the row that move one screen of cards at a time and hide when every card fits. The homepage shows six stories in the row. Each card has a photo, a small date, a large title, a three-line summary and a link. Tablets show two cards per row; phones show one.
- Timeline: an orange heading, a year selector with an orange underline on the chosen year, and cards with an archive photo, a large orange date, a navy title and grey copy. The chosen card has a light blue tint and an orange top rule. Previous and next buttons are 48px navy-outlined circles.
- Homepage pathway cards are not numbered. The lead card (Advice, any card with a `theme`) is solid navy with white text; the others are white in grey cell lines with a 4px orange top rule. Each has a linear icon from `public/images/pathway-icons/` in a 56px orange roundel above the title, left aligned. Other colourways are compared at `/pathway-colour-options/`.
- Icons supplied as orange roundels show at 48px on cards.
- White headline lines on orange bands, as on the guidelines cover.
- Navy and light blue heading bands.
- Short orange rules between items.
- Pastel panels with navy SemiBold labels.
- Cell lines in tables.

**Imagery.**

- Real, hopeful photography.
- Captions that carry essential information.
- Captions on photos sit on a plain white strip.
- Galleries use a bento mosaic on a 12-column grid that repeats every six photos, with layouts tuned for one to five photos. On phones it becomes two columns, with every third photo full width.
- Exception: the page introduction uses a full-width background photograph (360–620px tall), with the orange title bands and the button on top of it. Any other text on it sits on a white strip.

**Icons.** Linear icons, housed in orange roundels.

**Logo.** The tree device and wordmark are never separated or altered, so this page uses no logo watermark, star or curved photo cutouts.

## Differences from the main site design system

This page intentionally departs from `CLAUDE.md` and `docs/website-style-guide.md` where the brand guidelines say otherwise:

- It uses Outfit SemiBold (600), loaded with `next/font` for this route only.
- It uses black, not deep slate, for text on orange, jade, yellow and light blue. Deep slate is not part of the brand palette.

**Links.** Links inside running text keep an underline, which accessibility requires. Standalone links use a short orange rule instead.

**Shared elements.** The shared site header and footer appear on this page. The header has been restyled site-wide to match it: navy type, orange underlines and rules, light blue highlights, grey cell lines and no star device. On desktop a light grey rule separates the quick links from the main sections.

## Homepage

On the `brand-guidelines-inventory` branch, the homepage (`app/page.tsx`) renders `content/homepage.json` through `BrandBlockRenderer`, with the same styles and font as this page. The content is unchanged. Each block sits in a `.bi-section` inside the page width, except the hero, the split banner and the newsletter signup, whose backgrounds run the full window width with content aligned to the page width. On desktop the split banner's panel runs to the window edge. Its photograph runs past the page content's edge, up to a wider 1680px banner width (`--split-max`), and fades slowly towards the window edge, so on wide screens the banner still reads as full window width. On smaller screens the photograph sits above the panel without the fade. The hero's heading (“Toynbee Hall”) is visually hidden with `headingHidden`, so it still gives the page its `h1`, and the hero carries the four “I am looking for…” pathways (Advice, Community activities, Research and policy, Venue hire) as translucent liquid glass panels across the foot of the video (`pathways` on the hero block): white icons, titles and descriptions on a blurred, lightly tinted glass with a bright top edge, over a deep slate fade. The separate pathway card grid was removed, and the video pause button moves to the top right below the header. The mission statement and the newsletter signup were removed from the homepage after the December 2026 review. The heritage introduction above the latest news is a full-window `reportChapter` (`"id": "heritage"`, `"theme": "yellow-tint"`), the same large, bold layout as the Our impact chapters: a big navy headline, the year 1884 as the outlined chapter number, and the pencil-style engraving of the Hall as it opened (`"imageStyle": "drawing"`), shown larger with its white paper blended into the yellow so it reads as printed on the page, which suits the layout better than a photograph. This was option B of four mock-ups made in Pencil. The yellow band breaks up the white sections between the mission statement and the news; its button opens the full chronology. `app/page.tsx` lists `reportChapter` among the blocks that run the full window width. The hero plays a muted, looping background video (`"video"` on the hero block, `public/video/home/toynbee-hall-hero-2026.mp4`, the December 2026 website strip, re-encoded from the 78 MB 1080p master to 720p without sound: an AV1 WebM of about 5 MB in `sources` for browsers that can play it, and a 6.4 MB H.264 MP4 for the rest), with the courtyard photograph as its poster and fallback; a pause / play button sits at its bottom right, and visitors who prefer reduced motion see the photograph. As on the reference sites (debtfreeadvice.com, londonsairambulance.org.uk), the hero fills the screen (`100svh`) and runs up behind the site header: the homepage renders `<SiteHeader overlay/>`, which fixes the header over the hero with white links on a deep slate fade to transparent, then fades to a white header once the hero has scrolled under it or the mobile menu is open. The solid header compacts to one 72px row (64px on phones): the quick links drop out, Donate and search sit at the end of the main navigation, and the badge is replaced by a 48px crop of the same badge (42px on phones), zoomed in to its solid orange centre and white tree, because the ring text cannot be read at that size. The quick links carry small orange line icons (a briefcase for Careers, a bar chart for Our impact and a speech bubble for Contact us). Every brand button linking to a section on the same page (`href` starting `#`) shows a downward arrow. Above the funders and partners, an Awards and recognition `cardGrid` (`"id": "awards"`, centred, `imageStyle: "photo"`, `"layout": "scroll"`) gives one card per 2026 awards scheme, taken from the News and Blogs posts, in a single row that scrolls sideways like the latest news: a tall photograph from the ceremony (or of the team, for shortlistings), cropped around faces with `focalPoint`, the outcome and year as the card label, the categories as its description, and a link to the post. The partner logos are listed alphabetically by organisation name (ignoring a leading “The” or “Funded by”). The venue feature is framed in a grey cell line, as in the inventory examples, and the first hero heading renders as the page `h1` (`pageTitle` prop). The Outfit font for both routes is defined in `app/brand-font.ts`. To vary the rhythm down the page, the partner label is centred, and sections below the hero are revealed on scroll using CSS scroll-driven animation: sections rise 72px as they fade in over a fixed 240px of scrolling, cards, stories and quotes follow one after another on desktop, and split banner and image feature photographs slide in from their own side with the copy from the other. The reveal is skipped when the visitor prefers reduced motion or the browser lacks support.

## Brand page template

Pages with `"template": "brand"` render through `components/BrandPageTemplate.tsx`. The 15 pages that used the standard template were moved to it as well; their scraped intros were replaced with a short opening line from each page’s own wording, pages without a photograph take the section fallback from `content/page-banner-images.json`, and informational pages (Advice FAQs, General Advice, Our supporters, Our commitment to our supporters, Gift Aid) use the text banner. Each one opens with the brand page banner (title, intro and a required `image`, with an optional `eyebrow` and an optional `banner` style: `split`, `full-bleed` or `text`), followed by the page's blocks rendered by `BrandBlockRenderer`. The banner's tint runs the full window width. Blocks sit in `.bi-section` wrappers, which are shared with the homepage. The newsletter signup also runs full width. Brand pages have no sidebar and no closing page call to action. The page banner always keeps its text on the left, where visitors look first: in the split style the photograph sits on the right, and in the full-bleed style the copy sits at the lower left of the photograph. As on the homepage, the mission statement is centred, blocks with `"align": "center"` centre their headings (About us: values and Explore Toynbee Hall; Help and Advice: the service cards, client quotes and the closing callout), and sections rise into view on scroll.

`/about-us/` (`content/pages/about-us.json`) uses it, with the same live-site wording and links, in this order:

1. Full-bleed page banner with a staff day photograph
2. Mission statement, introducing "Our vision" and linking to the impact report
3. Two-photo gallery
4. Rich text for "Our mission"
5. Values cards
6. Timeline of all 58 events from the Explore Toynbee Hall timeline (1874–2014), in date order. 53 have archive photographs: eight in `public/images/heritage/` and 45 in `public/images/heritage/timeline/`, copied from the Explore Toynbee Hall site build (`toynbee-eleventy/_site/assets`), with alt text written for each. Five are text only: 1911 Attlee has no image on Explore; the 1928 Amelia Earhart and 1967 Gatehouse photos carry Getty Images and Alamy watermarks; and the 1939 Citizens Advice and 2014 Heritage Lottery Fund images are logos, which the landscape crop would cut off. Link labels for videos and booklets that the cards cannot show were left out.
7. Heritage stories cards, the same as the inventory example
8. Card collection for "Explore Toynbee Hall"
9. Download list for the annual report
10. Newsletter signup
11. Enquiry form

The values block also feeds the inventory's values example.

`/free-advice/` (`content/pages/free-advice.json`) also uses the brand template. Its blocks are, in order:

1. Audience pathways cards, with the advice icons
2. Orange eligibility panel for City of London residents
3. "How to get advice" cards
4. Link list
5. Client quotes for "Our advice is always free and confidential"
6. Light blue callout to contact the advice team

Its first card grid, info panel, link list and client quotes feed the inventory examples, so keep them in that order. The plain quote example uses the second client quote.

Rich text paragraphs and list items are 18px.

## Interactive report

`/about-us/our-impact/` (`content/pages/audit-0382-our-impact.json`) previews the forthcoming impact report as a scrolling, animated report, built from three brand-only blocks (`reportContents`, `reportPillar` and `reportChapter`; see `docs/content-block-inventory.md`):

1. Full-bleed page banner with the whole team in front of the Hall
2. Sticky contents bar with a reading progress line
3. Numbered chapters (01–11) under three orange, jade and navy pillar bands: Advocate (money, housing, health, rights), Bring people together (older people, children and families) and Champion change (disability rights, young people), then Together and National recognition
4. A gallery of award photographs, a closing thank you, past reports, annual reports and the newsletter signup

The animations are scroll-driven CSS (`animation-timeline: view()`), except the count-ups and the current-chapter marker, which use a small amount of script. Every animation is skipped when visitors prefer reduced motion or the browser lacks support, leaving the finished layout. Text colours follow the brand rules: white headlines and black copy on the orange and jade bands, white on navy, and navy or grey on the pale tints.

## Our strategy

`/about-us/our-strategy/` (`content/pages/our-strategy.json`) follows Our impact's bigger, bolder report layout after the December 2026 review: a full-bleed banner, a sticky “In this strategy” contents bar, then full-window chapters with less imagery and more of the strategy itself. Why we’re here (white, 1884 outline number, the 1904 residents photograph and a highlighted line from the founding idea), Today (blue tint, the all-staff photograph), the purpose statement as an orange pillar, Our beliefs as a ruled list on yellow, the values cards, the scroll-told model for change (`changeModel`), The difference we want to see as a ruled list, How we will create impact as four connected steps on orange tint, and How we’ll know we’re making progress on blue tint, followed by the previous strategy and the newsletter signup. The model for change follows the Our Playbook Keynote (content and diagram only; its styling is not on brand): the A, B and C orange letter roundels for Advocate, Bring people together and Champion change load in a line, move into a circle, Listen and Learn pop into the cycle in outlined roundels, and Lasting social change appears in the middle. Why we’re here also carries the Playbook’s Samuel Barnett quote. How we will change and Team Toynbee were removed earlier; Team Toynbee now sits on Careers.


## Donate

Following the Breast Cancer Now donate page that Lizzie liked, Donate opens with a quick `donationForm` panel so giving takes a few clicks: a photo beside a white panel in an orange tint frame, a one-off/monthly toggle in navy, three suggested amounts as large navy-outlined buttons with an impact line for the chosen amount, an own-amount field, a Gift Aid line that shows what 25% adds, and an orange Donate button with white SemiBold text to match the header. The button hands over to the secure payment page with the amount and frequency in the address. The page then explains why giving matters, gathers every other way to give in one “More ways to give” card grid (post, bank transfer, PayPal, a gift in your will and fundraising), and closes with the fundraising team's details and a navy appeal that jumps back to the form.

The impact lines reuse amounts from earlier Toynbee Hall appeals and should be confirmed by the fundraising team. Prefilling the amount on the payment page, and Apple Pay or Google Pay, depend on the donation provider.
