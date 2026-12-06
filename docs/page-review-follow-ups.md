# Page review: what was done and what still needs confirming

The page review map (`page-review-map.html`, 17 November 2026) covers 120 pages. This branch puts the agreed recommendations (keep, rewrite, merge and remove) into the local site. The 16 pages where reviewers were split were left as they were, apart from fixing links that point to them.

## How the changes work

- **Redirects:** `content/redirects.json` holds every merged, removed and duplicate address. `next.config.js` serves them as permanent redirects.
- **Merged pages:** useful content from these pages was moved into the page they merge into. The source page records were then deleted.
- **Removed pages:** removed pages either redirect to a useful page or now return "not found". The protected pages (`/about-us/our-people`, `/test/`) and member-account pages were only removed from this site. Nothing on the live WordPress site was changed or deleted.
- **Placeholder pages:** the early local placeholder pages (`/benefits/`, `/housing/`, `/our-team/` and so on) duplicated live pages. They now redirect to the canonical live addresses, and the menus and links point there too.
- **Sitemaps:** the visitor sitemap `/sitemap/` lists approved public pages by section. `/sitemap.xml` is generated for search engines. Completion steps (`/thank-you-2/`, `/thanks-for-confirming/`, `/donation-failed/`, `/research/consent`) are marked `noindex`.
- **Rewritten pages:** the content comes from the live site as it was on 30 November 2026. The reviewers' fixes were applied where they could be checked: broken links, typos, out-of-date wording, dates and statuses, and text alternatives for images.

## Design and completeness pass

- **Brand template:** every page with a decision now uses the brand page template (`template: "brand"`) and is built only from brand content blocks. The only exception is `/news-and-blogs/`, which keeps the listing template for its search and topic filter. Each page has a section label above its title, such as Advice, Research or Venue hire.
- **Content checks:** each page was compared with its live version, and with any pages merged into it. Missing content was added back:
  - client stories on the City Advice topic pages
  - photo galleries on the venue, impact, donate, play, Community Centre and research pages
  - report covers in the research library and on project pages
  - the "trusted by" logos on the venue pages
  - the LinkAge Plus referral form
  - the outreach details on the Community Centre page
  - fundraiser stories
  - the clinic topic icons
- **Left out on purpose:** content the review asked to remove, or that is out of date or broken. This covers:
  - undated debt client stories
  - Virgin Money Giving
  - the 2022 cost-of-living payments
  - the Recite Me toolbar, which isn't on this site
  - images that return "not found" on the live site
  - the old legal template text on the privacy and cookies pages
- **Forms:** the live enquiry forms are rebuilt as `enquiryForm` blocks with the same questions: the venue quote form, the City Advice forms (eligibility first), and the advice contact forms. Until form handling is set up on this site, each form is shown disabled, with a button to the live form.
- **Renderer changes:** links inside long-form paragraphs now work on brand pages (`components/InlineLinks.tsx`, shared by both renderers). The live site's numbered roundel icons, such as `2025/09/18-1.png`, now show as 48px roundels.

## Needs confirming with service and content owners

Where the live pages contradict each other, I didn't guess. Each rewritten page uses one version, as listed below, and the conflicting detail was left out until the owner confirms it.

| Owner | Question | What the site does now |
|---|---|---|
| City Advice lead | Who is eligible: only residents, or also people who work or study in the City? Which phone number and hours? | Every City Advice page uses the newest landing-page version: residents only, 0800 808 5853, 8am to 8pm 7 days a week, and the Thursday drop-in from 10am to 12pm. The online enquiry forms are not rebuilt yet. |
| City Advice | Review the six help guides and replace them with current versions. The travel concessions guide link is broken. | The guides are listed with their dates and a warning. The travel concessions guide is removed. |
| City Advice | Should the April 2024 page stay or be retired? | It is kept as a dated news record. |
| Advice teams | Opening hours for 0800 808 5701, which are given three different ways. Debt Free Advice hours. | Hours are left out for these lines. The Free Legal Advice Centre steps no longer quote hours. |
| Macmillan Money and More | Resolved in December 2026: the service is now Macmillan Money and More, for people affected by cancer anywhere in London. | `/macmillan-benefits-advice/` follows debtfreeadvice.com/macmillan: helpline 0800 808 5871 (8am to 8pm, 7 days a week) and the online referral form. The old 020 7392 2958 line, the email addresses and the borough and hospital limits are removed. |
| Debt team | Approved, dated client stories for `/debt-advice/`. | The undated stories from `/how-our-debt-advice-works/` are not carried over. |
| Free Legal Advice Centre | Approve the employment time-limit wording (based on Acas, from 1 October 2026), the urgent housing route (Shelter 0808 800 4444 and the council), and the scope of tribunal support. | Approved wording is pending. Immigration wording is removed. |
| Fundraising | Which fundraising phone number: 020 7392 2949 or 020 7392 2970? Rebuild the Blackbaud donation form. Is `/donation-failed/` still used by a payment journey? Does `/thank-you-2/` or `/thanks-for-confirming/` still receive traffic? | 2949 is used everywhere. "Donate online" links to the live form for now. |
| Fundraising | Confirm that JustGiving is the platform, and the supporter mailing-list routing. | JustGiving only. The supporter list uses the newsletter sign-up block. |
| Venue team | Room count and capacities, the Atrium status, Christmas 2026 prices and the 250-guest claim, in-house or partner catering, and summer 2027 dates. | Room counts and the 250 figure are left out. The Atrium is not listed. The summer receptions page asks people to register interest. The Lecture Hall testimonial appears only on the Lecture Hall and overview pages. |
| Play team | Ages, whether a parent must stay, and whether the Wednesday sessions listed on the event pages are current. | The sessions are listed with times from the event pages. The contact is the community team mailbox instead of a named person. |
| LinkAge Plus | Who can refer (the page says professionals, the guide says anyone), home visits, and the hub details. | The guide's wording is used. Poplar is E14 0AE. The current autumn 2026 timetable is linked. |
| Research team | Report dates for Access to Cash, phase two of Thriving Together, the Hospitality Connect follow-up results, recording retention on the Universal Credit information sheet, and the consent-form scope. | Dated statuses are added. The forms open in a new tab rather than being embedded. |
| People team | Confirm the 2026 People report figures. | Work for us now links the 2026 report. |
| Data protection lead | Approve the rewritten privacy summary (Blackbaud, Dotdigital, marketing by consent only), the cookies page (this site sets no cookies at present), and the accessibility statement. Confirm the 2022–23 impact report file. | The summary links to the November 2024 privacy notice PDF. The 2022–23 impact report is left out of the list. |
| Strategy | Publish the new playbook. | `/about-us/our-strategy/` presents the 2023–2026 plan as a dated record and says the playbook replaces it in January 2027. |
| Content | The impact figures are taken from the live page's counters. Check them against the 2024–25 report (the £27 million currency is assumed). | The figures are shown as plain text with the reporting year. |

