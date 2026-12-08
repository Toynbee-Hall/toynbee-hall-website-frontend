import site from '../../../content/site.json';

/*
 * Newsletter sign-ups from the `newsletterSignup` block (components/NewsletterSignup.tsx), sent on to Dotdigital.
 * The browser sends the list key, email, first and last name, the consent wording it showed and the page address.
 * This route records the consent on the contact (who agreed to what, when, where, from which IP address and browser),
 * then adds the contact to the list's address book. The Dotdigital API user is read from the server's environment
 * (DOTDIGITAL_API_USER, DOTDIGITAL_API_PASSWORD, optional DOTDIGITAL_API_ENDPOINT), so it never reaches the browser.
 */

export const dynamic = 'force-dynamic';

const lists: Record<string, number> = site.newsletter.lists;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const clean = (value: unknown, max = 200) => (typeof value === 'string' ? value.trim().slice(0, max) : '');

type Reply = { ok: true } | { ok: false; reason: 'invalid-email' | 'unsubscribed' | 'error' };
const reply = (body: Reply, status = 200) => Response.json(body, { status });

export async function POST(request: Request) {
  const user = process.env.DOTDIGITAL_API_USER;
  const password = process.env.DOTDIGITAL_API_PASSWORD;
  const endpoint = (process.env.DOTDIGITAL_API_ENDPOINT || 'https://r1-api.dotdigital.com').replace(/\/+$/, '');
  if (!user || !password) { console.error('Newsletter sign-up: the Dotdigital API user is not set'); return reply({ ok: false, reason: 'error' }, 503); }

  const body = await request.json().catch(() => undefined) as Record<string, unknown> | undefined;
  if (!body) return reply({ ok: false, reason: 'error' }, 400);
  /* The hidden field that only bots fill in: say thank you and drop it */
  if (clean(body.website_url)) return reply({ ok: true });

  const addressBookId = lists[clean(body.list, 50)];
  const email = clean(body.email, 254).toLowerCase();
  if (!addressBookId) return reply({ ok: false, reason: 'error' }, 400);
  if (!emailPattern.test(email)) return reply({ ok: false, reason: 'invalid-email' }, 400);

  const contact = {
    email,
    optInType: 'Single',
    emailType: 'Html',
    dataFields: [
      { key: 'FIRSTNAME', value: clean(body.firstName, 100) },
      { key: 'LASTNAME', value: clean(body.lastName, 100) },
    ].filter(field => field.value),
  };
  const consentFields = [{
    fields: [
      { key: 'TEXT', value: clean(body.consentText, 1000) },
      { key: 'DATETIMECONSENTED', value: new Date().toISOString() },
      { key: 'URL', value: clean(body.pageUri, 500) },
      { key: 'IPADDRESS', value: request.headers.get('x-real-ip') ?? request.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? '' },
      { key: 'USERAGENT', value: clean(request.headers.get('user-agent'), 500) },
    ].filter(field => field.value),
  }];

  const call = (path: string, payload: unknown) => fetch(`${endpoint}/v2/${path}`, {
    method: 'POST',
    headers: { Authorization: `Basic ${Buffer.from(`${user}:${password}`).toString('base64')}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    cache: 'no-store',
  });
  const failure = async (step: string, response: Response) => {
    const text = await response.text().catch(() => '');
    console.error(`Newsletter sign-up: ${step} failed (${response.status}) ${text.slice(0, 300)}`);
    if (/EMAIL|CONTACT_INVALID/i.test(text) && response.status === 400) return reply({ ok: false, reason: 'invalid-email' }, 400);
    if (/SUPPRESSED|UNSUBSCRIBED/i.test(text)) return reply({ ok: false, reason: 'unsubscribed' }, 409);
    return reply({ ok: false, reason: 'error' }, 502);
  };

  try {
    const consented = await call('contacts/with-consent', { contact, consentFields });
    if (!consented.ok) return failure('recording consent', consented);
    const added = await call(`address-books/${addressBookId}/contacts`, contact);
    if (!added.ok) return failure('adding to the list', added);
    return reply({ ok: true });
  } catch (error) {
    console.error('Newsletter sign-up: Dotdigital could not be reached', error);
    return reply({ ok: false, reason: 'error' }, 502);
  }
}
