'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import type { SiteAssistantSettings } from '../content/types';
import { AssistantPanel, useAssistant, type Suggestion } from './SiteAssistant';

const DURATION = 280;
const EASING = 'cubic-bezier(.2, .8, .2, 1)';
const focusable = 'a[href], button:not([disabled]), input, [tabindex="0"]';

/* Moves and scales the dialog from the bar's place to its own (or back), or only fades it for visitors who prefer less motion */
function travel(dialog: HTMLElement, from: DOMRect, closing: boolean) {
  const to = dialog.getBoundingClientRect();
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const moved = `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`;
  const frames = still ? [{ opacity: 0 }, { opacity: 1 }] : [{ transform: moved, opacity: .6 }, { transform: 'none', opacity: 1 }];
  return dialog.animate(closing ? [...frames].reverse() : frames, { duration: still ? 150 : DURATION, easing: EASING, fill: 'both' }).finished;
}

/*
 * The homepage hero's assistant: a compact bar over the video ("I'm looking for…", the question box and Ask). Focusing
 * or pressing it opens the full assistant as a dialog in the middle of the screen, grown out of the bar, with the
 * suggestions, the conversation and the small print. Close (or Escape, or a click outside) shrinks it back into the
 * bar and keeps the conversation for next time; Start again clears it.
 */
export default function AssistantDialog({ block, id, className, suggestions, onUnavailable }: {
  block: SiteAssistantSettings; id: string; className: string; suggestions?: Suggestion[]; onUnavailable: () => void;
}) {
  const assistant = useAssistant(block, onUnavailable);
  const { draft, setDraft, input, ask, turns } = assistant;
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  const barInput = useRef<HTMLInputElement>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const quiet = useRef(false);
  const returning = useRef(false);
  const viewport = useRef<HTMLDivElement>(null);

  const show = () => {
    if (open || quiet.current) return;
    setOpen(true);
  };

  /* Opening: focus the dialog's question box at once (keeping the phone keyboard up), then grow out of the bar */
  useLayoutEffect(() => {
    if (!open || !dialog.current || !bar.current) return;
    input.current?.focus({ preventScroll: true });
    const end = input.current?.value.length ?? 0;
    input.current?.setSelectionRange(end, end);
    void travel(dialog.current, bar.current.getBoundingClientRect(), false).catch(() => undefined);
  }, [open, input]);

  const close = useCallback(async () => {
    if (!open || closing || !dialog.current || !bar.current) return;
    setClosing(true);
    await travel(dialog.current, bar.current.getBoundingClientRect(), true).catch(() => undefined);
    returning.current = true;
    setOpen(false);
    setClosing(false);
  }, [open, closing]);

  /* Closed: focus goes back to the bar's question box (once it is no longer inert), without opening the dialog again */
  useLayoutEffect(() => {
    if (open || !returning.current) return;
    returning.current = false;
    quiet.current = true;
    barInput.current?.focus({ preventScroll: true });
    quiet.current = false;
  }, [open]);

  /* While open: the page behind doesn't scroll, and the dialog keeps to the visible screen above a phone's keyboard */
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const before = root.style.overflow;
    root.style.overflow = 'hidden';
    const fit = () => {
      const area = viewport.current, visible = window.visualViewport;
      if (area && visible) { area.style.top = `${visible.offsetTop}px`; area.style.height = `${visible.height}px`; }
    };
    fit();
    window.visualViewport?.addEventListener('resize', fit);
    window.visualViewport?.addEventListener('scroll', fit);
    return () => {
      root.style.overflow = before;
      window.visualViewport?.removeEventListener('resize', fit);
      window.visualViewport?.removeEventListener('scroll', fit);
    };
  }, [open]);

  /* Escape closes; Tab and Shift+Tab stay inside the dialog */
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') { event.preventDefault(); void close(); return; }
    if (event.key !== 'Tab' || !dialog.current) return;
    const items = [...dialog.current.querySelectorAll<HTMLElement>(focusable)].filter(item => item.offsetParent);
    const first = items[0], last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
  };

  const titleId = `${id}-title`;
  return <>
    <div className={`site-assistant site-assistant-bar ${className}${open ? ' is-open' : ''}`} ref={bar} inert={open || undefined}>
      <form className="site-assistant-form" onSubmit={event => { event.preventDefault(); show(); if (draft.trim()) void ask(draft); }}>
        <label htmlFor={`${id}-bar-question`}>{block.inputLabel}</label>
        <div className="site-assistant-row">
          <input id={`${id}-bar-question`} ref={barInput} type="text" value={draft} onChange={event => setDraft(event.target.value)}
            onFocus={show} onClick={show} placeholder={turns.length > 0 ? block.followUpPlaceholder ?? block.placeholder : block.placeholder} maxLength={600} autoComplete="off" aria-haspopup="dialog"/>
          <button className="site-assistant-send" type="submit" aria-haspopup="dialog">{block.submitLabel}</button>
        </div>
      </form>
    </div>
    {open && <div className="site-assistant-modal">
      <div className="site-assistant-backdrop" onClick={() => void close()}/>
      <div className="site-assistant-viewport" ref={viewport}>
        <div className="site-assistant site-assistant-dialog" ref={dialog} role="dialog" aria-modal="true" aria-labelledby={titleId} onKeyDown={onKeyDown}>
          <div className="site-assistant-dialog-head">
            <h2 id={titleId}>{block.inputLabel}</h2>
            <button type="button" className="site-assistant-close" onClick={() => void close()} aria-label={block.closeLabel ?? 'Close'}>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
            </button>
          </div>
          <AssistantPanel block={block} id={id} assistant={assistant} suggestions={suggestions} labelledBy={titleId}/>
        </div>
      </div>
    </div>}
  </>;
}