## Not done here

- Removing anything from the live WordPress site, or its member, plugin and donor data.
- News posts newer than the October 2026 crawl, which are not in `content/pages/` yet.
- Testing form submissions and payments, and connecting forms to a backend.
- **Hidden pages:** a page record with `"hidden": true` is off the site while it is reviewed: it is not built, its address returns Page not found, and it is left out of listings and the sitemap. Remove the flag, and restore any links to it, to publish it again. Hidden now:
    - Volunteer (`/get-involved/volunteer/`): pending the stakeholder's review. Reviewer notes: show current roles or say plainly none are open, explain how to register interest, drop the job-type filters and keep the FLAC newsletter separate. Links removed from the Support Us menu, the footer, Support us, Careers and the visitor sitemap.
    - Play in Christchurch Gardens (`/whats-on/play-christchurch-gardens/`): activity stopped.
    - General Advice (`/general-advice/`): until the service lead confirms the Wednesday civil legal session still runs. Removed from the visitor sitemap.
    - Community Led Public Art Projections (`/community-led-public-art-projections/`): until communications confirm the call for art is open. If it is, shorten the 13 rules and use a form that doesn't need a Google account. Removed from the Community Centre menu, the visitor sitemap and the projector news article.
    - Gift Aid Declaration Form (`/gift-aid/`): until Fundraising confirm whether a separate Gift Aid route is used and who receives the forms. The form also needs field labels and a privacy link. Removed from the visitor sitemap.
    - Proms at St Jude's (`/proms-at-st-judes/`): until Fundraising update it: it still invites people to the 2025 festival (the partner site promotes 2027), links the broken 2022–23 impact report and repeats the donation form three times. Removed from the visitor sitemap.

## Decisions on the 16 split pages (December 2026)

| Page | Decision | What was done |
|---|---|---|
| `/about-us/how-we-work/` | Merge into Our strategy | Now the "Local people" chapter of Our strategy; redirects to `/about-us/our-strategy/#local-people`. The "community living room" invitation is left out until confirmed. |
| `/about-us/our-history/` | Merge into About us | Redirects to `/about-us/#our-history`. Attlee and Beveridge, the archive description and the 140-years film are on About us; the exhibition hours are left out because the exhibition no longer formally runs. |
| `/about-us/our-team/` | Keep | Trustee biographies copied from the live site. Senior management biographies to follow; the cards already support "Read biography". |
| `/about-us/our-team/trustees/` | Keep merged | Redirects to the trustees section of Our team. |
| `/free-advice/advice-faqs/` | Merge into Help and Advice | The questions and preparation tips, updated, are an accordion on `/free-advice/`; the old drop-in times and 020 7392 2953 are removed. |
| `/general-advice/` | Hide until confirmed | See Hidden pages. |
| `/community-led-public-art-projections/` | Hide until confirmed | See Hidden pages. |
| `/research/coproducing-disability-benefits/` | Rewrite | Brand blocks, the two MP briefings linked, policy changes described as proposals, and one route to Take part. The research lead should date the policy context and confirm recruitment. |
| `/research/kec/` | Rewrite as a finished pilot | Presented as the pilot reported in October 2023, with the London Policy and Strategy Network reflections. |
| `/events/meeting-room-1-2-3/` | Keep as is | Unchanged. |
| `/donate-paypal/` | Merge into Donate | Redirects to `/donate/`; PayPal links removed from Donate. Fundraising to confirm whether PayPal is offered. |
| `/get-involved/support-us/our-commitment-to-our-supporters/` | Rewrite | Clear sections, the four complaint stages as steps, and the missing Fundraising Regulator link. Lizzie and the data protection lead to approve the promises. |
| `/get-involved/support-us/our-supporters/` | Remove | Redirects to `/support-us/`. |
| `/gift-aid/` | Hide until confirmed | See Hidden pages. |
| `/proms-at-st-judes/` | Hide until confirmed | See Hidden pages. |
| `/get-involved/volunteer/` | Keep hidden for review | See Hidden pages. |
