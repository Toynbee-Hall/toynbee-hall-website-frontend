'use client';

import { useEffect } from 'react';
import site from '../content/site.json';

/*
 * The Recite Me accessibility and language toolbar (text to speech, translation, text size, colours, reading aids),
 * using Toynbee Hall's Recite Me account, as on the old website. Nothing loads until someone presses the button.
 * Once the toolbar is open Recite Me sets its own `Recite.Persist` cookie, and the toolbar then reopens on each page
 * until it is closed. Visiting any page with #reciteEnable in the address also opens it.
 */

declare global {
  interface Window { Recite?: { load: (options: object) => void; enable: () => void; Event: { subscribe: (event: string, callback: () => void) => void } } }
}

const { reciteMeKey } = site.accessibility;
let loading: Promise<void> | undefined;

function loadRecite() {
  if (!reciteMeKey) return;
  loading ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `https://api.reciteme.com/asset/js?key=${encodeURIComponent(reciteMeKey)}`;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => { loading = undefined; reject(new Error('Recite Me could not load')); };
    document.head.appendChild(script);
  });
  loading.then(() => {
    const recite = window.Recite;
    if (!recite) return;
    recite.load({ Docreader: { endpoint: 'https://docreader.reciteme.com/doc/url?q=' }, autoEnable: 0 });
    recite.Event.subscribe('Recite:load', () => recite.enable());
  }).catch(() => { /* The button stays; pressing it again retries */ });
}

const persisted = () => document.cookie.split(';').some(cookie => cookie.trim() === 'Recite.Persist=true');

/* Reopens the toolbar on page load when the visitor left it open, or when the address ends in #reciteEnable */
export function useReciteMe() {
  useEffect(() => {
    if (persisted() || window.location.hash === '#reciteEnable') loadRecite();
  }, []);
}

export default function ReciteMeButton({ className, iconClassName }: { className?: string; iconClassName?: string }) {
  if (!reciteMeKey) return null;
  return <button type="button" className={className} onClick={loadRecite} aria-label="Accessibility and language tools">
    <svg className={iconClassName} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9"/><circle cx="12" cy="7.6" r="1.3"/><path d="M7.5 10.2 12 11l4.5-.8M12 11v3.4m0 0-2.4 4.1M12 14.4l2.4 4.1"/>
    </svg>
    Accessibility
  </button>;
}
