'use client';

import { useState } from 'react';
import type { Media } from '../content/types';

/* The tour URL with autoplay on, so the tour starts as soon as it loads in the page */
const embedUrl = (url: string) => url + (url.includes('?') ? '&' : '?') + 'play=1';

/*
 * The 3D tour viewer for the `virtualTour` block: a photograph of the space with a large "3D tour" badge. Clicking it
 * loads the tour (Matterport) in the page, so nothing from Matterport loads until the visitor asks for it. Without
 * JavaScript the photograph is a plain link to the tour. Styles: `.bi-tour-*` in app/brand-inventory.css.
 */
export default function VirtualTour({ image, tourUrl, tourTitle }: { image: Media; tourUrl: string; tourTitle: string }) {
  const [started, setStarted] = useState(false);

  return <div className="bi-tour-viewer">
    {started
      ? <><p className="bi-tour-loading" role="status">Loading the 3D tour…</p><iframe src={embedUrl(tourUrl)} title={tourTitle} allow="fullscreen; xr-spatial-tracking" allowFullScreen/></>
      : <a className="bi-tour-start" href={tourUrl} onClick={event => { event.preventDefault(); setStarted(true); }}>
          <img src={image.src} alt={image.alt}/>
          <span className="bi-tour-chip">3D virtual tour</span>
          <span className="bi-tour-badge" aria-hidden="true">
            <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M24 9l12 7v14l-12 7-12-7V16z"/><path d="M12 16l12 7 12-7M24 23v14"/>
              <path d="M6 30c-2.5-1.5-2.5-4 0-5.5M42 30c2.5-1.5 2.5-4 0-5.5"/>
            </svg>
          </span>
          <span className="bi-tour-cta">
            <strong>Step inside in 3D</strong>
            <span>Start the tour and walk through the rooms</span>
          </span>
        </a>}
  </div>;
}
