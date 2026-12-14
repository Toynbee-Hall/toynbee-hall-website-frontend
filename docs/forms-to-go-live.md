# Forms to finish before go-live (8 December 2026)

None of the site's own forms send anything yet. Each one either links to the same form on the previous website, or does nothing. Once toynbeehall.org.uk points at this site, a link to "the current website" goes back to the page it was clicked on.

A form sends its answers once its block has an `action` (the address that receives the answers). Until then, `fallbackLink` shows a button in its place and greys out the fields. The blocks are `enquiryForm`, `newsletterSignup`, `donationForm` and `donationEmbed` in `components/BrandBlockRenderer.tsx` and `components/DonationForm.tsx`.

## 1. Donations: connected to Blackbaud

Done on 8 December. `/donate/` now embeds the Blackbaud (Raiser's Edge NXT) donation form the old site used through its `[sc name="donate_paypal"]` shortcode: environment `p-8Mf5WvBCn0Clez65ixHESg`, form `d0199399-2550-4013-989b-d1fa0d31299e`, zone `eur`.

- **The journey:** the "Make a donation" panel (on Donate and in the header's Donate pop-up) sends the donor to `/donate/?onetimeamt=…#donate-online`. Blackbaud's form sits there, with the amount filled in, and takes the donor's details, Gift Aid and card payment.
- **One-off only:** this Blackbaud form only takes one-off gifts. It ignored a monthly amount (`rgamt`) when tested, so the panel's Monthly option was taken out. Regular gifts go through the "Bank transfer or regular gift" card (standing order or Direct Debit through the fundraising team). If recurring gifts are switched on in Blackbaud, add the monthly choice back in `content/pages/donate.json` with `"amountParam": "rgamt"`.
- **Amounts:** the panel suggests £10, £22 and £80, while the Blackbaud form's own buttons are £25, £50 and £100. The chosen amount still carries over as its "other amount".
- **If it doesn't load:** the page says so and gives the fundraising team's phone number and email.
- **Still to check:** make a real test donation on staging (or ask Blackbaud for a test mode), and confirm the thank-you email and the record in Raiser's Edge.

## 2. Venue hire quotes (6 pages): connected to HubSpot

Done on 8 December. All six pages send to the HubSpot form the old site used: portal `5559737`, form `9e6757cd-fcd9-463b-8d19-8d9560c26d92`, region na1.

- **Fields:** first name*, last name*, email*, organisation, event date, number of people, event details, and "How did you hear about us?" (* = required). Each uses the HubSpot internal name.
- **Drop-down:** the choices keep the website's wording, but send HubSpot's exact values, such as "Reccomendation / Refferal". If those values change in HubSpot, update them in the six page files too, or the enquiries will fail.
- **Consent:** sending the form counts as consent to process the details, as set in HubSpot. There is also the optional "other communications from Toynbee Hall Trading" tick box.
- **Page:** each enquiry records the page it was sent from.
- **Who gets told:** set in the HubSpot form's options, not on the website.

| Page | Heading |
|---|---|
| `/events/` | Get a quote for venue hire |
| `/events/the-lecture-hall/` | Get a quote for venue hire |
| `/events/the-ashbee-hall/` | Get a quote for venue hire |
| `/events/event-catering/` | Get a quote for venue hire |
| `/events/summer-evening-receptions-at-toynbee-hall/` | Register your interest for summer 2027 (the button now matches) |
| `/events/christmas-party-hire-festive-dining-london/` | Enquire about a Christmas party |

To connect another form the same way, create it in HubSpot's legacy form editor, then add `hubspot` with its IDs to the form block, using the HubSpot internal names as field names.

## 3. City Advice requests for help (5 pages): Microsoft Forms

Done on 8 December. All five pages link to one shared Microsoft Form, "City Advice" (the `formEmbed` block, `#ask-for-help`): a panel lists what the form asks for, with an "Ask City Advice for help" button that opens it in a new tab and a "How we use your details" link. The form isn't shown inside the page, because Microsoft's styling and scrolling clashed with the site. On the old site this was a contact form that emailed someone. The form asks whether the person lives in the City or on a City of London Corporation estate, which topic they need help with, their home postcode, name, phone and email, and what they need help with, plus a "don't contact me with news" option. The answers stay in Toynbee Hall's Microsoft 365. New-response emails are set in the form's own settings, and it must stay open to "Anyone can respond".

| Page |
|---|
| `/cityadvice/consumer-rights/` |
| `/cityadvice/employment-rights/` |
| `/cityadvice/help-with-debt-problems/` |
| `/cityadvice/housing/` |
| `/cityadvice/welfare-benefits-advice/` |

## 4. General contact (3 pages): connected to HubSpot

Done on 8 December. All three send to the HubSpot form "Website contact form": portal `5559737`, form `543c56e2-11f8-4848-a21a-8b9bea9a61d6`. Fields (all required, as set in HubSpot): first name, last name, email, subject, message. Who gets told is set in the HubSpot form's notification options; check it goes to whoever received the old site's contact emails. Sending the form counts as consent to process the details. There is no marketing tick box, because HubSpot's only subscription type is "Toynbee Hall Trading".

| Page | Heading |
|---|---|
| `/about-us/` | Contact us |
| `/debt-advice/` | Need help with something else? |
| `/free-advice/benefits/` | Need help with something else? |

## 5. Newsletter sign-ups (8 pages)

The seven e-newsletter forms were connected to Dotdigital on 8 December. They add people to the list the old site's Dotdigital plugin used: **E-News-list-September-2024-Consented** (address book `71002699`). Dotdigital also has a newer "E-Newsletter December 2025 - Consented" list (`103713630`); to send sign-ups there instead, change `newsletter.lists` in `content/site.json`.

- **How it works:** the form sends to `/api/newsletter` on this site (`app/api/newsletter/route.ts`). The site records the consent on the contact in Dotdigital (the privacy wording shown, the time, the page, IP address and browser), then adds the contact to the list as single opt-in, with `FIRSTNAME` and `LASTNAME`.
- **Login:** the Dotdigital API user's email and password are server settings, not in git. On the server they go in `.env` in `/var/www/toynbee/toynbee-hall-website-frontend`, as `DOTDIGITAL_API_USER=` and `DOTDIGITAL_API_PASSWORD=`; `docker-compose.yml` passes them to the site. Locally they go in `.env.local`. Without them the forms say sorry and suggest emailing info@toynbeehall.org.uk.
- **People who unsubscribed before** aren't added again; the form tells them so.
- **Messages:** "Thank you for subscribing…" or the sorry message replace the form on the page. Dotdigital sends nothing itself, unless a welcome programme is set up for the list in Dotdigital.

| Page | Heading |
|---|---|
| `/about-us/` | Subscribe to our e-newsletter |
| `/about-us/our-impact/` | Sign up to our e-newsletter |
| `/about-us/our-strategy/` | Subscribe to our e-newsletter |
| `/support-us/` | Sign up to our e-newsletter |
| `/get-involved/support-us/fundraise-for-us/` | Sign up to our e-newsletter |
| `/play/` | Sign up to our e-newsletter |
| `/research/our-approach/` | Keep up to date with our latest research |

**Tested on 8 December**, with the other forms. For future checks: No email is expected: Dotdigital only sends one if a welcome programme is set up for the list. Check instead that the test address appears in E-News-list-September-2024-Consented with its name and consent record. If it doesn't, check the site's logs on the server (`docker logs toynbee-nextjs 2>&1 | grep "Newsletter sign-up"`).

**Supporter updates** (`/subscribe-to-our-supporter-mailing-list/`): on the old site this was a plain contact form that emailed someone. Since 8 December it sends to the HubSpot form "Supporter mailing list" (form `894a8555-8d13-4e31-9952-bc099dd91ad8`): first name, last name, email and "Which parts of our work are you interested in supporting?" (all required). The notice above the button says signing up means agreeing to receive supporter updates. HubSpot only has a "Toynbee Hall Trading" subscription type, so it doesn't record a marketing subscription. If fundraising wants one, create a "Supporter updates" subscription type in HubSpot and add it to the form's `consent.communications`.

## 6. Gift Aid declaration (`/gift-aid/`): needs a destination

Restored on 14 December. On the old site this was a Contact Form 7 form that emailed someone. The new page asks for the same things: title, first name, surname, address, town/city, postcode, email, the UK taxpayer declaration (required tick box), full name and date. Gift Aid on online donations is still taken in the Blackbaud form on Donate; this page is for supporters who give another way, such as by bank transfer, cheque or at an event.

- **Until it's connected:** the fields are greyed out and the button emails casey.vanroose@toynbeehall.org.uk with the subject "Gift Aid declaration". The page introduction tells people they can fill out the form or email that address with the same details.
- **To connect it:** create a HubSpot form "Gift Aid declaration" and add `hubspot` (`portalId` `5559737`, `formId`, `region` `na1`) to the form block in `content/pages/audit-0465-gift-aid.json`, then remove `fallbackLink`. The field names are HubSpot's own contact properties `salutation`, `firstname`, `lastname`, `address`, `city`, `zip` and `email`, plus three custom properties to create: `gift_aid_declaration` (single checkbox), `gift_aid_full_name` (text) and `gift_aid_declaration_date` (date). HMRC needs the declaration records kept, so set who is told in the form's notification options, and check which inbox received the old site's Gift Aid emails.

## 7. Forms on other websites (these work, so check they're still open)

| Page | Form | Where it goes |
|---|---|---|
| `/linkage-plus/` | Referral form | Microsoft Forms, opened from a panel with an "Open the referral form" button (the `formEmbed` block) |
| `/research/complete-our-survey/` | Universal Credit interviews registration | Microsoft Forms |
| `/research/consent/` | Research consent form | Jotform |
| `/research/take-part/` | Temporary accommodation survey | Alchemer |
| Four older news posts (2018–2023) | Call-back request, peer researcher sign-up, event sign-up, community survey | Google Forms and SurveyMonkey. These are probably closed now |

Event bookings link to Eventbrite. Search (in the header) is part of this site and already works.
