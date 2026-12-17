# Toynbee Hall content block inventory

This inventory describes the reusable page patterns needed to build out the Toynbee Hall website. It is based on the live site’s homepage, advice, community, research, news, fundraising, contact and venue content, with layout inspiration from Girls Who Code, Second Harvest Foodbank and CARE.

The reference sites inform information hierarchy and content arrangement only. All Toynbee Hall blocks must follow [`website-style-guide.md`](website-style-guide.md) and [`design-tokens.json`](../content/design-tokens.json): Outfit typography, approved Toynbee Hall colours and logo, prescribed spacing, contrast, focus states, 44px touch targets, meaningful image alt text, and responsive one-column layouts on narrow screens.

## Page structure

Use a small number of page templates composed from these blocks:

- **Homepage / campaign landing:** hero, prominent audience pathways, mission or impact, selected stories or events, and a clear action.
- **Service detail:** page introduction, eligibility or scope, service information, step-by-step access, related services, and contact/action.
- **Community or activity page:** introduction, activity/programme cards, schedule, audience/access details, and contact.
- **Research or publication page:** introduction, method or themes, selected reports, downloadable resources, impact, and collaboration CTA.
- **News, events or resource listing:** listing introduction, filters/search where useful, repeated cards, pagination or load-more.
- **Article or story:** title and metadata, lead image, long-form content, quotes/media, related stories, and onward action.
- **Venue page:** venue overview, space cards, facilities/access information, image gallery, testimonials, and enquiry CTA/form.
- **Contact or enquiry page:** contact routes grouped by purpose, location details, and a suitable enquiry form where needed.

The shared header, navigation, footer and standard page banners are part of the template. The standard template uses the framed photograph banner for both full-width and sidebar layouts; no page currently uses it, since the former standard pages now use the brand template. Brand pages (`"template": "brand"`) choose one of three banner styles with the page-level `banner` field: `split` (default), `full-bleed` for top-level pages and `text` for informational pages without a photograph. The split and text banners sit on the orange tint by default; set `"bannerTone": "cream"` for the cream tint. Use both so the site has a mix: cream on the research and campaign pages, the community activity pages (Let us Play, LinkAge Plus), every news story, event, resource and listing, and every text-only banner (policies, the sitemap and confirmation pages, with navy text); orange on the advice, venue hire, support us and about pages. The half-orange, half-photograph banner is available further down a page as the `splitBanner` block. Main content aligns to the left gutter; supporting information sits to the right on desktop and stacks below on mobile.

## Reusable blocks

### 1. Hero / page introduction

**Use for:** Homepage, section landing pages, service pages, campaigns and venue pages.

**Content:** eyebrow or category, heading, short introduction, optional primary and secondary links, optional contextual image or video poster, image alt text, optional caption.

**Variants:** The homepage sets `"variant": "full-bleed"` on its `hero` block for a full-width photo with a localised orange gradient behind the white heading. Standard page introductions use the shared `PageBanner` and their template selects the layout. See the visual examples at `/style-guide/#banners`.

**Background video:** On the homepage and brand pages, a `hero` can add `"video": { "src": "/video/…/clip.mp4", "type": "video/mp4" }` for a muted, looping background video (rendered by `components/HeroVideo.tsx`). The hero `image` is required alongside it: it is the poster and the fallback, shown until the video plays, if it fails to load, and when the visitor prefers reduced motion or has Save-Data on (the video is then only downloaded if they press play). The video is decorative (`aria-hidden`), so the image keeps the alt text. A 44px pause / play button sits at the top right of the banner (bottom right on the full-screen homepage hero, where the overlay header takes the top). Keep clips short (10–20 seconds), silent, without burnt-in text, and compressed to roughly 5–10MB at 720p or 1080p.

### 2. Audience pathway / service card grid

**Use for:** “I’m looking for…” homepage choices, advice topic navigation, community programmes, ways to support, research themes.

**Content:** section heading and intro; cards with title, short description, optional image/icon, audience label, and destination link.

**Layout inspiration:** Girls Who Code’s clear program pathways and Second Harvest’s three immediate routes into support, volunteering and partnership. Keep Toynbee cards on white or approved pale tints with navy headings and consistent link treatment.

