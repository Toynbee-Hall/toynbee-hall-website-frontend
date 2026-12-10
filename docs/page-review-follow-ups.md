# Page review: what was done and what still needs confirming

The page review map (`page-review-map.html`, 17 November 2026) covers 120 pages. This branch puts the agreed recommendations (keep, rewrite, merge and remove) into the local site. The 16 pages where reviewers were split were left as they were, apart from fixing links that point to them.

## Go-live tasks (website meeting, 7 December 2026)

The site goes live by **1pm on Tuesday 8 December 2026**, before the evening event. Send updates in chunks to the Teams chat once they're live, so Lizzie and the team have a list of things to check.

### Must be done for launch

The team named these as the things that can't slip.

- [x] **Trustee biographies:** fix "Read biography" on `/about-us/our-team/`. At the moment it only opens one card, not all of them. Show the biography in a pop-up (dialog) instead. Trustees will look at this page first. *Done: each card's button opens its biography in a pop-up with the photo, role and name.*
- [x] **Trustee biography content:** *Liam Keogh's biography is done (the full three paragraphs Lizzie sent).* Copy Liam Keogh's biography from Lizzie. The current one has gone back to the old website copy. Check Camille's surname against the version Lizzie posted in the meeting chat. *Done 8 December: her name is Camile Oliveira.* The page currently says "Camile Claros" and the live site has used Clara and Oliveira. Check the other trustee biographies against the live site in case they have also gone back to old copy. *8 December: Casey checked the other biographies and they're fine.*
- [x] **Donate:** make sure the Donate button and the donation forms actually work. Funders will be in the room. The header Donate button should open the quick donation form as a dismissable pop-up over the page, not go to `/donate/` and make people scroll down. The rest of the page stays behind the "+" sections. *Pop-up done: the header Donate button opens the quick donation form over any page, and links to the Donate page for more ways to give. With a modifier key or without JavaScript it still goes to `/donate/`. Still to do: the form passes the amount to the live Blackbaud page, which ignores it, so the payment journey needs testing end to end.* *8 December: the Donate page now embeds the Blackbaud donation form, and the panel passes the chosen amount into it (`onetimeamt`). The Blackbaud form only takes one-off gifts, so the Monthly option was removed; regular gifts go through the fundraising team. A test donation on staging was made on 8 December.*
- [x] **Wire up the forms:** any form that is still disabled with a button to the live site. *Done 8 December: venue hire, contact and supporter forms go to HubSpot, the e-newsletter to Dotdigital, and City Advice and LinkAge Plus open Microsoft Forms. See `docs/forms-to-go-live.md`. Each was tested on staging on 8 December.*
- [x] **Our strategy on mobile:** fix the layout issues already noted. *Done: on phones the model for change uses a larger ring, so "Lasting social change" no longer runs into "Bring people together".*

### Should be done for launch

