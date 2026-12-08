'use client';

import { useEffect, useRef, useState } from 'react';
import type { Media } from '../content/types';

/**
 * Hero background: a muted, looping video over its fallback photograph.
 * The photograph is always rendered first and stays in view until the video is playing, so it is
 * what visitors see when the video cannot load or play, before it has buffered, when they prefer
 * reduced motion or have Save-Data on (the video is then not downloaded unless they press play).
 * The video is decorative; the photograph carries the alt text. A pause / play button meets
 * WCAG 2.2.2 for moving content that lasts longer than five seconds. `sources` (such as AV1 WebM) are tried before
 * `src`; a browser skips any whose `type` it can't play.
 */
export default function HeroVideo({ video, image }: { video: { src: string; type?: string; sources?: { src: string; type: string }[] }; image: Media }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
    if (!reduceMotion && !saveData) setLoad(true);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!load || !el) return;
    el.play().catch(() => setPlaying(false));
  }, [load]);

  const toggle = () => {
    const el = ref.current;
    if (!load) { setLoad(true); return; }
    if (!el) return;
    if (el.paused) el.play().catch(() => setPlaying(false));
    else el.pause();
  };

  return <div className="bi-cover-media bi-cover-video">
    <img src={image.src} alt={image.alt}/>
    {load && !failed && <video
      ref={ref}
      className={ready ? 'is-ready' : undefined}
      muted loop playsInline autoPlay preload="auto"
      poster={image.src}
      aria-hidden="true"
      tabIndex={-1}
      onPlaying={() => { setReady(true); setPlaying(true); }}
      onPause={() => setPlaying(false)}
      onError={() => { setFailed(true); setPlaying(false); }}
    >
      {video.sources?.map(source => <source key={source.src} src={source.src} type={source.type}/>)}
      <source src={video.src} type={video.type ?? 'video/mp4'} onError={() => { setFailed(true); setPlaying(false); }}/>
    </video>}
    {!failed && <button type="button" className="bi-video-toggle" onClick={toggle} aria-label={playing ? 'Pause background video' : 'Play background video'}>
      {playing
        ? <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor"/></svg>
        : <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>}
    </button>}
  </div>;
}