The homepage uses `"variant": "pathways"` for solid deep slate cards with white copy. Set a card’s `theme` to `"orange"` to highlight that route in logo orange.

### 3. Image-and-text feature

**Use for:** Explaining a service, programme, historic venue or community project.

**Content:** heading, concise copy, image and alt text, optional caption and action. The image can sit to either side.

**Editorial variant:** use `"variant": "editorial"` with one contextual photo and short copy. A smooth white curve cuts into the photo at the edge nearest the copy. Check that the subject remains visible at narrow widths.

The image-and-text, card grid, news list and rich text blocks support an optional `headingAccent` at the end of the heading. Use it for a short phrase in a large heading on white. The shared section heading adds an orange rule beneath the text.

### 4. Image with caption / gallery

**Use for:** A single documentary image, a project photo sequence, event photography or venue imagery.

**Content:** one or more images with meaningful alt text, an optional descriptive caption and credit where required. Use varied photos from Toynbee Hall’s live site and photo collection. Galleries should keep images in an editorial order and provide keyboard-accessible controls if interactive.

### 5. Impact statistics

**Use for:** Impact, annual reports, programme outcomes and fundraising.

**Content:** section heading/context; repeated metric value, label and optional explanatory sentence; optional source/report link and supporting image.

**Layout inspiration:** the prominent, contextualised impact figures on Girls Who Code and Second Harvest. Numbers must retain their timeframe and source; do not publish unsupported or context-free figures.

### 6. Story or campaign feature

**Use for:** A featured news item, campaign, participant story or fundraising appeal.

**Content:** category, large headline, short summary, real contextual image and alt text, optional date, CTA. Use white text on the solid orange editorial surface.

### 7. Card collection / related links

**Use for:** Related pages, service options, venue spaces, team members, reports and secondary routes.

**Content:** optional section heading and intro; repeated card with title, short description, optional image, metadata and link. Support a featured first card where content hierarchy calls for it.

### 8. News, story or event listing

**Use for:** News and blogs, upcoming events, case studies, reports or resources.

**Content:** heading/intro; cards with category, title, summary, date, image/alt, destination; optional “view all” action. Listing pages may add category filters, keyword search and pagination when the volume warrants them. The controls must have labels, keyboard support and a clear empty state.

### 9. Quote / lived-experience testimonial

**Use for:** Participant, volunteer, supporter, partner or venue feedback.

**Content:** quote text, named or appropriately anonymous attribution, role/context, optional portrait and alt text.

**Presentation:** use the blue-tint treatment for a supporting testimonial. Set `"variant": "editorial"` for a short pull quote with an orange rule and decorative opening quotation mark. Enter the quote as plain text, with attribution in its own field. Use approved content and attribution. To show several quotes together, use the `quoteGrid` block: each quote sits on a card with the person’s name underneath.

### 10. Rich text / long-form article

**Use for:** Explanatory content, policies, service details, news articles and history.

**Content:** ordered headings, paragraphs, lists, inline links, optional emphasis, and optional inline media/caption. Preserve heading order, readable line lengths and short paragraphs. Keep body copy at least 16px.

### 11. Numbered process / “How to get help” steps

**Use for:** Advice access, referrals, appointments, applications, fundraising instructions and venue booking.

**Content:** section heading and intro; ordered steps with number, short title, description, optional contact/action, and optional time expectation.

**Presentation:** use the numbered layout for detailed instructions. Set `"variant": "connected"` for a short sequence of two or three steps. Each step can use an optional decorative `icon` image path. A circular number fills in when no icon is supplied. Steps stack on narrow layouts.

### 12. Eligibility, scope and important information

**Use for:** Advice pages, programme pages and events where visitors need to know who can use a service, what is covered, and what is outside scope.

**Content:** heading; concise eligibility criteria, included topics, exclusions or limitations; related route for people who cannot use the service.

**Presentation:** use a clearly titled pale-tint or navy information feature as appropriate. Never communicate eligibility or urgency through colour alone.

### 13. Callout / action panel

**Use for:** Important next steps, contact details, urgent routing, donations or partnership invitations.

