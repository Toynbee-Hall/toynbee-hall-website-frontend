'use client';

import { useEffect, useRef, useState } from 'react';
import site from '../content/site.json';

/*
 * The cookie banner and Google Analytics. Nothing from Google loads until the visitor accepts; rejecting is as easy as
 * accepting. The choice is kept in this browser (localStorage, `th-cookie-consent`) for a year, then asked again.
 * Any link to #cookie-settings, such as "Cookie settings" in the footer, opens the banner again so the choice can be
 * changed. Analytics only runs on the live hosts in `site.analytics.liveHosts`, so staging and local copies send
 * nothing. Styles: `.cookie-banner` in app/styles.css.
 */

declare global {
  interface Window { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void; [key: `ga-disable-${string}`]: boolean }
}

type Choice = 'accepted' | 'rejected';
const storageKey = 'th-cookie-consent';
const maxAge = 365 * 24 * 60 * 60 * 1000;
const { measurementId, liveHosts, banner } = site.analytics;

function savedChoice(): Choice | undefined {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? 'null') as { choice?: Choice; at?: number } | null;
    return saved?.choice && saved.at && Date.now() - saved.at < maxAge ? saved.choice : undefined;
  } catch {
    return undefined;
  }
}

function saveChoice(choice: Choice) {
  try { localStorage.setItem(storageKey, JSON.stringify({ choice, at: Date.now() })); } catch { /* Private browsing: ask again next time */ }
}

const isLive = () => liveHosts.includes(window.location.hostname);

function startAnalytics() {
  if (!measurementId || !isLive()) return;
  window[`ga-disable-${measurementId}`] = false;
  if (window.gtag) return;
  window.dataLayer = window.dataLayer ?? [];
  window.gtag = function gtag() { window.dataLayer!.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', measurementId);
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);
}

/* Turns analytics off and removes Google Analytics cookies (_ga, _ga_…) from this site's domains */
function stopAnalytics() {
  if (measurementId) window[`ga-disable-${measurementId}`] = true;
  const host = window.location.hostname;
  const domains = ['', host, `.${host}`, `.${host.replace(/^www\./, '')}`];
  document.cookie.split(';').map(cookie => cookie.split('=')[0].trim()).filter(name => /^_ga(_|$)|^_gid$/.test(name)).forEach(name => {
    domains.forEach(domain => { document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain ? `; domain=${domain}` : ''}`; });
  });
}

export default function CookieConsent() {
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const reopened = useRef(false);

  useEffect(() => {
    const choice = savedChoice();
    if (choice === 'accepted') startAnalytics();
    else if (!choice) setOpen(true);

    /* "Cookie settings" links */
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.('a[href="#cookie-settings"]');
      if (!link) return;
      event.preventDefault();
      reopened.current = true;
      setOpen(true);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  /* When opened from a settings link, move focus to the banner */
  useEffect(() => { if (open && reopened.current) panel.current?.focus(); }, [open]);

  const choose = (choice: Choice) => {
    saveChoice(choice);
    if (choice === 'accepted') startAnalytics(); else stopAnalytics();
    setOpen(false);
  };

  if (!open) return null;
  return <div className="cookie-banner" role="region" aria-labelledby="cookie-banner-heading" tabIndex={-1} ref={panel}>
    <div className="cookie-banner-inner">
      <div className="cookie-banner-copy">
        <h2 id="cookie-banner-heading">{banner.heading}</h2>
        <p>{banner.body} <a href={banner.link.href}>{banner.link.label}</a></p>
      </div>
      <div className="cookie-banner-actions">
        <button type="button" onClick={() => choose('accepted')}>{banner.accept}</button>
        <button type="button" onClick={() => choose('rejected')}>{banner.reject}</button>
      </div>
    </div>
  </div>;
}