- [x] **Browser tab title:** the tab says "Toynbee Hall | Working with communities in the East End since 1884". Change it to the approved strapline, "For a fairer future since 1884", in `content/site.json` (`strapline`, `summary` and the default title). Don't mention the East End. *Done.*
- [x] **Homepage cards:** the four boxes turn black on hover. Remove the colour change and keep the lift and opacity change. Orange would also be fine. *Done: the text stays white on hover.*
- [x] **Menu capitalisation:** "Our Impact" and "Contact Us" need a capital letter on each word. Check every heading in the About us, Advice, Our Community Centre, Research and other dropdowns. "Contact us" has come back in a place it had been removed from. *Done: the quick links and every dropdown link now use title case. "Contact Us" and "Careers" have since been removed from the About Us dropdown, as both are in the quick links.*
- [x] **Search:** wire up the search button. Move it on the mobile menu, where it is in the wrong place. *Done: the header button opens a search box, and results are on `/search/`. Results can be filtered by pages, news and blogs, reports and events, and show 20 at a time. The search covers every published page (`content/search.ts`). Service pages come before news, and newer news before older. Without JavaScript the button goes straight to `/search/`. On phones, search now comes before Donate. Still to consider: searches for words a page doesn't use (for example "jobs" doesn't find Work for us).*
- [x] **Our strategy, Samuel Barnett quote:** the quote is too narrow and leaves white space on the right. Fix the line width. *Done: the width was measured against the small caption font. The quote now runs across about 30 characters at its own size.*
- [x] **Our strategy, Our values:** put back the space under the three coloured boxes. They currently sit on the blue line. *Done: any section followed by a full-width coloured band now keeps its usual space below.*
- [x] **Our strategy, model for change (A, B, C):** on Lizzie's Windows laptop in Chrome, "Lasting social change" overlaps the "Bring people together" text while scrolling. Reproduce on Windows Chrome, including display scaling and magnification, then fix it. See her screenshot in the meeting chat. *Done: this happened on shorter windows, like a 1536 × 730 laptop at 125% scaling. The centre text is now sized and placed from the ring. Checked at 1536 × 730, 1366 × 600, 1280 × 800 and 375 × 812. Ask Lizzie to check it on her laptop.*
- [x] **Recite Me:** add the Recite Me accessibility toolbar that the old site uses. It was left out on purpose earlier. Get the account details from Lizzie. *Done: it uses the same Recite Me account key as the old site, in `content/site.json` under `accessibility.reciteMeKey`. An "Accessibility" button sits with the header quick links and at the bottom of the mobile menu. Nothing loads until someone presses it. Once the toolbar is open, Recite Me sets `Recite.Persist` and `Recite.Preferences` cookies, which last one year. The cookies page now lists them. Ask Lizzie to check that the Recite Me licence covers the new domain.*
- [x] **Google Analytics:** move GA to the new site at launch. Jacob has the login, and Lizzie will look for it too. Update the cookies page and the consent banner, because the site currently says it sets no cookies. *Done: GA4 (`G-4YEMFBFJ39`) loads only after a visitor accepts analytics cookies in the new consent banner, and only on the live domain. The cookies page lists the GA cookies. Check Realtime in GA after the switch.*
- [ ] **Privacy and data protection:** use the latest version of each policy from the current site, and check the "last reviewed" date when you open it. *8 December: the privacy page now has "Forms on our website" (HubSpot and Microsoft Forms) and "Cookies and website analytics" (Google Analytics, the consent banner and Cookie settings), approved by Casey. Still to do: swap in the latest privacy notice PDF if there is a newer one than November 2024.*
- [ ] **Community Led Public Art Projections:** remove the Google form, which needs a Google sign-in even in a private window. Replace it with a "Contact us" link to the communications inbox. The page is hidden for now. *8 December: while it is hidden, its address redirects temporarily to What's on.*
- [x] **Homepage video:** wait for the final video from G. The version shared in the meeting can't be used. It still has numbers at the bottom, and it opens on about 12 seconds of an empty building. Lizzie is feeding back. She suggested cropping it from about 1:07. If no final version arrives, keep the current video. *Done 8 December: the final website strip from G, re-encoded to about 5 MB (AV1) with a 6.4 MB MP4 fallback.*
- [x] **Tour donations copy:** replace the placeholder suggested donations on Visit us. Lizzie will send Jimmy's costings and the copy. *Done: tour with presentation and Q&A (no lunch, up to 20) £1,000; tour only (30 minutes, up to 15) £300; £17 for each additional person.*
- [ ] **Explore page image:** check whether the photo of Ali ringing the bell is missing. Images go straight to the server until there is a CMS.

### Waiting on someone else

| Who | What |
|---|---|
| Lizzie | The latest privacy and data protection policies, a check of the other trustee biographies, and whether the Recite Me licence covers the new domain. (Liam's biography, Camille's surname, the tour costings and the Google Analytics ID are done.) |
| G | Imagery and content questions. He is off-site on 7 December. |
| SMT | Biographies for each member of the senior management team. |

Keep sending questions to Lizzie and the team until launch. They will answer quickly.

### After launch

- [x] **"What's on at Toynbee Hall" homepage band**, between the video banner and the history and heritage section. It should show what's on at the Community Centre, the advice people can get, and an advert for hiring the spaces. Use the mock-up in the meeting chat. Pull the timetable from the existing API that feeds the office screens. It needs no authentication, and a GET request returns a list of events with icons. The API notes are in the chat. *(It was raised for launch, so do it early if there is time.)* *Done: built from Matt's mock-up as the `whatsOn` block. It shows the next three sessions from the Team Screen feed (`https://team.toynbeehall.org.uk/screen/api/display/community-centre`), and the homepage refreshes every five minutes.*
- [ ] **Innovation page under About us:** the advice kiosks, Moneypenny and other innovation work. It's currently mentioned only on the awards pages, and Toynbee Hall wants to sell it in future. Target: around Wednesday 9 December.
- [ ] **Senior management team biographies:** add them once they're written. The cards already support "Read biography".
- [ ] **Venue hire restructure:** organise it by type of event, such as conferences, meetings and weddings, with an "Our spaces" page for the rooms. Room names like "Lecture Hall" mean little to outside visitors.
- [ ] **Volunteer page:** low priority. Lizzie has never received a message through the form, so check whether it works.
- [ ] **Impact report:** add the new impact report when it is published in the new year.