**Content:** heading, short body, one primary link/button and optional secondary link/contact method.

**Presentation:** existing orange-tint callout or navy information panel. Keep one clear primary action and use the guide’s button contrast rules.

### 14. Contact details / contact routes

**Use for:** General contact, service-specific contact, press, fundraising, research and venue enquiries.

**Content:** heading or team/service name; address, phone, email, opening times; optional short guidance; map/directions link.

**Behaviour:** phone and email should be actionable links. Group by the visitor’s reason for contacting Toynbee Hall rather than presenting one undifferentiated list.

### 15. Schedule / timetable

**Use for:** Community Centre activities, LinkAge Plus, recurring groups and events.

**Content:** date range or “updated” date; days/times; activity; intended audience or age group; location; booking requirement and contact.

**Presentation:** use a semantic table. On narrow screens the table scrolls within its own container and stays within the page gutter. Link to the published timetable when structured schedule content is unavailable.

### 16. Venue / facility card and gallery

**Use for:** Lecture Hall, Ashbee Hall, meeting rooms and other bookable spaces.

**Content:** space name, description, capacity, facilities, access information, images with alt text, availability/enquiry link. A gallery can optionally include captions and controls with accessible names.

### 17. Download / report / resource list

**Use for:** Research library, annual and impact reports, policies, advice leaflets and historic resources.

**Content:** resource title, summary, type/file format, file size if known, publication date, accessible download link; optional topic/category.

**Behaviour:** clearly identify downloads and their format. Where a PDF is essential, include a short HTML summary or equivalent key information on the page.

### 18. Accordion / expandable detail

**Use for:** Long contact directories, FAQs, detailed terms or secondary service information.

**Content:** concise question/label and answer body. Use native disclosure semantics or equivalent keyboard-accessible controls, announce expanded state, and keep essential warnings and primary actions visible outside collapsed content.

### 19. Donation or fundraising appeal

**Use for:** Donate, fundraising and campaign pages.

**Content:** impact-led heading and explanation, optional supported-by-giving statistics, clear donate action, alternative ways to give, and privacy/supporter information.

**Behaviour:** if a donation form is embedded, make gift frequency and amount clear (the `donationForm` block does this before handing over to the payment page), label every field, and provide an accessible confirmation/error state. Keep payment handling with the approved donation provider.

### 20. Newsletter signup / enquiry form

**Use for:** Newsletter subscription, venue enquiries, contact requests, partnership enquiries and volunteering interest.

**Content:** heading, purpose and expectations, labelled fields, required/optional indicators, privacy notice, submit action and success/error states. Use only fields needed for that request.

**Behaviour:** forms require a real submission destination and accessible validation; a decorative or non-submitting form is not production-ready.

### 21. Related content / next steps

**Use for:** End of articles and service pages, helping people continue to another suitable route.

**Content:** a small, curated set of relevant links/cards, optional heading, and a single primary CTA. Avoid repeating the whole site navigation.

## Common content fields

Where relevant, blocks should use structured fields rather than custom markup:

- `type` and optional `theme` limited to approved design tokens/patterns.
- `heading`, optional `eyebrow`, and concise `body` or structured text.
- Links as `{ label, href }`; avoid unlabeled destinations.
- Media as `{ src, alt, caption }`, with empty `alt` only for decorative imagery. Add `"focalPoint": "50% 25%"` (a CSS object-position) when a cropped image would cut off faces; set it so the crop centres on people’s faces.
- Repeated items in ordered arrays, preserving the editorial order.
- Optional dates, categories, audience labels, metadata and source links where the block needs them.
- Explicit accessible labels and field descriptions for interactive controls.

## Suggested build order

1. **Core:** hero, rich text, card grid, image-and-text, quote, callout, link list, contact details.
2. **Service and community:** numbered steps, eligibility/information panel, schedule, FAQs/accordion.
3. **Publishing and impact:** story/news cards, listing, statistics, download list, related content.
4. **Conversion:** venue space/gallery, donation appeal, newsletter and enquiry forms.

### Implemented block types

