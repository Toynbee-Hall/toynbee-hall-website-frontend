'use client';

import { useState, type FormEvent } from 'react';
import type { DonationFormBlock } from '../content/types';

/*
 * A quick donation panel, after the "Donate now" panels on Breast Cancer Now's donate page:
 * choose one-off or monthly, pick a suggested amount (each with a line on what it could do) or type your own,
 * see what Gift Aid adds, then go on to the secure payment page with the amount and frequency in the address.
 * Without JavaScript it is a plain GET form that sends the same choices.
 */

const pounds = (n: number) => `£${Number.isInteger(n) ? n : n.toFixed(2)}`;
const fill = (text: string, values: Record<string, string>) => text.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);

export default function DonationForm({ block }: { block: DonationFormBlock }) {
  const id = block.id ?? 'donate';
  const [frequency, setFrequency] = useState(block.frequencies[0].id);
  /* Each frequency keeps its own choice, so switching back and forth does not lose it */
  const [choice, setChoice] = useState<Record<string, string>>(() => Object.fromEntries(block.frequencies.map(f => [f.id, String(f.defaultAmount ?? f.amounts[0].value)])));
  const [other, setOther] = useState('');
  const current = block.frequencies.find(f => f.id === frequency) ?? block.frequencies[0];
  const selected = choice[current.id];
  const amount = selected === 'other' ? Number(other) : Number(selected);
  const valid = Number.isFinite(amount) && amount >= 1;
  const preset = current.amounts.find(a => String(a.value) === selected);
  const values = { amount: valid ? pounds(amount) : '', withGiftAid: valid ? pounds(Math.round(amount * 125) / 100) : '' };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!valid) { document.getElementById(`${id}-other`)?.focus(); return; }
    const url = new URL(block.action, window.location.href);
    if (current.amountParam) url.searchParams.set(current.amountParam, String(amount));
    else { url.searchParams.set('amount', String(amount)); url.searchParams.set('frequency', current.id); }
    window.location.assign(url.toString());
  };

  return <section className="bi-donate" id={id} aria-labelledby={`${id}-heading`}>
    {block.image && <figure className="bi-donate-media">
      <img src={block.image.src} alt={block.image.alt} style={block.image.focalPoint ? { objectPosition: block.image.focalPoint } : undefined}/>
    </figure>}
    <form className="bi-donate-panel" action={block.action} method="get" onSubmit={submit} noValidate>
      {block.eyebrow && <p className="bi-label">{block.eyebrow}</p>}
      <h2 className="bi-heading" id={`${id}-heading`}>{block.heading}</h2>
      {block.intro && <p className="bi-donate-intro">{block.intro}</p>}

      {block.frequencies.length > 1 && <fieldset className="bi-donate-toggle">
        <legend className="bi-visually-hidden">How often would you like to give?</legend>
        {block.frequencies.map(f => <span key={f.id}>
          <input type="radio" id={`${id}-${f.id}`} name="frequency" value={f.id} checked={f.id === current.id} onChange={() => setFrequency(f.id)}/>
          <label htmlFor={`${id}-${f.id}`}>{f.label}</label>
        </span>)}
      </fieldset>}

      <fieldset className="bi-donate-amounts">
        <legend className="bi-donate-legend">{current.legend ?? 'Choose an amount'}</legend>
        <div className="bi-donate-options">
          {current.amounts.map(a => <span key={a.value}>
            <input type="radio" id={`${id}-${current.id}-${a.value}`} name="amount" value={a.value} checked={selected === String(a.value)} onChange={() => setChoice({ ...choice, [current.id]: String(a.value) })}/>
            <label htmlFor={`${id}-${current.id}-${a.value}`}>{pounds(a.value)}</label>
          </span>)}
        </div>
        <div className={`bi-donate-other${selected === 'other' ? ' bi-donate-other-active' : ''}`}>
          <label htmlFor={`${id}-other`}>{block.otherLabel ?? 'Or enter your own amount'}</label>
          <span className="bi-donate-pound">
            <span aria-hidden="true">£</span>
            <input id={`${id}-other`} name="other-amount" type="number" inputMode="decimal" min="1" step="0.01" value={other}
              aria-invalid={selected === 'other' && !valid ? true : undefined} aria-describedby={selected === 'other' && !valid ? `${id}-error` : undefined}
              onFocus={() => setChoice({ ...choice, [current.id]: 'other' })}
              onChange={event => { setOther(event.target.value); setChoice({ ...choice, [current.id]: 'other' }); }}/>
          </span>
          {selected === 'other' && !valid && other !== '' && <p className="bi-donate-error" id={`${id}-error`}>Please enter an amount of £1 or more.</p>}
        </div>
      </fieldset>

      <div className="bi-donate-impact" aria-live="polite">
        {preset?.impact && <p>{preset.impact}</p>}
        {block.giftAid && valid && <p className="bi-donate-giftaid">{fill(block.giftAid, values)}</p>}
      </div>

      <button className="bi-donate-submit" type="submit">{valid ? fill(current.submitLabel, values) : fill(current.submitLabel, { amount: '' }).replace(/\s+/g, ' ').trim()}</button>
      {block.note && <p className="bi-donate-note">{block.note}{block.secondaryLink && <> <a href={block.secondaryLink.href}>{block.secondaryLink.label}</a></>}</p>}
    </form>
  </section>;
}
