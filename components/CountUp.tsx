'use client';

import { useEffect, useRef, useState } from 'react';

/** Splits a statistic such as "£26m+", "14,000" or "Since 1898" into the text around its number and the number itself. */
function parse(value: string) {
  const match = value.match(/^(.*?)(\d[\d,]*(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  const [, prefix, digits, suffix] = match;
  const decimals = digits.split('.')[1]?.length ?? 0;
  return { prefix, suffix, target: Number(digits.replace(/,/g, '')), decimals, grouped: digits.includes(',') };
}

/**
 * A statistic that counts up (or from `from`) when it scrolls into view.
 * The final value is rendered on the server and is what screen readers, visitors without JavaScript and
 * visitors who prefer reduced motion get. A hidden copy of it holds the width so the count does not shift the layout.
 */
export default function CountUp({ value, from = 0 }: { value: string; from?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const parts = parse(value);
    const element = ref.current;
    if (!parts || !element || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    /* Already scrolled past: leave the final value in place */
    if (element.getBoundingClientRect().bottom < 0) return;
    const format = (n: number) => parts.prefix + n.toLocaleString('en-GB', {
      minimumFractionDigits: parts.decimals, maximumFractionDigits: parts.decimals, useGrouping: parts.grouped,
    }) + parts.suffix;
    setDisplay(format(from));
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const duration = 1600;
      const tick = (now: number) => {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 4);
        const current = from + (parts.target - from) * eased;
        setDisplay(t < 1 ? format(Number(current.toFixed(parts.decimals))) : value);
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    observer.observe(element);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [value, from]);

  return <span className="bi-count">
    <span className="bi-count-size" aria-hidden="true">{value}</span>
    <span className="bi-count-value" aria-hidden="true" ref={ref}>{display}</span>
    <span className="bi-visually-hidden">{value}</span>
  </span>;
}