| Block `type` | Inventory pattern | Notes |
|---|---|---|
| `hero` | 1. Hero / page introduction | The homepage uses `"variant": "full-bleed"` for white text over a photo gradient. Optional `video` (`src`, `type`) adds a muted looping background video on brand renders, with `image` as its poster and fallback. Set `"headingHidden": true` to keep the heading for screen readers and search only; the homepage does this. Add `pathways` (`label` and card `items`, as in `cardGrid`) to show the cards as translucent “liquid glass” panels across the foot of the video or photograph, under the visible label, with a deep slate fade behind them for legibility; four across on desktop and two by two below 900px, where the descriptions drop out. The homepage uses this for “I am looking for…”. Add `assistant` (the `siteAssistant` wording, without the heading, intro or suggestions) to show the assistant in place of the pathways: a compact white bar over the video (`inputLabel`, the question box and Ask) that opens as a dialog in the middle of the screen, with a close button (`closeLabel`) and, once a question has been asked, the `followUpPlaceholder` in the question box, the conversation and the small print, with the card titles as its suggestions (each asks “I’m looking for …”), unless the `assistant` lists its own `suggestions` (text, or `label` and `question`); the homepage lists its own, with “I want to donate” in place of Research and policy. The pathway cards stay as the fallback: they show until `/api/assistant` reports the assistant available, without JavaScript, and again under the error if an answer fails. The homepage does this. |
| `cardGrid` | 2. Audience pathway / service card grid | Optional intro, in-page `id`, numbering and approved tint `theme` per card. Set `columns` to 2 or 3 for an explicit desktop arrangement and `imageStyle: "icon"` for compact graphics. Values and strategy cards can omit links. On brand pages and the homepage, set `"align": "center"` to centre the heading and intro above the cards. Set `imageStyle: "logo"` on brand pages and the homepage for white cards that each open with an organisation’s logo or badge on a white plate. Set `imageStyle: "photo"` for the same white cards opening with a 5:4 landscape photograph; use `focalPoint` on each image to keep faces in view. Set `"layout": "scroll"` for one row of cards that scrolls sideways with previous and next buttons, like the homepage news row; the homepage awards use photo cards in a scrolling row. A card without a link can open longer text, such as a trustee biography, in a pop-up from a button with `more` (`summary` and `paragraphs`), as on Our team. The pop-up repeats the card's photo, `meta` and title. Set `"showWith": "assistant"` to show the grid only while the homepage hero’s assistant is showing in place of its pathway cards (the homepage “Explore what we do” cards under the hero); otherwise it stays hidden so the cards don’t appear twice. |
| `imageText` | 3. Image-and-text feature | Image left or right. Optional `editorial` variant and `headingAccent`. |
| `splitBanner` | Split banner (orange and photograph) | Half orange panel with a white heading, deep-slate label and body, logo watermark and an optional white action, beside a photo. Set `"theme": "navy"` for a navy panel with white copy (used for the heritage introduction). On the homepage and brand pages, `"theme": "yellow"`, `"orange-tint"` or `"blue-tint"` gives a yellow, orange or blue tint panel with a navy heading and grey copy, `"theme": "light-blue"` a light blue panel with a navy heading and deep slate copy, and `"theme": "white"` a white panel inside the page width with a navy heading, grey copy and the photograph set in the page at its own proportions (no crop or fade). The homepage history banner uses `"white"`. Set `imagePosition` to `"left"` to swap sides. |
| `statement` | Mission statement (logo orange) | White copy and an optional white action. |
| `newsList` | 6/8. Story feature and news listing | Use `"variant": "editorial"` for a full-width lead story and action buttons. Set the lead item’s `theme` to `"orange"` for the orange panel. On brand pages the stories after the lead scroll sideways with previous and next buttons, so the row can hold six or more. |
| `quote` | 9. Quote / testimonial | Optional `editorial` variant for pull quotes. |
| `quoteGrid` | 9. Client quotes | Two or more short quotes side by side (three per row on desktop, one per row on smaller screens), with optional `eyebrow`, `heading` and `intro`. Each item has a `quote`, the person’s `name` underneath, and optional `detail` (role or service) and `image` (portrait). Use approved quotes and names, or an appropriately anonymous description. On brand pages, `"align": "center"` centres the heading and intro. |
| `richText` | 10. Rich text | |
| `callout` | 13. Callout / action panel | On brand pages, `"align": "center"` centres the panel, its copy and its action. |
| `linkList` | 7/21. Related links | |
| `newsletterSignup` | 20. Newsletter signup | Labelled fields and privacy notice. With `list` (a key in `newsletter.lists` in `content/site.json`), the details go to `/api/newsletter`, which records the consent wording, time, page, IP address and browser on the Dotdigital contact and adds it to that list; the form then shows `successMessage`, or `failureMessage` if it fails. Fields named `email`, `firstName` and `lastName` are sent. A hidden field catches spam bots. Rendered by `components/NewsletterSignup.tsx`. Otherwise use an approved `action` or a `fallbackLink` to another form. |
| `siteAssistant` | “I’m looking for…” assistant | A blue tint panel where visitors type what they’re looking for, or pick one of the `suggestions`, and Toynbee Hall’s CustomGPT agent answers with links to the pages it used (“Where to find out more”). The conversation carries on until `restartLabel` is pressed. Questions go to `/api/assistant` (`app/api/assistant/route.ts`), which keeps the API key on the server: set `CUSTOMGPT_API_KEY` (and optionally `CUSTOMGPT_PROJECT_ID`, otherwise the account’s first agent) in `.env.local` locally or `.env` on the server. Without the key it shows `failureMessage`. Keep the `disclaimer` saying answers are AI-written. Rendered by `components/SiteAssistant.tsx`; the homepage uses it under the hero. |
| `formEmbed` | 20. Forms (other services) | A form from another service, such as Microsoft Forms. By default a blue tinted panel, like the enquiry forms, lists what the form asks for (`asks`, with orange markers) and a `note` (such as how long it takes), then a navy button (`link`) that opens the form in a new tab, with an optional `privacy` link. Embedding the form looked poor: it scrolled inside the page and brought its own theme and fonts. `"display": "frame"` still shows `src` in a frame (`height` in pixels, default 900, at most 85% of the screen height), with `link` and `privacy` under it. `title` names the frame. Used for the LinkAge Plus referral form and the City Advice request for help. |
| `enquiryForm` | 20. Enquiry form | Labelled text, email, phone, date, select, checkbox and textarea fields. The `intro` above the form can have several paragraphs (separated by a blank line), and `introLinks` turn phrases in it into links. Select `options` can be `{ "label", "value" }` to show friendlier wording than the value sent. With `hubspot` (`portalId`, `formId`, `region` from the HubSpot embed code), the answers go to that HubSpot form, with the page address and title. Field `name`s must be the HubSpot internal names. `hubspot.consent` adds the processing notice above the button and an optional marketing tick box. The form is then replaced by `successMessage`, or shows `failureMessage` if sending fails; both take focus. A hidden field catches spam bots. Rendered by `components/EnquiryForm.tsx`. With only a `fallbackLink`, the local fields are read-only and the link opens the live form. |
| `logoGrid` | Funder and partner logos | `label` names the section when there is no visible heading. |
| `longForm` | 10. Rich text / long-form article | Ordered headings, paragraphs with inline links, lists, images and pull quotes. |
| `imageGallery` | 4/16. Image with caption / venue gallery | Responsive image grid; every image includes alt text, optional caption and credit. Five images show as four tall tiles (good for portrait photos) over one full-width image. |
| `impactStats` | 5. Impact statistics | Values include a label and optional context/source link. |
| `steps` | 11. Numbered process | Optional `connected` variant and decorative `icon` per step. Connected steps sit three to a row on wide screens, or four in one row when there are exactly four. |
| `infoPanel` | 12. Eligibility and important information | Blue, orange or jade tint; text remains explicit and understandable without color. |
| `contactRoutes` | 14. Contact details / contact routes | Clickable email and phone routes, address and opening hours. Each contact is a white card with an orange top rule, up to three across, with its optional `link` at the foot of the card. |
| `schedule` | 15. Schedule / timetable | Semantic table that scrolls horizontally on small screens. |
| `resourceList` | 17. Download / report / resource list | Two columns (one on phones). Optional cover image, file format, size and publication date; items without a `cover` show a default cover: a line icon and the file type on a tint, worked out from `format` and then the link (PDF on orange, Word on blue, spreadsheet on jade, video on yellow, audio on blue, and anything else as a web page on jade). The icons are in `public/brand/file-types/`. |
| `accordion` | 18. Accordion / expandable detail | Native `<details>` and `<summary>` disclosure controls. |
| `timeline` | History timeline | Milestones on a horizontal rail that people can swipe, scroll or step through with previous/next buttons, a year selector or the arrow, Home and End keys. The year selector shows each distinct `date` once and jumps to that date's first milestone, so long timelines with repeated years stay manageable. Each item has a `date` (with an optional machine-readable `dateTime`), `title`, `body` and optional `image`; add a `link` to the full chronology. The previous and next buttons sit at the bottom right, beside the position count and link, to match the sideways-scrolling card rows. Rendered by `components/Timeline.tsx`; without JavaScript it remains a scrollable list. |
| `virtualTour` | 3D virtual tour | A heading, optional `eyebrow` and `intro`, then a wide `image` of the space with a navy shade, a "3D virtual tour" tag, a large pulsing orange badge and "Step inside in 3D". Clicking it loads the tour at `tourUrl` (a Matterport share link) in the page, so nothing loads from Matterport until then; without JavaScript it is a link to the tour. `tourTitle` names the tour frame for screen readers. A link underneath opens the tour in a new window. Used on Venue hire, the Lecture Hall, the Ashbee Hall and Christmas parties. |
| `map` | Location map | A heading, optional `eyebrow`, `intro`, `address` lines and `link` beside an OpenStreetMap embed centred on a marker at `latitude` and `longitude` (no cookies or API key). `mapTitle` names the map for screen readers. Stacks below 900px. Used on Visit Us. To show an area instead of a point, add `outline` (`[latitude, longitude]` pairs in order): the map becomes a still OpenStreetMap map with the area outlined in red (`--map-boundary`, used only for map boundaries), a key named by `outlineLabel` and the OpenStreetMap credit. Used for the City of London Square Mile on the City Advice page. |
| `donationAppeal` | 19. Donation or fundraising appeal | Impact copy and primary/secondary links; payment remains with the donation provider. |
| `donationForm` | 19. Donation or fundraising appeal | Brand pages only. A quick “Donate now” panel beside an optional photo in an orange tint frame, after Breast Cancer Now’s donate page. A one-off/monthly toggle (`frequencies`, each with its own `amounts`, `defaultAmount`, `legend` and `submitLabel`), suggested amounts as large buttons with an `impact` line each, an own-amount field (£1 or more), a `giftAid` line showing what 25% adds, and an orange Donate button that matches the header. `{amount}` and `{withGiftAid}` in `submitLabel` and `giftAid` are filled in as the donor chooses. On submit the donor goes to `action`, the secure payment page, with `amount` and `frequency` added to the address (or the amount alone as a frequency's `amountParam`, such as Blackbaud's `onetimeamt`); payment stays with the donation provider. Without JavaScript it is a plain GET form. Rendered by `components/DonationForm.tsx`. Used at the top of Donate. |
| `donationEmbed` | 19. Donation or fundraising appeal | Brand pages only. The donation provider's own secure form embedded in the page, under a label, heading and intro, up to 760px wide. Only Blackbaud (Raiser's Edge NXT standard donation forms) is supported: `blackbaud` holds the standard form embed code's values, `envId` and `zone` (the loader script's `data-envid` and `data-zone`), `formId` (`data-blackbaud-standard-form-id`) and optional `environment` (`data-svc-id`, default `renxt`). Blackbaud's Online Giving loader script (`og-web-loader`) is added once with next/script, only on pages with this block, and the form is drawn again after client-side navigation; card details go to Blackbaud. Shows a loading line, then `failureMessage` and `fallbackLink` if the script fails, no form appears within 20 seconds, or JavaScript is off. Optional `alternatives` (each `id`, `label`, `formId`, optional `note` and `environment`) add other Blackbaud forms, such as a one-off PayPal form, behind a toggle styled like the `donationForm` frequency toggle; `primaryLabel` (default Card) and `primaryNote` describe the main form. Rendered by `components/DonationEmbed.tsx`. Used on Donate as `#donate-online`, after the `donationForm` panel. Not shown on the inventory page, so the internal page doesn't load Blackbaud. |
| `relatedContent` | 21. Related content / next steps | Curated related links with optional image and summary. |
| `reportContents` | 5. Impact statistics: interactive report | Brand pages only. A contents bar that sticks under the site header, with a `label` and `items` linking to the `#id` of each pillar and chapter. The chapter in the middle of the window is marked as the current location (a navy pill), the row scrolls sideways on phones, and an orange line along its foot shows reading progress. Rendered by `components/ReportContents.tsx`. |
| `reportPillar` | 5. Impact statistics: interactive report | Brand pages only. A full-window band in `orange` (default), `jade` or `navy` with a very large white headline that slides in, optional `eyebrow`, `body` and pill `links` to its chapters. Give it an `id` for the contents bar.  A heading longer than 32 characters, such as a purpose statement, is set smaller (up to 96px, balanced over a few lines) so it reads as a sentence. |
| `reportChapter` | 5. Impact statistics: interactive report | Brand pages and the homepage (where it introduces history and heritage, with 1884 as its outline number). A numbered chapter on a full-window `theme` (`white`, `orange-tint`, `blue-tint`, `yellow-tint`, `jade-tint` or `navy`), with an `id`, outline `number`, `eyebrow`, `area`, `heading`, `paragraphs`, an optional photograph (`image`, `imagePosition`) that opens out as it scrolls into view and stays beside the copy, `imageStyle: "drawing"` for an engraving or pencil drawing shown whole and larger with its white paper blended into the chapter colour, and any of: `stories` (case studies in panels), `highlight` (a short line that fills with colour as it scrolls), `stats` (numbers that count up when they come into view, from `countFrom` if set; the final value is what screen readers and visitors who prefer reduced motion get), `flow` (connected numbered steps), `list` (a ruled list such as awards, with optional in-page links), `quote` and a `link`. Count-ups are in `components/CountUp.tsx`. Alternate themes so two white chapters never meet.  Set `icon` to an SVG in `public/images/report-icons/` to show a large, thin line icon in the chapter corner instead of `number`; the SVG is used as a CSS mask, so it takes the chapter's rule colour (light blue on navy), drifts on scroll like the number, and sits above the heading on narrow screens. Our impact uses icons for every chapter except Our purpose, which keeps 1884. |
| `changeModel` | Model for change (scroll-told diagram) | Brand pages only. A full-window navy band several screens tall whose stage sticks below the header and report contents bar. As you scroll, three `stages` (each a `title`, `body` and a `letter` in an orange roundel, or a mask `icon`) start in a line with their descriptions, travel into a circle while the ring draws, the `added` steps (`title`, `body`, `icon`, and `after`, the index of the stage they follow) pop into the gaps in outlined roundels with orange arrows showing the clockwise cycle, then the `centre` appears inside it and the `caption` beside it. The second stage sits at the top so the others rise to either side without crossing. On phones the first stage is a list down the left. Without JavaScript every step shows as a plain list; with reduced motion the section is one screen tall and shows the finished cycle. Rendered by `components/ChangeModel.tsx`. Used on Our strategy, following the Playbook: A Advocate, B Bring people together and C Champion change, with Learn and Listen added and Lasting social change at the centre. |
| `communityTimetable` | Community Centre timetable | On /whats-on/. In `intro`, `{days}` becomes the weekdays with sessions in the two weeks ("Mondays, Wednesdays and Thursdays") and `{fortnightly}` becomes `fortnightlyNote` when any session runs every other week. Two weeks of sessions from the live Team Screen `feed`, worked out in London time by the same code as the homepage `whatsOn` list (`content/community-timetable.ts`): start and end dates, weekly, fortnightly and monthly repeats, and cancelled dates. Week tabs ("This week" and "Next week", with dates); once this week's last session has finished, it opens on next week. Each day with sessions has a date tile, a navy top rule and a status: earlier this week, today or next open day (orange), or the number of activities. Each activity shows its icon in an orange roundel, time ("Midday to 2pm"), name, age group, "Fortnightly", any location other than the first in `onSiteLocations` (others read "Off-site in …"), and the feed's joining instructions, with phone numbers as call links. Every day folds with its heading button; past days start folded on phones. `help` and a "Print this fortnight" button sit underneath; printing shows both weeks, every day open, and leaves out the rest of the page. While `content/community-centre-activities.json` lists any activities (same fields as the feed), both this block and `whatsOn` show those instead of Team Screen's, borrowing each one's icon from the Team Screen activity with a matching name; empty the list to go back to the live feed. Optional `closures` (`from`, `to`, `notice`) mark dates when the whole centre is closed, such as the holidays: no sessions show on those dates, a week closed Monday to Friday reads the notice instead of its days, and the notice shows in a yellow panel with an orange rule above the timetable until `to` has passed. If the feed can't be read, it shows `unavailable` and `fallbackLink`. Rendered by `components/CommunityTimetable.tsx` and `components/TimetableWeeks.tsx`. |
| `whatsOn` | What’s on at Toynbee Hall (homepage) | Homepage only, between the video banner and the history section. `community` shows the next sessions (`count`, default 3) from the live Team Screen timetable at `feed`, grouped by day, each with its orange icon tile, name, age group, location, time and any joining instructions. It is fetched on the server and cached for five minutes, using London time. A session stays listed until it finishes, so on a Friday it already shows the next week. If the feed can’t be read, it shows `unavailable` and the timetable `link`. `community.closures` works as on `communityTimetable`: no sessions on closed dates, and the notice under the panel heading until the closure ends. Two columns: the timetable on the left; on the right `advice` lists advice topics with their roundel `icon`s in a two-by-two grid, above `hire`, a venue hire card with an image. All three panels use the white card with the orange top rule. Rendered by `components/WhatsOn.tsx`, with the timetable rules in `content/community-timetable.ts`. |

