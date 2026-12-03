'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';

/**
 * A row of cards that scrolls sideways, with previous and next buttons underneath.
 * People can swipe, scroll with a trackpad, use the buttons (one page of cards at a time) or tab through the links.
 * Without JavaScript it is still a swipeable, scrollable row; the buttons hide when everything fits.
 */
export default function HorizontalScroller({ label, className = '', children }: { label: string; className?: string; children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: true });

  const update = useCallback(() => {
    const rail = track.current;
    if (!rail) return;
    setEdges({ start: rail.scrollLeft <= 4, end: rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    update();
    const rail = track.current;
    if (!rail || !('ResizeObserver' in window)) return;
    const observer = new ResizeObserver(update);
    observer.observe(rail);
    return () => observer.disconnect();
  }, [update]);

  /* Move by the width of the cards in view, landing on a card's edge (the row snaps to cards) */
  const move = (direction: 1 | -1) => {
    const rail = track.current;
    if (!rail) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    rail.scrollBy({ left: direction * rail.clientWidth, behavior: reduce ? 'auto' : 'smooth' });
  };

  const fits = edges.start && edges.end;
  return <div className={`bi-scroller${fits ? ' bi-scroller-fits' : ''}`}>
    <div className={`bi-scroller-track ${className}`} ref={track} role="region" aria-label={label} tabIndex={-1} onScroll={update}>
      {children}
    </div>
    <div className="bi-scroller-controls" hidden={fits}>
      <button type="button" aria-label={`Scroll ${label.toLowerCase()} left`} disabled={edges.start} onClick={() => move(-1)}><span aria-hidden="true">←</span></button>
      <button type="button" aria-label={`Scroll ${label.toLowerCase()} right`} disabled={edges.end} onClick={() => move(1)}><span aria-hidden="true">→</span></button>
    </div>
  </div>;
}
