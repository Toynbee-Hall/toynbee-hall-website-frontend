'use client';

import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';
import type { DonationEmbedBlock } from '../content/types';

/*
 * The `donationEmbed` block: the donation provider's own secure form, embedded in the page. Only Blackbaud
 * (Raiser's Edge NXT standard donation forms) is supported. Blackbaud's Online Giving loader script is added once,
 * with next/script, when the block is on the page. It reads `data-envid` and `data-zone` from its own tag, loads
 * Blackbaud's form loaders, and draws each `[data-blackbaud-standard-form-id]` container as an iframe. Card details
 * go to Blackbaud and never pass through this site.
 *
 * next/script loads the script only once per visit, so after a client-side navigation back to this page the loader
 * is already there and won't run again by itself. `onReady` (which runs on every mount once the script has loaded)
 * then asks Blackbaud's donor form loader to draw the form again; it skips containers that already hold an iframe.
 * If the script fails, or no form appears within 20 seconds, the fallback text and link show instead.
 * Styles: `.bi-donate-embed*` in app/brand-inventory.css.
 */

const loaderUrl = 'https://sky.blackbaudcdn.net/static/og-web-loader/1/main.js';
const timeoutMs = 20000;

declare global { interface Window { BBDonorFormLoader?: { init: () => void } } }

export default function DonationEmbed({ block }: { block: DonationEmbedBlock }) {
  const id = block.id ?? 'donate-online';
  const { environment = 'renxt', envId, formId, zone } = block.blackbaud;
  const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>('loading');
  const formRef = useRef<HTMLDivElement>(null);

  /* Show the form once Blackbaud has put its iframe in the container, or give up after the timeout */
  useEffect(() => {
    const container = formRef.current;
    if (!container) return;
    const done = () => {
      setStatus('ready');
      /* Arriving from the donation panel (#donate-online): the browser scrolled before the form was drawn, so go there again */
      if (window.location.hash === `#${id}`) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    };
    if (container.querySelector('iframe')) { done(); return; }
    const observer = new MutationObserver(() => {
      if (container.querySelector('iframe')) { observer.disconnect(); window.clearTimeout(timer); done(); }
    });
    observer.observe(container, { childList: true, subtree: true });
    const timer = window.setTimeout(() => { observer.disconnect(); setStatus(s => s === 'ready' ? s : 'failed'); }, timeoutMs);
    return () => { observer.disconnect(); window.clearTimeout(timer); };
  }, [id, formId]);

  const fallback = <>{block.failureMessage}{block.fallbackLink && <> <a href={block.fallbackLink.href}>{block.fallbackLink.label}</a></>}</>;

  return <section className="bi-donate-embed" id={id} aria-labelledby={`${id}-heading`}>
    <Script
      id="blackbaud-og-web-loader"
      src={loaderUrl}
      strategy="afterInteractive"
      data-envid={envId}
      data-zone={zone}
      onReady={() => window.BBDonorFormLoader?.init()}
      onError={() => setStatus('failed')}
    />
    {block.eyebrow && <p className="bi-label">{block.eyebrow}</p>}
    <h2 className="bi-heading" id={`${id}-heading`}>{block.heading}</h2>
    {block.intro && <p className="bi-donate-embed-intro">{block.intro}</p>}
    {status === 'loading' && <p className="bi-donate-embed-status" role="status">Loading the secure donation form…</p>}
    {status === 'failed' && <p className="bi-donate-embed-status" role="alert">{fallback}</p>}
    <div className="bi-donate-embed-form" ref={formRef} hidden={status === 'failed'}
      data-blackbaud-standard-form-id={formId} data-svc-id={environment}/>
    <noscript><p className="bi-donate-embed-status">{fallback}</p></noscript>
  </section>;
}
