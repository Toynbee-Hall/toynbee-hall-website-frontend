'use client';

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import type { NewsletterSignupBlock } from '../content/types';

type Status = { state: 'idle' } | { state: 'sending' } | { state: 'sent' } | { state: 'failed'; reason: string };

const reasons: Record<string, string> = {
  'invalid-email': 'Please check your email address and try again.',
  unsubscribed: 'This email address has unsubscribed from our emails before, so we can’t add it again here.',
};

/*
 * The form side of the `newsletterSignup` block. With `list`, the details go to /api/newsletter (app/api/newsletter/route.ts),
 * which adds the person to that Dotdigital list with a record of the consent wording shown here, then the form shows
 * `successMessage` in its place. A hidden field catches spam bots. With `action` instead, the form posts there.
 * With neither, the fields are greyed out and `fallbackLink` shows instead of the button. `intro` is the text column.
 */
export default function NewsletterSignup({ block, id, intro }: { block: NewsletterSignupBlock; id: string; intro: ReactNode }) {
  const [status, setStatus] = useState<Status>({ state: 'idle' });
  const message = useRef<HTMLDivElement>(null);
  const fallback = !block.action && !block.list && block.fallbackLink;

  /* Move focus to the thank-you or error message once it shows, so screen readers announce it */
  useEffect(() => { if (status.state === 'sent' || status.state === 'failed') message.current?.focus(); }, [status]);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    if (!block.list) return;
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    setStatus({ state: 'sending' });
    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, list: block.list, consentText: block.privacy?.text ?? block.paragraphs.join(' '), pageUri: window.location.href }),
      });
      const result = await response.json().catch(() => undefined) as { ok?: boolean; reason?: string } | undefined;
      setStatus(result?.ok ? { state: 'sent' } : { state: 'failed', reason: reasons[result?.reason ?? ''] ?? '' });
    } catch {
      setStatus({ state: 'failed', reason: '' });
    }
  };

  return <section className="bi-form-section bi-tint-jade" aria-labelledby={id}>
    {intro}
    {status.state === 'sent'
      ? <div className="bi-form bi-form-sent" role="status" tabIndex={-1} ref={message}>
          <p>{block.successMessage ?? 'Thank you for subscribing. Look out for our next e-newsletter.'}</p>
        </div>
      : <form className="bi-form" action={block.list ? undefined : block.action} method={block.action && !block.list ? 'post' : undefined} onSubmit={onSubmit}>
          <fieldset disabled={Boolean(fallback) || status.state === 'sending'}>
            {fallback ? <p className="bi-small">Use the live form to subscribe.</p> : block.instructions && <p className="bi-small">{block.instructions} Fields marked * are required.</p>}
            {block.fields.map(field => <div className="bi-field" key={field.name}>
              <label htmlFor={`${id}-${field.name}`}>{field.label}{field.required && <span aria-hidden="true"> *</span>}</label>
              <input id={`${id}-${field.name}`} name={field.name} type={field.type} required={field.required} autoComplete={field.autoComplete}/>
            </div>)}
            {block.list && <div className="bi-form-trap" aria-hidden="true">
              <label htmlFor={`${id}-website-url`}>Leave this empty</label>
              <input id={`${id}-website-url`} name="website_url" type="text" tabIndex={-1} autoComplete="off"/>
            </div>}
          </fieldset>
          {status.state === 'failed' && <div className="bi-form-error" role="alert" tabIndex={-1} ref={message}>
            <p>Sorry, we couldn’t sign you up. {status.reason || block.failureMessage || 'Please try again later.'}</p>
          </div>}
          {fallback
            ? <a className="bi-button bi-button-navy" href={fallback.href}>{fallback.label}</a>
            : <button className="bi-button bi-button-navy" type={block.action || block.list ? 'submit' : 'button'} aria-disabled={status.state === 'sending' || undefined}>{status.state === 'sending' ? 'Subscribing…' : block.submitLabel}</button>}
        </form>}
  </section>;
}
