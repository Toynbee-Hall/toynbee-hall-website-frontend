# Forms to finish before go-live (8 December 2026)

None of the site's own forms send anything yet. Each one either links to the same form on the previous website, or does nothing. Once toynbeehall.org.uk points at this site, a link to "the current website" goes back to the page it was clicked on.

A form sends its answers once its block has an `action` (the address that receives the answers). Until then, `fallbackLink` shows a button in its place and greys out the fields. The blocks are `enquiryForm`, `newsletterSignup` and `donationForm` in `components/BrandBlockRenderer.tsx` and `components/DonationForm.tsx`.

## 1. Donations (most urgent)

| Page | Form | Now |
|---|---|---|
| `/donate/` | Make a donation: one-off or monthly, preset amounts or another amount, with Gift Aid shown | The button goes to `https://www.toynbeehall.org.uk/donate/#donate-form?amount=…&frequency=…`. After launch, that is this page, so **no one can donate**. |

It needs the address of the secure payment page (Blackbaud or another provider) in `action`. The form adds `amount` (in pounds) and `frequency` (`one-off` or `monthly`), so the payment page needs to accept those, or the names need changing in `DonationForm.tsx`. Its note says "You'll complete your donation securely on the next page".

## 2. Venue hire quotes (6 pages)

Fields: first name*, last name*, email*, organisation, event date, number of people, event details, "How did you hear about us?" (drop-down). * = required.

| Page | Heading | Now |
|---|---|---|
| `/events/` | Get a quote for venue hire | Greyed out; the button links to the old site's form (`#contact-1`) |
| `/events/the-lecture-hall/` | Get a quote for venue hire | As above |
| `/events/the-ashbee-hall/` | Get a quote for venue hire | As above |
| `/events/event-catering/` | Get a quote for venue hire | As above |
| `/events/summer-evening-receptions-at-toynbee-hall/` | Register your interest for summer 2027 | As above. The button says "Request a quote", which doesn't match the heading |
| `/events/christmas-party-hire-festive-dining-london/` | Enquire about a Christmas party | As above |

All six are the same form, so they could share one destination (for example events@toynbeehall.org.uk or the bookings system). It would help to record which page the enquiry came from.

## 3. City Advice requests for help (5 pages)

Fields: "I live in the City of London Square Mile or on a City of London Corporation estate"* (tick box), home postcode*, name*, phone*, email*, "Tell us briefly what you need help with"*, and "Please don't contact me with news about Toynbee Hall" (tick box).

| Page |
|---|
| `/cityadvice/consumer-rights/` |
| `/cityadvice/employment-rights/` |
| `/cityadvice/help-with-debt-problems/` |
| `/cityadvice/housing/` |
| `/cityadvice/welfare-benefits-advice/` |

Each is greyed out and links to the same page on the old site. These collect personal details about someone's money, housing or work problem, so they should go straight to the City Advice team's secure system or inbox, not a general one. It would help to record which topic page they came from.

## 4. General contact (3 pages)

Fields: your name*, your email*, subject, your message.

| Page | Heading | Now |
|---|---|---|
| `/about-us/` | Contact us | Greyed out; "Open the live contact form" links to `/contact-us/`. After launch, that is the new Contact us page, which has email and phone details but no form, so it doesn't loop |
| `/debt-advice/` | Need help with something else? | Greyed out; links to the same page on the old site |
| `/free-advice/benefits/` | Need help with something else? | As above |

## 5. Newsletter sign-ups (8 pages)

Fields: email*, first name*, last name*.

| Page | Heading | Now |
|---|---|---|
| `/about-us/` | Subscribe to our e-newsletter | Greyed out; links to the same page on the old site |
| `/about-us/our-impact/` | Sign up to our e-newsletter | **Does nothing.** The fields can be filled in, but Subscribe has no effect and shows no message |
| `/about-us/our-strategy/` | Subscribe to our e-newsletter | Does nothing (as above) |
| `/support-us/` | Sign up to our e-newsletter | Does nothing |
| `/get-involved/support-us/fundraise-for-us/` | Sign up to our e-newsletter | Does nothing |
| `/play/` | Sign up to our e-newsletter | Does nothing |
| `/research/our-approach/` | Keep up to date with our latest research | Does nothing |
| `/subscribe-to-our-supporter-mailing-list/` | Sign up for supporter updates | Does nothing. This is a separate supporter (fundraising) list, with an extra question: "Which parts of our work are you interested in supporting?" |

The first seven are the quarterly e-newsletter, so one sign-up form or list from the email provider would cover them. The supporter list needs its own.

## 6. Forms on other websites (these work, so check they're still open)

| Page | Form | Where it goes |
|---|---|---|
| `/linkage-plus/` | Referral form | Microsoft Forms |
| `/research/complete-our-survey/` | Universal Credit interviews registration | Microsoft Forms |
| `/research/consent/` | Research consent form | Jotform |
| `/research/take-part/` | Temporary accommodation survey | Alchemer |
| Four older news posts (2018–2023) | Call-back request, peer researcher sign-up, event sign-up, community survey | Google Forms and SurveyMonkey. These are probably closed now |

Event bookings link to Eventbrite. Search (in the header) is part of this site and already works.