## How the changes work

- **Redirects:** `content/redirects.json` holds every merged, removed and duplicate address. `next.config.js` serves them as permanent redirects, apart from those with the reason `hidden`, which are temporary. The 34 hidden training resources redirect temporarily to `/free-advice/`, and since 8 December the six other hidden pages redirect temporarily to the nearest live page (Gift Aid to Donate, General advice to Free advice, Community Led Public Art Projections to What's on, Play Christchurch Gardens to Play, Proms at St Jude's and Volunteer to Support us). Remove a page's redirect when it is brought back.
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
  - the Recite Me toolbar. **7 December:** added (see Go-live tasks)
  - images that return "not found" on the live site
  - the old legal template text on the privacy and cookies pages
- **Forms:** the live enquiry forms are rebuilt as `enquiryForm` blocks with the same questions: the venue quote form, the City Advice forms (eligibility first), and the advice contact forms. Until form handling is set up on this site, each form is shown disabled, with a button to the live form.
- **Renderer changes:** links inside long-form paragraphs now work on brand pages (`components/InlineLinks.tsx`, shared by both renderers). The live site's numbered roundel icons, such as `2025/09/18-1.png`, now show as 48px roundels.

## Needs confirming with service and content owners

Where the live pages contradict each other, I didn't guess. Each rewritten page uses one version, as listed below, and the conflicting detail was left out until the owner confirms it.

| Owner | Question | What the site does now |
|---|---|---|
| City Advice lead | Who is eligible: only residents, or also people who work or study in the City? Which phone number and hours? | Every City Advice page uses the newest landing-page version: residents only, 0800 808 5853, 8am to 8pm 7 days a week, and the Thursday drop-in from 10am to 12pm. The online enquiry forms are not rebuilt yet. |
| City Advice | Review the six help guides and replace them with current versions. The travel concessions guide link is broken. | **10 December:** the guides were out of date, so the help guides page and every link to it were removed. `/cityadvice/helpguides/` now redirects to `/cityadvice/`. Add current guides back if City Advice provides them. |
| City Advice | Should the April 2024 page stay or be retired? | It is kept as a dated news record. |
| Advice teams | Opening hours for 0800 808 5701, which are given three different ways. Debt Free Advice hours. | Hours are left out for these lines. The Free Legal Advice Centre steps no longer quote hours. **7 December:** Lizzie confirmed that the different advice phone numbers are all correct. She checked them six months ago. The hours still need confirming. |
| Macmillan Money and More | Resolved in December 2026: the service is now Macmillan Money and More, for people affected by cancer anywhere in London. | `/macmillan-benefits-advice/` follows debtfreeadvice.com/macmillan: helpline 0800 808 5871 (8am to 8pm, 7 days a week) and the online referral form. The old 020 7392 2958 line, the email addresses and the borough and hospital limits are removed. |
| Debt team | Approved, dated client stories for `/debt-advice/`. | The undated stories from `/how-our-debt-advice-works/` are not carried over. |
| Free Legal Advice Centre | Approve the employment time-limit wording (based on Acas, from 1 October 2026), the urgent housing route (Shelter 0808 800 4444 and the council), and the scope of tribunal support. | Approved wording is pending. Immigration wording is removed. |
| Fundraising | Which fundraising phone number: 020 7392 2949 or 020 7392 2970? Rebuild the Blackbaud donation form. Is `/donation-failed/` still used by a payment journey? Does `/thank-you-2/` or `/thanks-for-confirming/` still receive traffic? | 2949 is used everywhere. "Donate online" links to the live form for now. |
| Fundraising | Confirm that JustGiving is the platform, and the supporter mailing-list routing. | JustGiving only. The supporter list uses the newsletter sign-up block. **7 December:** both are used. JustGiving is for people setting up their own fundraising pages. Donations on the website go through Blackbaud. |
| Venue team | Room count and capacities, the Atrium status, Christmas 2026 prices and the 250-guest claim, in-house or partner catering, and summer 2027 dates. | Room counts and the 250 figure are left out. The Atrium is not listed. The summer receptions page asks people to register interest. The Lecture Hall testimonial appears only on the Lecture Hall and overview pages. **7 December:** not needed for launch. Do it with the venue hire restructure (see After launch). |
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
    - Community Led Public Art Projections (`/community-led-public-art-projections/`): until communications confirm the call for art is open. If it is, shorten the 13 rules. **7 December:** replace the Google form with a contact link to the communications inbox. Removed from the Community Centre menu, the visitor sitemap and the projector news article.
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
