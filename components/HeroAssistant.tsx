'use client';

import { useEffect, useState, type ReactNode } from 'react';
import type { SiteAssistantSettings } from '../content/types';
import AssistantDialog from './AssistantDialog';
import type { Suggestion } from './SiteAssistant';

/*
 * The homepage hero's assistant, with its pathway cards (`children`, rendered on the server) as the fallback.
 * The cards show until /api/assistant says the assistant can answer, so visitors without JavaScript, or on a copy
 * of the site without the CustomGPT key, keep them. Then the question box takes their place, with the card titles
 * as its suggestions. If an answer then fails, the cards come back under the error message.
 */
export default function HeroAssistant({ settings, suggestions, children }: { settings: SiteAssistantSettings; suggestions?: Suggestion[]; children: ReactNode }) {
  const [available, setAvailable] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let current = true;
    fetch('/api/assistant', { cache: 'no-store' })
      .then(response => response.ok ? response.json() as Promise<{ available?: boolean }> : undefined)
      .then(result => { if (current && result?.available) setAvailable(true); })
      .catch(() => undefined);
    return () => { current = false; };
  }, []);

  /* While the question box shows in place of the hero's cards, card grids with "showWith": "assistant" show the cards further down */
  useEffect(() => {
    const root = document.documentElement;
    if (available && !failed) root.dataset.assistant = 'on';
    else delete root.dataset.assistant;
    return () => { delete root.dataset.assistant; };
  }, [available, failed]);

  if (!available) return <>{children}</>;
  return <>
    <AssistantDialog block={settings} id="bi-hero-assistant" className="bi-glass-assistant" suggestions={suggestions} onUnavailable={() => setFailed(true)}/>
    {failed && children}
  </>;
}
