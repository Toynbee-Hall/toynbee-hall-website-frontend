'use client';

import { useEffect, useState } from 'react';
import type { DonationEmbedBlock } from '../content/types';

/*
 * The `donationEmbed` block: the donation provider's own secure form, embedded in the page. Only Blackbaud
 * (Raiser's Edge NXT donation forms) is supported. Its loader script, from Blackbaud's CDN, is added once the block
 * is on the page and draws the form into `#blackbaud-donation-form_<formId>`; card details go to Blackbaud and never
 * pass through this site. An amount chosen in the `donationForm` panel arrives in the page address as `onetimeamt`
 * or `rgamt`, which Blackbaud reads to pre-fill its form. If the script fails, the fallback text and link show instead.
 * Styles: `.bi-donate-embed*` in app/brand-inventory.css.
 */

const loaderUrl = 'https://sky.blackbaudcdn.net/static/donor-form-loader/2/main.js';

type Loader = { newBlackbaudDonationFormZoned: (environment: string, envId: string, formId: string, zone: string) => void };
declare global { interface Window { BBDonorFormLoader?: Loader } }

function loadScript(): Promise<Loader> {
  if (window.BBDonorFormLoader) return Promise.resolve(window.BBDonorFormLoader);
  return new Promise((resolve, reject) => {
    let script = document.querySelector<HTMLScriptElement>(`script[src="${loaderUrl}"]`);
    if (!script) {
      script = document.createElement('script');
      script.src = loaderUrl;
      script.async = true;
      document.head.appendChild(script);
    }
    script.addEventListener('load', () => window.BBDonorFormLoader ? resolve(window.BBDonorFormLoader) : reject(new Error('No loader')));
    script.addEventListener('error', () => reject(new Error('Loader failed')));
  });
}

export default function DonationEmbed({ block }: { block: DonationEmbedBlock }) {
  const id = block.id ?? 'donate-online';
  const { environment = 'renxt', envId, formId, zone } = block.blackbaud;
  const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>('loading');

  useEffect(() => {
    let cancelled = false;
    loadScript()
      .then(loader => {
        if (cancelled) return;
        loader.newBlackbaudDonationFormZoned(environment, envId, formId, zone);
        setStatus('ready');
        /* Arriving from the donation panel (#donate-online): the browser scrolled before the form was drawn, so go there again */
        if (window.location.hash === `#${id}`) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
      })
      .catch(() => { if (!cancelled) setStatus('failed'); });
    return () => { cancelled = true; };
  }, [environment, envId, formId, zone, id]);

  return <section className="bi-donate-embed" id={id} aria-labelledby={`${id}-heading`}>
    {block.eyebrow && <p className="bi-label">{block.eyebrow}</p>}
    <h2 className="bi-heading" id={`${id}-heading`}>{block.heading}</h2>
    {block.intro && <p className="bi-donate-embed-intro">{block.intro}</p>}
    {status === 'loading' && <p className="bi-donate-embed-status" role="status">Loading the secure donation form…</p>}
    {status === 'failed'
      ? <p className="bi-donate-embed-status" role="alert">{block.failureMessage}{block.fallbackLink && <> <a href={block.fallbackLink.href}>{block.fallbackLink.label}</a></>}</p>
      : <div className="bi-donate-embed-form" id={`blackbaud-donation-form_${formId}`}/>}
    <noscript><p className="bi-donate-embed-status">{block.failureMessage}{block.fallbackLink && <> <a href={block.fallbackLink.href}>{block.fallbackLink.label}</a></>}</p></noscript>
  </section>;
}
