'use client';

import { useEffect, useRef, useState } from 'react';
import type { Link } from '../content/types';

/**
 * Sticky report contents: a row of chapter links under the site header, with a reading progress line.
 * The link for the chapter at the middle of the window is marked as the current location, and on narrow
 * screens the row scrolls sideways to keep it in view. The progress line is CSS only (a scroll timeline).
 */
export default function ReportContents({ label, items }: { label: string; items: Link[] }) {
  const [current, setCurrent] = useState<string | null>(null);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const targets = items
      .map(item => item.href.startsWith('#') ? document.getElementById(item.href.slice(1)) : null)
      .filter((element): element is HTMLElement => Boolean(element));
    if (!targets.length) return;
    /* The current chapter is the last one whose top has passed the middle of the window, so it stays right after a jump */
    let frame = 0;
    const update = () => {
      frame = 0;
      const middle = window.innerHeight / 2;
      const passed = targets.filter(target => target.getBoundingClientRect().top <= middle);
      setCurrent(passed.length ? `#${passed[passed.length - 1].id}` : null);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => { window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule); cancelAnimationFrame(frame); };
  }, [items]);

  /* Keep the current link in view on narrow screens, without moving the page */
  useEffect(() => {
    const list = listRef.current;
    const link = list?.querySelector<HTMLAnchorElement>('[aria-current]');
    if (!list || !link || list.scrollWidth <= list.clientWidth) return;
    const left = link.offsetLeft - list.offsetLeft;
    if (left >= list.scrollLeft && left + link.offsetWidth <= list.scrollLeft + list.clientWidth) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    list.scrollTo({ left: left - (list.clientWidth - link.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
  }, [current]);

  return <nav className="bi-report-contents" aria-label={label}>
    <div className="bi-report-contents-inner">
      <p className="bi-report-contents-label" aria-hidden="true">{label}</p>
      <ol ref={listRef}>
        {items.map(item => <li key={item.href}>
          <a href={item.href} aria-current={current === item.href ? 'location' : undefined}>{item.label}</a>
        </li>)}
      </ol>
    </div>
    <span className="bi-report-progress" aria-hidden="true"/>
  </nav>;
}