### Reusable page templates

The project provides standard pages with default/full-width layout options, article pages, event pages, resource pages, and listing pages with news, blog, event, resource or category variants. The root homepage keeps its dedicated composition. Template records and blocks are defined in `content/types.ts`, validated by `content/schemas/page.schema.json`, rendered through `components/ContentPageTemplate.tsx` and the focused template components, and styled in `app/styles.css`.

The homepage (`content/homepage.json`) and standard pages (`content/pages/*.json`) share reusable blocks. Extend the content types, JSON schema and renderer together whenever a new block pattern is introduced.

The visual inventory at `/content-block-inventory/` uses `ContentBlockRenderer` for its examples. It draws from existing page data and focused examples in `content/inventory-examples.ts`. The template links show each pattern in a complete page, and the form specimens are previews.

## Inspiration notes

- **Girls Who Code:** audience/program pathways, impact figures with explanatory context, testimonials, recent news and partner actions.
- **Second Harvest Foodbank:** immediate audience routes, a clear impact section, participant/volunteer voices, a donation appeal and a substantial signup form.
- **CARE:** prominent action-led campaign, clear program categories, impact/trust claims and direct signup options.

These are structural references. Their color palettes, typography, logos and visual treatments are not part of Toynbee Hall’s design system.

## Live Toynbee Hall pages reviewed

- Homepage and main visitor pathways
- About, history and impact
- Housing advice and steps to get help
- Community Centre and weekly activities
- Research and policy
- News and blogs
- Donate, support and fundraising
- Contact directory
- Venue hire and individual event spaces

## Source pages

- [Toynbee Hall homepage](https://www.toynbeehall.org.uk/), [housing advice](https://www.toynbeehall.org.uk/free-advice/housing/), [community activities](https://www.toynbeehall.org.uk/community-services/), [What's on](https://www.toynbeehall.org.uk/whats-on/), [research](https://www.toynbeehall.org.uk/research/), [news and blogs](https://www.toynbeehall.org.uk/news-and-blogs/), [contact](https://www.toynbeehall.org.uk/contact-us/), and [venue hire](https://www.toynbeehall.org.uk/events/).
- Inspiration: [Girls Who Code](https://girlswhocode.com/), [Second Harvest Foodbank](https://www.secondharvestsw.org/), and [CARE](https://www.care.org/).

