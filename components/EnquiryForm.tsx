'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { EnquiryFormBlock, Link } from '../content/types';
import { optionParts } from '../content/form-options';

/* HubSpot's form submission address for the account's region (na1 is the default) */
const submitUrl = ({ portalId, formId, region }: NonNullable<EnquiryFormBlock['hubspot']>) =>
  `https://${!region || region === 'na1' ? 'api' : `api-${region}`}.hsforms.com/submissions/v3/integration/submit/${encodeURIComponent(portalId)}/${encodeURIComponent(formId)}`;

/* Present only if a visitor has HubSpot's tracking cookie from elsewhere; this site doesn't set it */
const hubspotCookie = () => document.cookie.split(';').map(cookie => cookie.trim()).find(cookie => cookie.startsWith('hubspotutk='))?.slice('hubspotutk='.length);

type Status = { state: 'idle' } | { state: 'sending' } | { state: 'sent' } | { state: 'failed'; reason: string };

/*
 * The fields and button of an enquiry form. With `hubspot`, the answers go to that HubSpot form (the Forms submission
 * API), with the address and title of the page they were sent from, and the consent wording from `hubspot.consent`;
 * the form then shows `successMessage` in its place. A hidden field catches spam bots. With `action`, the form posts
 * there. With neither, the fields are greyed out and `fallbackLink` shows instead of the button.
 */
export default function EnquiryForm({ block, id, fallback }: { block: EnquiryFormBlock; id: string; fallback?: Link }) {
  const [status, setStatus] = useState<Status>({ state: 'idle' });
  const message = useRef<HTMLDivElement>(null);
  const { hubspot } = block;
  const consent = hubspot?.consent;

  /* Move focus to the thank-you or error message once it shows, so screen readers announce it */
  useEffect(() => { if (status.state === 'sent' || status.state === 'failed') message.current?.focus(); }, [status]);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    if (!hubspot) return;
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const show = setStatus;
    /* Bots fill in every field; people never see this one */
    if (data.get('website_url')) { show({ state: 'sent' }); return; }

    setStatus({ state: 'sending' });
    const fields = block.fields
      .map(field => ({ objectTypeId: '0-1', name: field.name, value: field.type === 'checkbox' ? (data.get(field.name) ? 'true' : 'false') : String(data.get(field.name) ?? '').trim() }))
      .filter(field => field.value !== '');
    const hutk = hubspotCookie();
    const body = {
      fields,
      context: { pageUri: window.location.href, pageName: document.title, ...(hutk ? { hutk } : {}) },
      ...(consent ? {
        legalConsentOptions: {
          consent: {
            consentToProcess: true,
            text: consent.processingText,
            ...(consent.communications ? { communications: [{ value: Boolean(data.get('communications_consent')), subscriptionTypeId: consent.communications.subscriptionTypeId, text: consent.communications.label }] } : {}),
          },
        },
      } : {}),
    };

    try {
      const response = await fetch(submitUrl(hubspot), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      if (response.ok) { show({ state: 'sent' }); return; }
      const result = await response.json().catch(() => undefined) as { errors?: Array<{ errorType?: string; message?: string }> } | undefined;
      const invalidEmail = result?.errors?.some(error => /EMAIL/i.test(error.errorType ?? '') || /email/i.test(error.message ?? ''));
      show({ state: 'failed', reason: invalidEmail ? 'Please check your email address and try again.' : '' });
    } catch {
      show({ state: 'failed', reason: '' });
    }
  };

  if (status.state === 'sent') return <div className="bi-form bi-form-panel bi-tint-blue bi-form-sent" role="status" tabIndex={-1} ref={message}>
    <p>{block.successMessage ?? 'Thank you. We’ll be in touch soon.'}</p>
  </div>;

  return <form className="bi-form bi-form-panel bi-tint-blue" action={hubspot ? undefined : block.action} method={block.action && !hubspot ? 'post' : undefined} onSubmit={onSubmit}>
    <fieldset disabled={Boolean(fallback) || status.state === 'sending'}>
      {block.fields.map((field, i) => {
        const fieldId = `${id}-${field.name}`;
        const hintId = `${fieldId}-hint`;
        const described = field.hint ? hintId : undefined;
        if (field.type === 'checkbox') return <div className="bi-field bi-field-check" key={`${field.name}-${i}`}><input id={fieldId} name={field.name} type="checkbox" required={field.required} aria-describedby={described}/><label htmlFor={fieldId}>{field.label}{field.required && <span aria-hidden="true"> *</span>}</label>{field.hint && <small id={hintId}>{field.hint}</small>}</div>;
        return <div className="bi-field" key={`${field.name}-${i}`}>
          <label htmlFor={fieldId}>{field.label}{field.required && <span aria-hidden="true"> *</span>}</label>
          {field.type === 'textarea' ? <textarea id={fieldId} name={field.name} required={field.required} aria-describedby={described} rows={5}/>
            : field.type === 'select' ? <select id={fieldId} name={field.name} required={field.required} aria-describedby={described}><option value="">Please select</option>{field.options?.map(option => { const { label, value } = optionParts(option); return <option key={value} value={value}>{label}</option>; })}</select>
            : <input id={fieldId} name={field.name} type={field.type} required={field.required} aria-describedby={described} autoComplete={field.name === 'email' ? 'email' : field.name === 'firstname' ? 'given-name' : field.name === 'lastname' ? 'family-name' : field.name === 'company' ? 'organization' : undefined}/>}
          {field.hint && <small id={hintId}>{field.hint}</small>}
        </div>;
      })}
      {consent?.communications && <div className="bi-field bi-field-check">
        <input id={`${id}-communications`} name="communications_consent" type="checkbox"/>
        <label htmlFor={`${id}-communications`}>{consent.communications.label}</label>
      </div>}
      {hubspot && <div className="bi-form-trap" aria-hidden="true">
        <label htmlFor={`${id}-website-url`}>Leave this empty</label>
        <input id={`${id}-website-url`} name="website_url" type="text" tabIndex={-1} autoComplete="off"/>
      </div>}
    </fieldset>
    {consent?.processingText && <p className="bi-small">{consent.processingText}</p>}
    {block.privacy && <p className="bi-small"><a href={block.privacy.href}>{block.privacy.label}</a></p>}
    {status.state === 'failed' && <div className="bi-form-error" role="alert" tabIndex={-1} ref={message}>
      <p>Sorry, your enquiry didn’t send. {status.reason || block.failureMessage || 'Please try again, or call us.'}</p>
    </div>}
    {fallback
      ? <a className="bi-button bi-button-navy" href={fallback.href}>{fallback.label}</a>
      : <button className="bi-button bi-button-navy" type={block.action || hubspot ? 'submit' : 'button'} aria-disabled={status.state === 'sending' || undefined}>{status.state === 'sending' ? 'Sending…' : block.submitLabel}</button>}
  </form>;
}
