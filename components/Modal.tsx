'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/*
 * A pop-up over the page, built on the native <dialog> element: showModal() traps focus,
 * makes the rest of the page inert and closes on Escape; focus returns to the control that opened it.
 * Clicking the dimmed backdrop also closes it. Styles: `.bi-dialog` in app/brand-inventory.css.
 */
export default function Modal({ open, onClose, labelledBy, className, children }: {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return <dialog
    ref={ref}
    className={`bi bi-dialog${className ? ` ${className}` : ''}`}
    aria-labelledby={labelledBy}
    onClose={onClose}
    onClick={event => { if (event.target === event.currentTarget) onClose(); }}
  >
    <div className="bi-dialog-inner">
      <button type="button" className="bi-dialog-close" onClick={onClose}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>
        <span className="bi-visually-hidden">Close</span>
      </button>
      {children}
    </div>
  </dialog>;
}
